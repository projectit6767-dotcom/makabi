import express, { NextFunction, Request, Response } from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { adminAuth } from './src/lib/firebase-admin.ts';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { getFirebaseProjectSummary } from './src/server/firebaseCatalog.ts';
import {
  createAdminAuthManager,
  type AdminTokenPayload,
} from './src/server/adminAuth.ts';
import {
  BOT_DISPLAY_NAME,
  createTelegramApiSender,
  isValidTelegramUpdate,
  processTelegramUpdate,
  START_MENU_LABELS,
  verifyTelegramWebhookSecret,
  type TelegramApiSender,
} from './src/server/telegramBot.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function createRateLimiter(maxRequests = 120, windowMs = 60_000) {
  const rateBuckets = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const bucket = rateBuckets.get(ip);

    if (!bucket || now > bucket.resetAt) {
      rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    bucket.count += 1;
    if (bucket.count > maxRequests) {
      return res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
      });
    }
    return next();
  };
}

interface AuthRequest extends Request {
  authUser?: DecodedIdToken;
  adminSession?: AdminTokenPayload;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Missing bearer token.' });
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.authUser = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired token.' });
  }
}

export function normalizePublicBaseUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProto.replace(/\/+$/, '');
}

function getConfiguredPublicBaseUrl(): string | null {
  return (
    normalizePublicBaseUrl(process.env.APP_URL) ||
    normalizePublicBaseUrl(process.env.RAILWAY_PUBLIC_DOMAIN) ||
    null
  );
}

function getBaseUrl(req: Request): string {
  const configured = getConfiguredPublicBaseUrl();
  if (configured) {
    return configured;
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

export interface ServerAppOptions {
  telegramSendApi?: TelegramApiSender;
  fetchImpl?: typeof fetch;
  adminAuthFile?: string;
}

export function createServerApp(options: ServerAppOptions = {}) {
  const app = express();
  const adminManager = createAdminAuthManager(options.adminAuthFile);
  const strictAuthLimiter = createRateLimiter(15, 15 * 60_000);

  function requireAdminSession(req: AuthRequest, res: Response, next: NextFunction) {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized: Missing admin token.' });
    }
    const payload = adminManager.verifySessionToken(token);
    if (!payload) {
      return res.status(401).json({ error: 'Unauthorized: Invalid or expired admin session.' });
    }
    req.adminSession = payload;
    return next();
  }

  async function requireAdminOrFirebase(req: AuthRequest, res: Response, next: NextFunction) {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized: Missing bearer token.' });
    }

    const adminPayload = adminManager.verifySessionToken(token);
    if (adminPayload) {
      req.adminSession = adminPayload;
      return next();
    }

    try {
      const decoded = await adminAuth.verifyIdToken(token);
      const email = decoded.email || '';
      const emailVerified = Boolean(decoded.email_verified);
      if (!emailVerified || email.toLowerCase() !== 'projectit6767@gmail.com') {
        return res.status(403).json({ error: 'Forbidden: Admin access required.' });
      }
      req.authUser = decoded;
      return next();
    } catch {
      return res.status(401).json({ error: 'Unauthorized: Invalid or expired token.' });
    }
  }

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Minimal request logger
  app.use('/api', (req, _res, next) => {
    console.info(`[API] ${new Date().toISOString()} ${req.method} ${req.path}`);
    next();
  });

  app.use('/api', createRateLimiter(120, 60_000));

  // Admin Login & Password Gate Endpoints
  app.get('/api/admin/auth/status', (req, res) => {
    const token = extractBearerToken(req);
    res.json(adminManager.getStatus(token));
  });

  app.post('/api/admin/auth/setup', strictAuthLimiter, (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = adminManager.setupInitialCredentials(username, password);
    if (!result.ok) {
      return res.status(result.status).json({ error: result.error });
    }
    return res.status(201).json({
      ok: true,
      token: result.token,
      username: result.username,
    });
  });

  app.post('/api/admin/auth/login', strictAuthLimiter, (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = adminManager.login(username, password);
    if (!result.ok) {
      return res.status(result.status).json({ error: result.error });
    }
    return res.status(200).json({
      ok: true,
      token: result.token,
      username: result.username,
    });
  });

  app.post('/api/admin/auth/change-password', strictAuthLimiter, requireAdminSession, (req: AuthRequest, res) => {
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    const currentUsername = req.adminSession?.sub || '';

    const result = adminManager.changePassword(currentUsername, currentPassword, newPassword);
    if (!result.ok) {
      return res.status(result.status).json({ error: result.error });
    }
    return res.status(200).json({
      ok: true,
      token: result.token,
      username: result.username,
    });
  });

  // Health & Readiness
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      brand: 'VELLIONA',
      environment: IS_PROD ? 'production' : 'development',
    });
  });

  // Public runtime configuration (never exposes private secrets)
  app.get('/api/config/public', (_req, res) => {
    res.json({
      telegramBotUrl:
        process.env.TELEGRAM_BOT_URL ||
        process.env.VITE_TELEGRAM_BOT_URL ||
        'https://t.me/Vellona_bot',
      supportedLanguages: ['en', 'ru', 'uz', 'es', 'fr', 'ar', 'zh'],
      supportedCurrencies: ['USD', 'EUR', 'GBP', 'AED', 'UZS', 'CNY', 'JPY'],
      integrations: {
        liveHotelSupplierConfigured: Boolean(process.env.SUPPLIER_HOTEL_API_KEY),
        liveRestaurantSupplierConfigured: Boolean(process.env.SUPPLIER_RESTAURANT_API_KEY),
        liveFxRatesConfigured: Boolean(process.env.EXCHANGE_RATE_API_KEY),
        telegramBotConfigured: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()),
        telegramWebhookSecretConfigured: Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim()),
      },
    });
  });

  // Safe non-secret Telegram integration readiness & setup details
  app.get('/api/telegram/status', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim() || '';
    const botTokenConfigured = Boolean(token);
    const webhookSecretConfigured = Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim());

    let telegramWebhookInfo: {
      ok: boolean;
      url?: string;
      pendingUpdateCount?: number;
      lastErrorMessage?: string;
      error?: string;
    } | null = null;

    if (botTokenConfigured) {
      try {
        const sendApi =
          options.telegramSendApi ||
          createTelegramApiSender(token, options.fetchImpl || fetch);
        const info = await sendApi('getWebhookInfo', {});
        if (info.ok && info.result && typeof info.result === 'object') {
          const r = info.result as Record<string, unknown>;
          telegramWebhookInfo = {
            ok: true,
            url: typeof r.url === 'string' ? r.url : '',
            pendingUpdateCount:
              typeof r.pending_update_count === 'number' ? r.pending_update_count : 0,
            lastErrorMessage:
              typeof r.last_error_message === 'string' ? r.last_error_message : undefined,
          };
        } else {
          telegramWebhookInfo = {
            ok: false,
            error: info.description || 'Unable to query Telegram getWebhookInfo.',
          };
        }
      } catch {
        telegramWebhookInfo = { ok: false, error: 'Failed to reach Telegram Bot API.' };
      }
    }

    res.json({
      botName: BOT_DISPLAY_NAME,
      botUrl:
        process.env.TELEGRAM_BOT_URL ||
        process.env.VITE_TELEGRAM_BOT_URL ||
        'https://t.me/Vellona_bot',
      botTokenConfigured,
      webhookSecretConfigured,
      webhookPath: '/api/telegram/webhook',
      recommendedWebhookUrl: `${baseUrl}/api/telegram/webhook`,
      telegramWebhookInfo,
      firebaseBackend: getFirebaseProjectSummary(),
      menuOptions: Object.values(START_MENU_LABELS),
    });
  });

  // Telegram Bot API Webhook Endpoint
  app.post('/api/telegram/webhook', async (req, res) => {
    const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    const providedSecret = req.header('x-telegram-bot-api-secret-token');

    if (!verifyTelegramWebhookSecret(providedSecret, expectedSecret)) {
      console.warn('[Telegram Webhook] Rejected request: secret token header mismatch or missing.');
      return res.status(401).json({ ok: false, error: 'Unauthorized: Invalid Telegram webhook secret.' });
    }

    if (!isValidTelegramUpdate(req.body)) {
      return res.status(400).json({ ok: false, error: 'Invalid Telegram update payload.' });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim() || '';
    const sendApi =
      options.telegramSendApi ||
      createTelegramApiSender(token, options.fetchImpl || fetch);

    try {
      const result = await processTelegramUpdate(req.body, {
        baseUrl: getBaseUrl(req),
        sendApi,
        fetchImpl: options.fetchImpl,
      });

      return res.status(200).json({
        ok: true,
        handled: result.handled,
        botTokenConfigured: Boolean(token),
      });
    } catch (err) {
      console.error('[Telegram Webhook] Processing error:', err instanceof Error ? err.message : err);
      return res.status(500).json({ ok: false, error: 'Failed to process Telegram update.' });
    }
  });

  // Admin-only endpoint to register the Telegram webhook URL using server-side secret
  app.post('/api/telegram/setup-webhook', requireAdminOrFirebase, async (req: AuthRequest, res) => {

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim() || '';
    if (!token && !options.telegramSendApi) {
      return res.status(503).json({
        error: 'TELEGRAM_BOT_TOKEN is not configured in server environment secrets.',
      });
    }

    const webhookUrl = `${getBaseUrl(req)}/api/telegram/webhook`;
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
    const sendApi =
      options.telegramSendApi ||
      createTelegramApiSender(token, options.fetchImpl || fetch);

    try {
      const payload: Record<string, unknown> = {
        url: webhookUrl,
        allowed_updates: ['message', 'callback_query'],
      };
      if (webhookSecret) {
        payload.secret_token = webhookSecret;
      }

      const tgResult = await sendApi('setWebhook', payload);
      if (!tgResult.ok) {
        return res.status(502).json({
          ok: false,
          error: tgResult.description || 'Telegram setWebhook failed.',
        });
      }

      return res.status(200).json({
        ok: true,
        webhookUrl,
        webhookSecretConfigured: Boolean(webhookSecret),
        description: tgResult.description || 'Webhook registered.',
      });
    } catch {
      return res.status(502).json({ ok: false, error: 'Unable to reach Telegram Bot API.' });
    }
  });

  // Authenticated session verification
  app.get('/api/account/session-check', requireAuth, (req: AuthRequest, res) => {
    const email = req.authUser?.email || null;
    const emailVerified = Boolean(req.authUser?.email_verified);
    res.json({
      verified: true,
      uid: req.authUser?.uid,
      email,
      emailVerified,
      isAdmin: emailVerified && email?.toLowerCase() === 'projectit6767@gmail.com',
    });
  });

  // SEO XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const routes = [
      '/',
      '/about',
      '/hotels',
      '/hotels/palazzo-mare-ravello',
      '/hotels/engadin-alpine-haus',
      '/hotels/higashiyama-water-pavilion',
      '/hotels/maison-saint-honore-paris',
      '/hotels/silk-road-palace-samarkand',
      '/hotels/gulf-horizon-palace-dubai',
      '/restaurants',
      '/restaurants/latelier-de-la-seine',
      '/restaurants/kamo-river-kaiseki',
      '/restaurants/terrazza-limonaia-ravello',
      '/restaurants/caravanserai-table-tashkent',
      '/restaurants/diwan-al-bahr-dubai',
      '/destinations',
      '/destinations/amalfi-coast-italy',
      '/destinations/kyoto-japan',
      '/destinations/engadin-st-moritz',
      '/destinations/paris-france',
      '/destinations/samarkand-uzbekistan',
      '/experiences',
      '/why-velliona',
      '/partners',
      '/contact',
      '/faq',
    ];

    const langs = ['en', 'ru', 'uz', 'es', 'fr', 'ar', 'zh'];
    const urlsXml = routes
      .map((route) => {
        const hreflangs = langs
          .map(
            (lang) =>
              `    <xhtml:link rel="alternate" hreflang="${lang}" href="${baseUrl}${route}?lang=${lang}" />`
          )
          .join('\n');
        return `  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
${hreflangs}
  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // SEO robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const robots = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /account
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(robots);
  });

  return app;
}

async function start() {
  const app = createServerApp();

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.info(`VELLIONA server listening on http://0.0.0.0:${PORT}`);

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim() || '';
    const publicBaseUrl = getConfiguredPublicBaseUrl();
    if (token && publicBaseUrl && publicBaseUrl.startsWith('https://')) {
      const webhookUrl = `${publicBaseUrl}/api/telegram/webhook`;
      const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
      const sendApi = createTelegramApiSender(token);
      const payload: Record<string, unknown> = {
        url: webhookUrl,
        allowed_updates: ['message', 'callback_query'],
      };
      if (webhookSecret) {
        payload.secret_token = webhookSecret;
      }
      void sendApi('setWebhook', payload)
        .then((tgResult) => {
          if (tgResult.ok) {
            console.info(`[Telegram Webhook] Auto-registered -> ${webhookUrl}`);
          } else {
            console.error(
              `[Telegram Webhook] Auto-registration failed: ${tgResult.description || 'Unknown error'}`
            );
          }
        })
        .catch((err) => {
          console.error(
            '[Telegram Webhook] Auto-registration network error:',
            err instanceof Error ? err.message : err
          );
        });
    } else if (token && !publicBaseUrl) {
      console.warn(
        '[Telegram Webhook] TELEGRAM_BOT_TOKEN is set, but no public HTTPS domain (APP_URL or RAILWAY_PUBLIC_DOMAIN) was detected for auto-registration.'
      );
    }
  });
}

// Only start HTTP server when executed directly (allows Vitest to import createServerApp cleanly)
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  start().catch((err) => {
    console.error('Failed to start VELLIONA server:', err);
    process.exit(1);
  });
}
