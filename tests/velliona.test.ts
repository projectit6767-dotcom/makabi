import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BRAND_NAME,
  OFFICIAL_SLOGAN,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from '../src/i18n/translations';
import {
  convertFromUsdIndicative,
  CURRENCY_LIST,
  formatCurrencyAmount,
  formatLocalizedDate,
} from '../src/lib/currency';
import {
  EXPERIENCE_SERVICES,
  FAQ_ITEMS,
  SAMPLE_DESTINATIONS,
  SAMPLE_HOTELS,
  SAMPLE_RESTAURANTS,
  SAMPLE_TESTIMONIALS,
} from '../src/data/catalog';
import {
  getLocalizedDestination,
  getLocalizedExperience,
  getLocalizedFaq,
  getLocalizedHotel,
  getLocalizedRestaurant,
  getLocalizedTestimonial,
} from '../src/data/localizedCatalog';
import { createServerApp, normalizePublicBaseUrl } from '../server';

function collectLeafStrings(obj: unknown, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof obj === 'string') {
    out[prefix] = obj;
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      Object.assign(out, collectLeafStrings(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      Object.assign(out, collectLeafStrings(v, prefix ? `${prefix}.${k}` : k));
    }
  }
  return out;
}

describe('VELLIONA 7-Language Internationalization & Brand Integrity', () => {
  it('supports English, Russian, Uzbek (Latin), Spanish, French, Arabic (RTL), and Chinese', () => {
    expect(SUPPORTED_LANGUAGES.map((l) => l.code)).toEqual([
      'en',
      'ru',
      'uz',
      'es',
      'fr',
      'ar',
      'zh',
    ]);
    expect(SUPPORTED_LANGUAGES.map((l) => l.nativeName)).toEqual([
      'English',
      'Русский',
      'O‘zbekcha',
      'Español',
      'Français',
      'العربية',
      '中文',
    ]);
    expect(SUPPORTED_LANGUAGES.find((l) => l.code === 'ar')?.dir).toBe('rtl');
    expect(
      SUPPORTED_LANGUAGES.filter((l) => l.code !== 'ar').every((l) => l.dir === 'ltr')
    ).toBe(true);
  });

  it('preserves untranslated VELLIONA brand name and official slogan', () => {
    expect(BRAND_NAME).toBe('VELLIONA');
    expect(OFFICIAL_SLOGAN).toBe('A World, Beautifully Yours.');
    for (const lang of SUPPORTED_LANGUAGES) {
      const dict = TRANSLATIONS[lang.code];
      expect(dict.seo['/'].title).toContain('VELLIONA');
      expect(dict.hero.headline.length).toBeGreaterThan(2);
      expect(dict.nav.telegramCta.length).toBeGreaterThan(2);
    }
  });

  it('has 100% key parity and non-empty strings across all 7 language dictionaries', () => {
    const enLeaves = collectLeafStrings(TRANSLATIONS.en);
    const enKeys = Object.keys(enLeaves).sort();

    for (const lang of SUPPORTED_LANGUAGES) {
      const leaves = collectLeafStrings(TRANSLATIONS[lang.code]);
      expect(Object.keys(leaves).sort(), `Key mismatch for ${lang.code}`).toEqual(enKeys);
      for (const key of enKeys) {
        expect(leaves[key].trim().length, `${lang.code.toUpperCase()} empty at ${key}`).toBeGreaterThan(
          0
        );
      }
    }
  });

  it('fully translates all hotels, restaurants, destinations, experiences, testimonials, and FAQs in all 7 languages', () => {
    const nonEnLangs = ['ru', 'uz', 'es', 'fr', 'ar', 'zh'] as const;

    for (const hotel of SAMPLE_HOTELS) {
      const enH = getLocalizedHotel(hotel, 'en');
      for (const lang of nonEnLangs) {
        const locH = getLocalizedHotel(hotel, lang);
        expect(locH.description, `Hotel ${hotel.id} description (${lang})`).not.toBe(enH.description);
        expect(locH.shortDescription, `Hotel ${hotel.id} short (${lang})`).not.toBe(
          enH.shortDescription
        );
        expect(locH.roomTypesLocalized[0].displayName, `Hotel ${hotel.id} room (${lang})`).not.toBe(
          enH.roomTypesLocalized[0].displayName
        );
      }
    }

    for (const rest of SAMPLE_RESTAURANTS) {
      const enR = getLocalizedRestaurant(rest, 'en');
      for (const lang of nonEnLangs) {
        const locR = getLocalizedRestaurant(rest, lang);
        expect(locR.description, `Rest ${rest.id} desc (${lang})`).not.toBe(enR.description);
        expect(locR.atmosphere, `Rest ${rest.id} atmosphere (${lang})`).not.toBe(enR.atmosphere);
        expect(locR.openingHours.length).toBeGreaterThan(4);
      }
    }

    for (const dest of SAMPLE_DESTINATIONS) {
      const enD = getLocalizedDestination(dest, 'en');
      for (const lang of nonEnLangs) {
        const locD = getLocalizedDestination(dest, lang);
        expect(locD.editorialBody, `Dest ${dest.id} body (${lang})`).not.toBe(enD.editorialBody);
        expect(locD.highlights.length).toBe(enD.highlights.length);
      }
    }

    for (const exp of EXPERIENCE_SERVICES) {
      const enE = getLocalizedExperience(exp, 'en');
      for (const lang of nonEnLangs) {
        const locE = getLocalizedExperience(exp, lang);
        expect(locE.description, `Exp ${exp.id} desc (${lang})`).not.toBe(enE.description);
      }
    }

    for (const item of SAMPLE_TESTIMONIALS) {
      const enT = getLocalizedTestimonial(item, 'en');
      for (const lang of nonEnLangs) {
        const locT = getLocalizedTestimonial(item, lang);
        expect(locT.quote, `Test ${item.id} quote (${lang})`).not.toBe(enT.quote);
      }
    }

    for (const faq of FAQ_ITEMS) {
      const enF = getLocalizedFaq(faq, 'en');
      for (const lang of nonEnLangs) {
        const locF = getLocalizedFaq(faq, lang);
        expect(locF.question, `FAQ ${faq.id} q (${lang})`).not.toBe(enF.question);
        expect(locF.answer, `FAQ ${faq.id} a (${lang})`).not.toBe(enF.answer);
      }
    }
  });
});

describe('VELLIONA Currency, Localization Formatting & Catalog Integrity', () => {
  it('supports all 7 international currencies and date formatting across all 7 languages', () => {
    expect(CURRENCY_LIST.map((c) => c.code)).toEqual([
      'USD',
      'EUR',
      'GBP',
      'AED',
      'UZS',
      'CNY',
      'JPY',
    ]);
    expect(convertFromUsdIndicative(100, 'USD')).toBe(100);
    expect(convertFromUsdIndicative(100, 'EUR')).toBe(92);

    for (const lang of SUPPORTED_LANGUAGES) {
      const formattedPrice = formatCurrencyAmount(780, 'USD', lang.code);
      expect(formattedPrice.length).toBeGreaterThan(2);
      expect(formatLocalizedDate('2026-12-18', lang.code).length).toBeGreaterThan(3);
    }
  });

  it('marks all sample hotel and restaurant listings clearly as sample data', () => {
    expect(SAMPLE_HOTELS.every((h) => h.isSampleListing === true)).toBe(true);
    expect(SAMPLE_RESTAURANTS.every((r) => r.isSampleListing === true)).toBe(true);
    expect(SAMPLE_DESTINATIONS.length).toBeGreaterThanOrEqual(5);
  });
});

describe('VELLIONA Express Server Routes', () => {
  it('exposes /api/health, /api/config/public (7 languages), /sitemap.xml, and /robots.txt without payment endpoints', async () => {
    const app = createServerApp();
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      const healthRes = await fetch(`${base}/api/health`);
      expect(healthRes.status).toBe(200);
      const healthJson = await healthRes.json();
      expect(healthJson.brand).toBe('VELLIONA');

      const configRes = await fetch(`${base}/api/config/public`);
      expect(configRes.status).toBe(200);
      const configJson = await configRes.json();
      expect(configJson.supportedLanguages).toEqual(['en', 'ru', 'uz', 'es', 'fr', 'ar', 'zh']);
      expect(configJson.telegramBotUrl).toBe('https://t.me/Vellona_bot');
      expect(configJson.integrations.paymentProviderConfigured).toBeUndefined();

      const payRemovedRes = await fetch(`${base}/api/payment/prepare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderRef: 'VEL-TEST-1',
          settlementAmountUsd: 500,
          displayCurrency: 'USD',
        }),
      });
      expect(payRemovedRes.status).toBe(404);

      const sitemapRes = await fetch(`${base}/sitemap.xml`);
      expect(sitemapRes.status).toBe(200);
      const sitemapText = await sitemapRes.text();
      expect(sitemapText).toContain('<urlset');
      for (const code of ['en', 'ru', 'uz', 'es', 'fr', 'ar', 'zh']) {
        expect(sitemapText).toContain(`hreflang="${code}"`);
      }

      const robotsRes = await fetch(`${base}/robots.txt`);
      expect(robotsRes.status).toBe(200);
      const robotsText = await robotsRes.text();
      expect(robotsText).toContain('Disallow: /admin');
    } finally {
      server.close();
    }
  });
});

describe('VELLIONA Travel Assistant Telegram Bot Integration', () => {
  it('exposes safe non-secret readiness at /api/telegram/status and protects /api/telegram/setup-webhook', async () => {
    const app = createServerApp();
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      const statusRes = await fetch(`${base}/api/telegram/status`);
      expect(statusRes.status).toBe(200);
      const statusJson = await statusRes.json();
      expect(statusJson.botName).toBe('VELLIONA Travel Assistant');
      expect(statusJson.webhookPath).toBe('/api/telegram/webhook');
      expect(statusJson.menuOptions).toEqual([
        'Explore Destinations',
        'Hotels',
        'Restaurants',
        'Travel Experiences',
        'Contact Support',
      ]);

      const setupUnauthRes = await fetch(`${base}/api/telegram/setup-webhook`, {
        method: 'POST',
      });
      expect(setupUnauthRes.status).toBe(401);

      expect(normalizePublicBaseUrl('makabi-production.up.railway.app/')).toBe(
        'https://makabi-production.up.railway.app'
      );
      expect(normalizePublicBaseUrl('MY_APP_URL')).toBeNull();
    } finally {
      server.close();
    }
  });

  it('renders localized empty and unavailable states with zero fake catalog fallback when Firestore is unreachable', async () => {
    const { clearBotCatalogCache } = await import('../src/server/firebaseCatalog');
    const { resetTelegramBotMemoryState } = await import('../src/server/telegramBot');
    clearBotCatalogCache();
    resetTelegramBotMemoryState();

    const outboundCalls: Array<{ method: string; payload: Record<string, unknown> }> = [];
    const mockTelegramSend = async (method: string, payload: Record<string, unknown>) => {
      outboundCalls.push({ method, payload });
      return { ok: true, result: { message_id: outboundCalls.length } };
    };

    const offlineFetch = (async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;

    const app = createServerApp({
      telegramSendApi: mockTelegramSend,
      fetchImpl: offlineFetch,
    });
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      // 1. /start command (including HTML-unsafe display name to verify escaping)
      const startRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 1001,
          message: {
            message_id: 1,
            chat: { id: 55501, type: 'private' },
            from: { id: 55501, first_name: 'Amina <VIP>', language_code: 'en' },
            text: '/start',
          },
        }),
      });
      expect(startRes.status).toBe(200);
      expect(outboundCalls).toHaveLength(1);
      const welcomeCall = outboundCalls[0];
      expect(welcomeCall.method).toBe('sendMessage');
      expect(String(welcomeCall.payload.text)).toContain('VELLIONA Travel Assistant');
      expect(String(welcomeCall.payload.text)).toContain('Amina &lt;VIP&gt;');
      expect(String(welcomeCall.payload.text)).toContain('VELLIONA database is temporarily unavailable');

      const keyboardRows = (
        welcomeCall.payload.reply_markup as { inline_keyboard: Array<Array<{ text: string; callback_data?: string }>> }
      ).inline_keyboard;
      const buttonTexts = keyboardRows.flat().map((b) => b.text);
      expect(buttonTexts).toContain('Explore Destinations');
      expect(buttonTexts).toContain('Hotels');
      expect(buttonTexts).toContain('Restaurants');
      expect(buttonTexts).toContain('Travel Experiences');
      expect(buttonTexts).toContain('Contact Support');
      for (const code of ['EN', 'RU', 'UZ', 'ES', 'FR', 'AR', 'ZH']) {
        expect(buttonTexts).toContain(code);
      }

      // 2. Callback navigation across all 5 menu categories shows empty states & zero fake items
      const callbacks = [
        {
          data: 'menu:destinations',
          expectedText: 'No published destinations are currently in the database.',
          forbiddenText: 'Amalfi Coast',
        },
        {
          data: 'menu:hotels',
          expectedText: 'No published hotels are currently in the database.',
          forbiddenText: 'Palazzo del Mare Sanctuary',
        },
        {
          data: 'menu:restaurants',
          expectedText: 'No published restaurants are currently in the database.',
          forbiddenText: 'Atelier de la Seine',
        },
        {
          data: 'menu:experiences',
          expectedText: 'No published experiences are currently in the database.',
          forbiddenText: 'Airport Transfers',
        },
        {
          data: 'menu:support',
          expectedText: 'VELLIONA Contact Support',
          forbiddenText: 'Demo',
        },
      ];

      for (let i = 0; i < callbacks.length; i++) {
        const cb = callbacks[i];
        const beforeCount = outboundCalls.length;
        const cbRes = await fetch(`${base}/api/telegram/webhook`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            update_id: 1002 + i,
            callback_query: {
              id: `cb-${i}`,
              from: { id: 55501, first_name: 'Amina', language_code: 'en' },
              message: { message_id: 2, chat: { id: 55501, type: 'private' } },
              data: cb.data,
            },
          }),
        });
        expect(cbRes.status).toBe(200);
        const added = outboundCalls.slice(beforeCount);
        expect(added.some((c) => c.method === 'answerCallbackQuery')).toBe(true);
        const msgCall = added.find((c) => c.method === 'sendMessage');
        expect(msgCall).toBeDefined();
        expect(String(msgCall?.payload.text)).toContain(cb.expectedText);
        expect(String(msgCall?.payload.text)).not.toContain(cb.forbiddenText);
      }

      // 3. Support reply reports unavailable storage cleanly without fake demo confirmation
      const beforeSupport = outboundCalls.length;
      const supportMsgRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 1010,
          message: {
            message_id: 10,
            chat: { id: 55501, type: 'private' },
            from: { id: 55501, first_name: 'Amina', username: 'amina_travel' },
            text: 'Need airport transfer in Paris on June 15',
          },
        }),
      });
      expect(supportMsgRes.status).toBe(200);
      const supportCall = outboundCalls.slice(beforeSupport).find((c) => c.method === 'sendMessage');
      expect(String(supportCall?.payload.text)).toContain('INQ-');
      expect(String(supportCall?.payload.text)).toContain('Database temporarily unreachable');

      // 4. Switching language in Telegram bot to Spanish, Arabic, and Chinese
      const langChecks = [
        { data: 'lang:es', expectedText: 'Bienvenido, Amina' },
        { data: 'lang:ar', expectedText: 'مرحباً بك، Amina' },
        { data: 'lang:zh', expectedText: '欢迎您，Amina' },
      ];
      for (let i = 0; i < langChecks.length; i++) {
        const lc = langChecks[i];
        const beforeLang = outboundCalls.length;
        const langRes = await fetch(`${base}/api/telegram/webhook`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            update_id: 1020 + i,
            callback_query: {
              id: `lang-cb-${i}`,
              from: { id: 55501, first_name: 'Amina', language_code: 'en' },
              message: { message_id: 11 + i, chat: { id: 55501, type: 'private' } },
              data: lc.data,
            },
          }),
        });
        expect(langRes.status).toBe(200);
        const msgCall = outboundCalls.slice(beforeLang).find((c) => c.method === 'sendMessage');
        expect(String(msgCall?.payload.text)).toContain(lc.expectedText);
      }
    } finally {
      server.close();
    }
  });

  it('serves live Firestore database entries and persists support requests without demo labels', async () => {
    const { clearBotCatalogCache } = await import('../src/server/firebaseCatalog');
    const { resetTelegramBotMemoryState } = await import('../src/server/telegramBot');
    clearBotCatalogCache();
    resetTelegramBotMemoryState();

    const outboundCalls: Array<{ method: string; payload: Record<string, unknown> }> = [];
    const mockTelegramSend = async (method: string, payload: Record<string, unknown>) => {
      outboundCalls.push({ method, payload });
      return { ok: true, result: { message_id: outboundCalls.length } };
    };

    const firestoreFetch = (async (input: string | URL) => {
      const url = String(input);
      if (url.includes('/documents/hotels')) {
        return new Response(
          JSON.stringify({
            documents: [
              {
                name: 'projects/test/databases/test/documents/hotels/hotel-registan',
                fields: {
                  slug: { stringValue: 'registan-grand' },
                  name: { stringValue: 'Registan Grand Hotel' },
                  city: { stringValue: 'Samarkand' },
                  country: { stringValue: 'Uzbekistan' },
                  region: { stringValue: 'Central Asia' },
                  category: { stringValue: 'Luxury Palace' },
                  rating: { doubleValue: 4.9 },
                  basePriceUsd: { integerValue: '420' },
                  shortDescription: { stringValue: 'Silk Road heritage sanctuary near Registan.' },
                  description: { stringValue: 'Custom database hotel description for Samarkand guests.' },
                  imageUrl: { stringValue: 'https://example.com/registan.jpg' },
                  amenities: { arrayValue: { values: [{ stringValue: 'Private Courtyard' }] } },
                  roomTypes: { arrayValue: { values: [] } },
                  isSampleListing: { booleanValue: false },
                  published: { booleanValue: true },
                },
              },
            ],
          }),
          { status: 200 }
        );
      }
      if (url.includes('/documents/destinations')) {
        return new Response(
          JSON.stringify({
            documents: [
              {
                name: 'projects/test/databases/test/documents/destinations/dest-samarkand',
                fields: {
                  slug: { stringValue: 'samarkand-heritage' },
                  name: { stringValue: 'Samarkand' },
                  country: { stringValue: 'Uzbekistan' },
                  region: { stringValue: 'Central Asia' },
                  category: { stringValue: 'Cultural' },
                  tagline: { stringValue: 'Timeless turquoise domes along the Silk Road.' },
                  summary: { stringValue: 'Historic crossroads managed via Firestore admin.' },
                  editorialBody: { stringValue: 'Full editorial note stored in Firebase.' },
                  bestSeason: { stringValue: 'April – October' },
                  imageUrl: { stringValue: 'https://example.com/samarkand.jpg' },
                  highlights: { arrayValue: { values: [{ stringValue: 'Registan Square' }] } },
                  published: { booleanValue: true },
                },
              },
            ],
          }),
          { status: 200 }
        );
      }
      if (url.includes('/documents/restaurants') || url.includes('/documents/experiences')) {
        return new Response(JSON.stringify({ documents: [] }), { status: 200 });
      }
      if (url.includes('/documents/platformConfig/public')) {
        return new Response(
          JSON.stringify({
            name: 'projects/test/databases/test/documents/platformConfig/public',
            fields: {
              telegramBotUrl: { stringValue: 'https://t.me/Vellona_bot' },
              businessEmail: { stringValue: 'concierge@velliona.test' },
              supportEmail: { stringValue: 'support@velliona.test' },
              partnersEmail: { stringValue: 'partners@velliona.test' },
            },
          }),
          { status: 200 }
        );
      }
      if (url.includes(':commit')) {
        return new Response(JSON.stringify({ writeResults: [{}] }), { status: 200 });
      }
      return new Response('{}', { status: 404 });
    }) as unknown as typeof fetch;

    const app = createServerApp({
      telegramSendApi: mockTelegramSend,
      fetchImpl: firestoreFetch,
    });
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 3001,
          message: {
            message_id: 1,
            chat: { id: 77701, type: 'private' },
            from: { id: 77701, first_name: 'Sardor', language_code: 'en' },
            text: '/start',
          },
        }),
      });
      const startText = String(outboundCalls[0].payload.text);
      expect(startText).toContain('Connected to live VELLIONA Firebase database.');
      expect(startText).not.toContain('Demo');

      const beforeHotels = outboundCalls.length;
      await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 3002,
          callback_query: {
            id: 'cb-live-hotels',
            from: { id: 77701, first_name: 'Sardor', language_code: 'en' },
            message: { message_id: 2, chat: { id: 77701, type: 'private' } },
            data: 'menu:hotels',
          },
        }),
      });
      const hotelsText = String(
        outboundCalls.slice(beforeHotels).find((c) => c.method === 'sendMessage')?.payload.text
      );
      expect(hotelsText).toContain('Registan Grand Hotel');
      expect(hotelsText).toContain('Source: Live VELLIONA Firebase database');
      expect(hotelsText).not.toContain('[Demo / Sample]');

      const beforeSupport = outboundCalls.length;
      await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 3003,
          message: {
            message_id: 3,
            chat: { id: 77701, type: 'private' },
            from: { id: 77701, first_name: 'Sardor', username: 'sardor_uz' },
            text: '/support Please arrange Samarkand transfer',
          },
        }),
      });
      const supportText = String(
        outboundCalls.slice(beforeSupport).find((c) => c.method === 'sendMessage')?.payload.text
      );
      expect(supportText).toContain('Saved to VELLIONA Firebase support queue.');
    } finally {
      server.close();
    }
  });

  it('enforces X-Telegram-Bot-Api-Secret-Token when TELEGRAM_WEBHOOK_SECRET is configured and rejects malformed updates', async () => {
    const prevSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    process.env.TELEGRAM_WEBHOOK_SECRET = 'unit-test-webhook-secret';

    const app = createServerApp({
      telegramSendApi: async () => ({ ok: true }),
    });
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      const missingRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update_id: 2001,
          message: { message_id: 1, chat: { id: 1, type: 'private' }, text: '/start' },
        }),
      });
      expect(missingRes.status).toBe(401);

      const wrongRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'wrong-secret',
        },
        body: JSON.stringify({
          update_id: 2001,
          message: { message_id: 1, chat: { id: 1, type: 'private' }, text: '/start' },
        }),
      });
      expect(wrongRes.status).toBe(401);

      const badPayloadRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'unit-test-webhook-secret',
        },
        body: JSON.stringify({ invalid: true }),
      });
      expect(badPayloadRes.status).toBe(400);

      const validRes = await fetch(`${base}/api/telegram/webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'unit-test-webhook-secret',
        },
        body: JSON.stringify({
          update_id: 2002,
          message: { message_id: 2, chat: { id: 2, type: 'private' }, text: '/start' },
        }),
      });
      expect(validRes.status).toBe(200);
    } finally {
      if (prevSecret === undefined) {
        delete process.env.TELEGRAM_WEBHOOK_SECRET;
      } else {
        process.env.TELEGRAM_WEBHOOK_SECRET = prevSecret;
      }
      server.close();
    }
  });
});

describe('VELLIONA Admin Authentication & Dynamic Catalog Overrides', () => {
  it('enforces first-run admin setup, scrypt password login, password rotation, and Bearer protection on webhook setup', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'velliona-admin-test-'));
    const authFile = path.join(tmpDir, 'admin-auth.json');
    const app = createServerApp({
      adminAuthFile: authFile,
      telegramSendApi: async () => ({ ok: true }),
    });
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === 'object' && addr ? addr.port : 0;
    const base = `http://127.0.0.1:${port}`;

    try {
      const statusBefore = await fetch(`${base}/api/admin/auth/status`);
      expect(statusBefore.status).toBe(200);
      const statusBeforeJson = await statusBefore.json();
      expect(statusBeforeJson.initialized).toBe(false);
      expect(statusBeforeJson.source).toBe('unconfigured');

      // 1. Initial setup succeeds once
      const setupRes = await fetch(`${base}/api/admin/auth/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'velliona_admin', password: 'InitialStrongPassword123' }),
      });
      expect(setupRes.status).toBe(201);
      const setupJson = await setupRes.json();
      expect(setupJson.ok).toBe(true);
      expect(setupJson.username).toBe('velliona_admin');
      expect(typeof setupJson.token).toBe('string');

      // 2. Duplicate setup is blocked with 409
      const dupSetupRes = await fetch(`${base}/api/admin/auth/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'attacker', password: 'AnotherPassword123' }),
      });
      expect(dupSetupRes.status).toBe(409);

      // 3. Wrong password login returns 401
      const badLoginRes = await fetch(`${base}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'velliona_admin', password: 'wrong-password' }),
      });
      expect(badLoginRes.status).toBe(401);

      // 4. Valid login returns Bearer token
      const loginRes = await fetch(`${base}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'velliona_admin', password: 'InitialStrongPassword123' }),
      });
      expect(loginRes.status).toBe(200);
      const loginJson = await loginRes.json();
      expect(typeof loginJson.token).toBe('string');

      // 5. Admin Bearer token authorizes /api/telegram/setup-webhook (past auth gate)
      const webhookRes = await fetch(`${base}/api/telegram/setup-webhook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${loginJson.token}`,
        },
        body: JSON.stringify({}),
      });
      // Auth passed (if TELEGRAM_BOT_TOKEN is unset in test env, returns 400 rather than 401/403)
      expect(webhookRes.status).not.toBe(401);
      expect(webhookRes.status).not.toBe(403);

      // 6. Change password invalidates old password and works with new password
      const changeRes = await fetch(`${base}/api/admin/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${loginJson.token}`,
        },
        body: JSON.stringify({
          currentPassword: 'InitialStrongPassword123',
          newPassword: 'RotatedStrongPassword456',
        }),
      });
      expect(changeRes.status).toBe(200);

      const oldPassLogin = await fetch(`${base}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'velliona_admin', password: 'InitialStrongPassword123' }),
      });
      expect(oldPassLogin.status).toBe(401);

      const newPassLogin = await fetch(`${base}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'velliona_admin', password: 'RotatedStrongPassword456' }),
      });
      expect(newPassLogin.status).toBe(200);
    } finally {
      server.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('preserves admin Firestore edits instead of shadowing them with static translation overrides', () => {
    const editedHotel = {
      ...SAMPLE_HOTELS[0],
      shortDescription: 'Updated Sanctuary Short Description from Admin',
      description: 'Updated Full Description edited via Admin Console.',
    };
    const ruHotel = getLocalizedHotel(editedHotel, 'ru');
    expect(ruHotel.shortDescription).toBe('Updated Sanctuary Short Description from Admin');
    expect(ruHotel.description).toBe('Updated Full Description edited via Admin Console.');

    const editedRest = {
      ...SAMPLE_RESTAURANTS[0],
      description: 'Updated Chef Menu Description from Admin.',
    };
    expect(getLocalizedRestaurant(editedRest, 'uz').description).toBe(
      'Updated Chef Menu Description from Admin.'
    );

    const editedDest = {
      ...SAMPLE_DESTINATIONS[0],
      tagline: 'Updated Custom Tagline from Admin',
    };
    expect(getLocalizedDestination(editedDest, 'ru').tagline).toBe(
      'Updated Custom Tagline from Admin'
    );

    const editedExp = {
      ...EXPERIENCE_SERVICES[0],
      title: 'Custom Private Aviation Charter',
    };
    expect(getLocalizedExperience(editedExp, 'uz').title).toBe('Custom Private Aviation Charter');

    const editedTest = {
      ...SAMPLE_TESTIMONIALS[0],
      quote: 'Freshly curated traveler testimonial from Firestore.',
    };
    expect(getLocalizedTestimonial(editedTest, 'ru').quote).toBe(
      'Freshly curated traveler testimonial from Firestore.'
    );
  });
});


