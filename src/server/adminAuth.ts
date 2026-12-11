import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export const ADMIN_SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const SCRYPT_KEYLEN = 64;
const DEFAULT_AUTH_FILE = path.resolve(process.cwd(), '.velliona-admin-auth.json');

interface StoredAdminAuth {
  username: string;
  passwordHash: string; // scrypt$<saltHex>$<derivedHex>
  sessionSecret: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminTokenPayload {
  sub: string;
  role: 'admin';
  iat: number;
  exp: number;
}

export interface AdminAuthStatus {
  initialized: boolean;
  authenticated: boolean;
  username: string | null;
  source: 'env' | 'setup_file' | 'unconfigured';
}

export interface AdminAuthManager {
  getStatus: (bearerToken?: string | null) => AdminAuthStatus;
  setupInitialCredentials: (
    username: string,
    password: string
  ) => { ok: true; token: string; username: string } | { ok: false; status: number; error: string };
  login: (
    username: string,
    password: string
  ) => { ok: true; token: string; username: string } | { ok: false; status: number; error: string };
  changePassword: (
    currentUsername: string,
    currentPassword: string,
    newPassword: string
  ) => { ok: true; token: string; username: string } | { ok: false; status: number; error: string };
  verifySessionToken: (token?: string | null) => AdminTokenPayload | null;
}

function normalizeUsername(raw: string): string {
  return raw.trim();
}

export function validateAdminUsername(username: string): string | null {
  const trimmed = normalizeUsername(username);
  if (trimmed.length < 3 || trimmed.length > 64) {
    return 'Username must be between 3 and 64 characters.';
  }
  if (!/^[a-zA-Z0-9_.\-@]+$/.test(trimmed)) {
    return 'Username may only contain letters, digits, and _ . - @ characters.';
  }
  return null;
}

export function validateAdminPassword(password: string): string | null {
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    return 'Password must be between 8 and 128 characters.';
  }
  return null;
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;
  try {
    const expected = Buffer.from(hexDigest, 'hex');
    const actual = crypto.scryptSync(password, salt, expected.length);
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function timingSafeTextEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function readStoredAuth(filePath: string): StoredAdminAuth | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminAuth>;
    if (
      typeof parsed.username === 'string' &&
      typeof parsed.passwordHash === 'string' &&
      typeof parsed.sessionSecret === 'string' &&
      parsed.username.length >= 3 &&
      parsed.passwordHash.startsWith('scrypt$') &&
      parsed.sessionSecret.length >= 32
    ) {
      return parsed as StoredAdminAuth;
    }
    return null;
  } catch {
    return null;
  }
}

function signToken(payload: AdminTokenPayload, secret: string): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyToken(token: string, secret: string): AdminTokenPayload | null {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  if (!timingSafeTextEqual(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf-8')
    ) as Partial<AdminTokenPayload>;
    if (
      parsed.role !== 'admin' ||
      typeof parsed.sub !== 'string' ||
      typeof parsed.iat !== 'number' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp <= Date.now()) {
      return null;
    }
    return parsed as AdminTokenPayload;
  } catch {
    return null;
  }
}

export function createAdminAuthManager(authFilePath: string = DEFAULT_AUTH_FILE): AdminAuthManager {
  const ephemeralEnvSecret = crypto.randomBytes(32).toString('hex');

  function getEnvConfig(): {
    username: string;
    passwordHash?: string;
    plainPassword?: string;
    sessionSecret: string;
  } | null {
    const envUser = process.env.ADMIN_USERNAME?.trim();
    const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
    const envPlain = process.env.ADMIN_PASSWORD?.trim();
    if (!envUser || (!envHash && !envPlain)) {
      return null;
    }
    const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
    const sessionSecret =
      envSecret && envSecret.length >= 16 ? envSecret : ephemeralEnvSecret;
    return {
      username: envUser,
      passwordHash: envHash,
      plainPassword: envPlain,
      sessionSecret,
    };
  }

  function getActiveSigningSecret(): string | null {
    const envCfg = getEnvConfig();
    if (envCfg) return envCfg.sessionSecret;
    const stored = readStoredAuth(authFilePath);
    return stored ? stored.sessionSecret : null;
  }

  function issueToken(username: string, secret: string): string {
    const now = Date.now();
    return signToken(
      {
        sub: username,
        role: 'admin',
        iat: now,
        exp: now + ADMIN_SESSION_TTL_MS,
      },
      secret
    );
  }

  function verifySessionToken(token?: string | null): AdminTokenPayload | null {
    if (!token) return null;
    const secret = getActiveSigningSecret();
    if (!secret) return null;
    return verifyToken(token.trim(), secret);
  }

  function getStatus(bearerToken?: string | null): AdminAuthStatus {
    const envCfg = getEnvConfig();
    const stored = envCfg ? null : readStoredAuth(authFilePath);
    const source: AdminAuthStatus['source'] = envCfg
      ? 'env'
      : stored
        ? 'setup_file'
        : 'unconfigured';
    const initialized = source !== 'unconfigured';
    const verified = initialized && bearerToken ? verifySessionToken(bearerToken) : null;

    return {
      initialized,
      authenticated: Boolean(verified),
      username: verified?.sub || null,
      source,
    };
  }

  function setupInitialCredentials(usernameRaw: string, password: string) {
    if (getEnvConfig() || readStoredAuth(authFilePath)) {
      return {
        ok: false as const,
        status: 409,
        error: 'Admin credentials are already configured.',
      };
    }

    const usernameErr = validateAdminUsername(usernameRaw);
    if (usernameErr) {
      return { ok: false as const, status: 400, error: usernameErr };
    }
    const passwordErr = validateAdminPassword(password);
    if (passwordErr) {
      return { ok: false as const, status: 400, error: passwordErr };
    }

    const username = normalizeUsername(usernameRaw);
    const nowIso = new Date().toISOString();
    const record: StoredAdminAuth = {
      username,
      passwordHash: hashPasswordScrypt(password),
      sessionSecret:
        process.env.ADMIN_SESSION_SECRET?.trim() &&
        process.env.ADMIN_SESSION_SECRET.trim().length >= 16
          ? process.env.ADMIN_SESSION_SECRET.trim()
          : crypto.randomBytes(32).toString('hex'),
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    try {
      fs.mkdirSync(path.dirname(authFilePath), { recursive: true });
      fs.writeFileSync(authFilePath, JSON.stringify(record, null, 2), {
        encoding: 'utf-8',
        mode: 0o600,
        flag: 'wx',
      });
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') {
        return {
          ok: false as const,
          status: 409,
          error: 'Admin credentials are already configured.',
        };
      }
      return {
        ok: false as const,
        status: 500,
        error: 'Unable to store admin credentials safely.',
      };
    }

    return {
      ok: true as const,
      token: issueToken(record.username, record.sessionSecret),
      username: record.username,
    };
  }

  function login(usernameRaw: string, password: string) {
    const username = normalizeUsername(usernameRaw);
    if (!username || !password) {
      return {
        ok: false as const,
        status: 400,
        error: 'Username and password are required.',
      };
    }

    const envCfg = getEnvConfig();
    if (envCfg) {
      const userMatch = timingSafeTextEqual(username.toLowerCase(), envCfg.username.toLowerCase());
      const passMatch = envCfg.passwordHash
        ? verifyPasswordScrypt(password, envCfg.passwordHash)
        : envCfg.plainPassword
          ? timingSafeTextEqual(password, envCfg.plainPassword)
          : false;

      if (!userMatch || !passMatch) {
        return {
          ok: false as const,
          status: 401,
          error: 'Invalid admin username or password.',
        };
      }

      return {
        ok: true as const,
        token: issueToken(envCfg.username, envCfg.sessionSecret),
        username: envCfg.username,
      };
    }

    const stored = readStoredAuth(authFilePath);
    if (!stored) {
      return {
        ok: false as const,
        status: 409,
        error: 'Admin credentials have not been set up yet.',
      };
    }

    const userMatch = timingSafeTextEqual(username.toLowerCase(), stored.username.toLowerCase());
    const passMatch = verifyPasswordScrypt(password, stored.passwordHash);
    if (!userMatch || !passMatch) {
      return {
        ok: false as const,
        status: 401,
        error: 'Invalid admin username or password.',
      };
    }

    return {
      ok: true as const,
      token: issueToken(stored.username, stored.sessionSecret),
      username: stored.username,
    };
  }

  function changePassword(
    currentUsername: string,
    currentPassword: string,
    newPassword: string
  ) {
    if (getEnvConfig()) {
      return {
        ok: false as const,
        status: 400,
        error: 'Admin credentials are managed via server environment variables.',
      };
    }

    const stored = readStoredAuth(authFilePath);
    if (!stored) {
      return {
        ok: false as const,
        status: 409,
        error: 'Admin credentials are not initialized.',
      };
    }

    if (
      !timingSafeTextEqual(currentUsername.toLowerCase(), stored.username.toLowerCase()) ||
      !verifyPasswordScrypt(currentPassword, stored.passwordHash)
    ) {
      return {
        ok: false as const,
        status: 401,
        error: 'Current password is incorrect.',
      };
    }

    const passwordErr = validateAdminPassword(newPassword);
    if (passwordErr) {
      return { ok: false as const, status: 400, error: passwordErr };
    }

    const updated: StoredAdminAuth = {
      ...stored,
      passwordHash: hashPasswordScrypt(newPassword),
      updatedAt: new Date().toISOString(),
    };

    try {
      const tmpPath = `${authFilePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(updated, null, 2), {
        encoding: 'utf-8',
        mode: 0o600,
      });
      fs.renameSync(tmpPath, authFilePath);
    } catch {
      return {
        ok: false as const,
        status: 500,
        error: 'Failed to update admin password.',
      };
    }

    return {
      ok: true as const,
      token: issueToken(updated.username, updated.sessionSecret),
      username: updated.username,
    };
  }

  return {
    getStatus,
    setupInitialCredentials,
    login,
    changePassword,
    verifySessionToken,
  };
}
