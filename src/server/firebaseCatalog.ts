import firebaseConfig from '../../firebase-applet-config.json';
import {
  DEFAULT_PLATFORM_CONFIG,
  EXPERIENCE_SERVICES,
  SAMPLE_DESTINATIONS,
  SAMPLE_HOTELS,
  SAMPLE_RESTAURANTS,
} from '../data/catalog.ts';
import type {
  DestinationGuide,
  ExperienceService,
  HotelListing,
  PlatformConfig,
  RestaurantListing,
} from '../types/velliona.ts';

export type CatalogDataSource = 'firebase' | 'demo';

export interface VellionaBotCatalog {
  destinations: DestinationGuide[];
  hotels: HotelListing[];
  restaurants: RestaurantListing[];
  experiences: ExperienceService[];
  platformConfig: PlatformConfig;
  sources: {
    destinations: CatalogDataSource;
    hotels: CatalogDataSource;
    restaurants: CatalogDataSource;
    experiences: CatalogDataSource;
    platformConfig: CatalogDataSource;
  };
  fetchedAt: number;
}

export interface SupportInquirySubmissionResult {
  referenceCode: string;
  persisted: boolean;
  source: CatalogDataSource;
}

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { timestampValue: string }
  | { nullValue: null }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreValue> } };

interface FirestoreDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

const CACHE_TTL_MS = 60_000;
let cachedCatalog: VellionaBotCatalog | null = null;

export function clearBotCatalogCache(): void {
  cachedCatalog = null;
}

export function isFirebaseConfigured(): boolean {
  const projectId = firebaseConfig?.projectId?.trim();
  const dbId = firebaseConfig?.firestoreDatabaseId?.trim();
  const apiKey = firebaseConfig?.apiKey?.trim();
  if (!projectId || !dbId || !apiKey) return false;
  if (projectId.includes('remixed-') || dbId.includes('remixed-')) return false;
  return true;
}

function getFirestoreBasePath(): string {
  const projectId = encodeURIComponent(firebaseConfig.projectId);
  const databaseId = encodeURIComponent(firebaseConfig.firestoreDatabaseId || '(default)');
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents`;
}

function decodeFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('doubleValue' in val) return val.doubleValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map((item) => decodeFirestoreValue(item));
  }
  if ('mapValue' in val) {
    return decodeFirestoreFields(val.mapValue.fields || {});
  }
  return undefined;
}

function decodeFirestoreFields(fields: Record<string, FirestoreValue>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    out[key] = decodeFirestoreValue(value);
  }
  return out;
}

function docIdFromName(name: string): string {
  const parts = name.split('/');
  return parts[parts.length - 1] || '';
}

async function fetchFirestoreCollection<T>(
  collectionName: 'hotels' | 'restaurants' | 'destinations' | 'experiences',
  fetchImpl: typeof fetch = fetch
): Promise<T[] | null> {
  if (!isFirebaseConfigured()) return null;

  const url = `${getFirestoreBasePath()}/${encodeURIComponent(collectionName)}?pageSize=50&key=${encodeURIComponent(
    firebaseConfig.apiKey
  )}`;

  try {
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { documents?: FirestoreDocument[] };
    if (!json.documents || json.documents.length === 0) return null;

    return json.documents.map((doc) => {
      const data = decodeFirestoreFields(doc.fields || {});
      return {
        id: typeof data.id === 'string' && data.id ? data.id : docIdFromName(doc.name),
        ...data,
      } as T;
    });
  } catch {
    return null;
  }
}

async function fetchPlatformConfigDoc(
  fetchImpl: typeof fetch = fetch
): Promise<PlatformConfig | null> {
  if (!isFirebaseConfigured()) return null;

  const url = `${getFirestoreBasePath()}/platformConfig/public?key=${encodeURIComponent(
    firebaseConfig.apiKey
  )}`;

  try {
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const doc = (await res.json()) as FirestoreDocument;
    if (!doc.fields) return null;
    const data = decodeFirestoreFields(doc.fields);
    const telegramBotUrl =
      typeof data.telegramBotUrl === 'string' &&
      data.telegramBotUrl.trim() &&
      !data.telegramBotUrl.includes('velliona_concierge_placeholder')
        ? data.telegramBotUrl.trim()
        : DEFAULT_PLATFORM_CONFIG.telegramBotUrl;

    return {
      telegramBotUrl,
      businessEmail:
        typeof data.businessEmail === 'string' && data.businessEmail.trim()
          ? data.businessEmail.trim()
          : DEFAULT_PLATFORM_CONFIG.businessEmail,
      supportEmail:
        typeof data.supportEmail === 'string' && data.supportEmail.trim()
          ? data.supportEmail.trim()
          : DEFAULT_PLATFORM_CONFIG.supportEmail,
      partnersEmail:
        typeof data.partnersEmail === 'string' && data.partnersEmail.trim()
          ? data.partnersEmail.trim()
          : DEFAULT_PLATFORM_CONFIG.partnersEmail,
      catalogSeeded: Boolean(data.catalogSeeded),
    };
  } catch {
    return null;
  }
}

export async function loadVellionaBotCatalog(options?: {
  bypassCache?: boolean;
  fetchImpl?: typeof fetch;
}): Promise<VellionaBotCatalog> {
  const now = Date.now();
  if (!options?.bypassCache && cachedCatalog && now - cachedCatalog.fetchedAt < CACHE_TTL_MS) {
    return cachedCatalog;
  }

  const fetchImpl = options?.fetchImpl || fetch;

  const [remoteHotels, remoteRestaurants, remoteDestinations, remoteExperiences, remoteConfig] =
    await Promise.all([
      fetchFirestoreCollection<HotelListing>('hotels', fetchImpl),
      fetchFirestoreCollection<RestaurantListing>('restaurants', fetchImpl),
      fetchFirestoreCollection<DestinationGuide>('destinations', fetchImpl),
      fetchFirestoreCollection<ExperienceService>('experiences', fetchImpl),
      fetchPlatformConfigDoc(fetchImpl),
    ]);

  const seeded = Boolean(remoteConfig?.catalogSeeded);

  const publishedHotels = (remoteHotels || []).filter(
    (h) => h && h.published !== false && typeof h.name === 'string' && typeof h.slug === 'string'
  );
  const publishedRestaurants = (remoteRestaurants || []).filter(
    (r) => r && r.published !== false && typeof r.name === 'string' && typeof r.slug === 'string'
  );
  const publishedDestinations = (remoteDestinations || []).filter(
    (d) => d && d.published !== false && typeof d.name === 'string' && typeof d.slug === 'string'
  );
  const publishedExperiences = (remoteExperiences || []).filter(
    (e) => e && e.published !== false && typeof e.title === 'string' && typeof e.slug === 'string'
  );

  const hotels =
    remoteHotels !== null || seeded ? publishedHotels : SAMPLE_HOTELS;
  const restaurants =
    remoteRestaurants !== null || seeded ? publishedRestaurants : SAMPLE_RESTAURANTS;
  const destinations =
    remoteDestinations !== null || seeded ? publishedDestinations : SAMPLE_DESTINATIONS;
  const experiences =
    remoteExperiences !== null || seeded ? publishedExperiences : EXPERIENCE_SERVICES;

  const catalog: VellionaBotCatalog = {
    destinations,
    hotels,
    restaurants,
    experiences,
    platformConfig: remoteConfig || DEFAULT_PLATFORM_CONFIG,
    sources: {
      destinations: remoteDestinations !== null || seeded ? 'firebase' : 'demo',
      hotels: remoteHotels !== null || seeded ? 'firebase' : 'demo',
      restaurants: remoteRestaurants !== null || seeded ? 'firebase' : 'demo',
      experiences: remoteExperiences !== null || seeded ? 'firebase' : 'demo',
      platformConfig: remoteConfig ? 'firebase' : 'demo',
    },
    fetchedAt: now,
  };

  if (!options?.fetchImpl) {
    cachedCatalog = catalog;
  }
  return catalog;
}

export async function submitTelegramSupportInquiry(
  input: {
    senderName: string;
    telegramUsername?: string;
    chatId: number;
    message: string;
  },
  fetchImpl: typeof fetch = fetch
): Promise<SupportInquirySubmissionResult> {
  const referenceCode = `INQ-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;

  if (!isFirebaseConfigured()) {
    return { referenceCode, persisted: false, source: 'demo' };
  }

  const inquiryId = `inq_tg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const cleanName = input.senderName.trim().slice(0, 120) || 'Telegram Traveler';
  const safeName = cleanName.length >= 2 ? cleanName : 'Telegram Traveler';
  const cleanUser = input.telegramUsername
    ? input.telegramUsername.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 64)
    : '';
  const pseudoEmail = cleanUser
    ? `${cleanUser}@telegram.velliona.local`.slice(0, 200)
    : `tg-${Math.abs(input.chatId)}@telegram.velliona.local`;

  const cleanMsg = input.message.trim().slice(0, 2400);
  const fullMessage =
    cleanMsg.length >= 10
      ? cleanMsg
      : `Telegram concierge inquiry (${cleanMsg || 'Callback request'})`.padEnd(12, ' ');

  const docPath = `projects/${firebaseConfig.projectId}/databases/${
    firebaseConfig.firestoreDatabaseId || '(default)'
  }/documents/customerInquiries/${inquiryId}`;

  const commitUrl = `${getFirestoreBasePath()}:commit?key=${encodeURIComponent(firebaseConfig.apiKey)}`;

  try {
    const res = await fetchImpl(commitUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(4500),
      body: JSON.stringify({
        writes: [
          {
            currentDocument: { exists: false },
            update: {
              name: docPath,
              fields: {
                referenceCode: { stringValue: referenceCode },
                category: { stringValue: 'General Support' },
                name: { stringValue: safeName },
                email: { stringValue: pseudoEmail },
                subject: { stringValue: 'Telegram Bot Support Request' },
                message: { stringValue: fullMessage.slice(0, 2500) },
                status: { stringValue: 'open' },
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ],
      }),
    });

    if (res.ok) {
      return { referenceCode, persisted: true, source: 'firebase' };
    }
    return { referenceCode, persisted: false, source: 'demo' };
  } catch {
    return { referenceCode, persisted: false, source: 'demo' };
  }
}

export function getFirebaseProjectSummary() {
  return {
    configured: isFirebaseConfigured(),
    projectId: firebaseConfig?.projectId || '',
    databaseId: firebaseConfig?.firestoreDatabaseId || '(default)',
  };
}
