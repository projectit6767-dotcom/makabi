import { SupportedCurrency, SupportedLanguage } from '../types/velliona';

export interface CurrencyConfig {
  code: SupportedCurrency;
  symbol: string;
  label: string;
  indicativeRateFromUsd: number;
  decimals: number;
}

/**
 * Extensible currency registry.
 * NOTE: Indicative multipliers are static reference values for display estimation only.
 * They are NOT live market exchange rates until an external FX provider is connected.
 */
export const CURRENCIES: Record<SupportedCurrency, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: 'US Dollar', indicativeRateFromUsd: 1, decimals: 0 },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro', indicativeRateFromUsd: 0.92, decimals: 0 },
  GBP: { code: 'GBP', symbol: '£', label: 'British Pound', indicativeRateFromUsd: 0.79, decimals: 0 },
  AED: { code: 'AED', symbol: 'AED', label: 'UAE Dirham', indicativeRateFromUsd: 3.67, decimals: 0 },
  UZS: { code: 'UZS', symbol: 'UZS', label: 'Uzbekistani Som', indicativeRateFromUsd: 12850, decimals: 0 },
  CNY: { code: 'CNY', symbol: '¥', label: 'Chinese Yuan', indicativeRateFromUsd: 7.24, decimals: 0 },
  JPY: { code: 'JPY', symbol: '¥', label: 'Japanese Yen', indicativeRateFromUsd: 152, decimals: 0 },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

const LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  uz: 'uz-Latn-UZ',
  es: 'es-ES',
  fr: 'fr-FR',
  ar: 'ar-AE',
  zh: 'zh-CN',
};

export function convertFromUsdIndicative(amountUsd: number, targetCurrency: SupportedCurrency): number {
  const cfg = CURRENCIES[targetCurrency] || CURRENCIES.USD;
  return Math.round(amountUsd * cfg.indicativeRateFromUsd);
}

export function formatCurrencyAmount(
  amountUsd: number,
  displayCurrency: SupportedCurrency,
  language: SupportedLanguage = 'en'
): string {
  const cfg = CURRENCIES[displayCurrency] || CURRENCIES.USD;
  const converted = convertFromUsdIndicative(amountUsd, cfg.code);
  const locale = LOCALE_MAP[language] || 'en-US';

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: cfg.code,
      maximumFractionDigits: cfg.decimals,
      minimumFractionDigits: cfg.decimals,
    }).format(converted);
  } catch {
    return `${cfg.code} ${converted.toLocaleString('en-US')}`;
  }
}

export function formatExactAmount(
  amount: number,
  currency: SupportedCurrency,
  language: SupportedLanguage = 'en'
): string {
  const cfg = CURRENCIES[currency] || CURRENCIES.USD;
  const locale = LOCALE_MAP[language] || 'en-US';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: cfg.code,
      maximumFractionDigits: cfg.decimals,
      minimumFractionDigits: cfg.decimals,
    }).format(amount);
  } catch {
    return `${cfg.code} ${amount.toLocaleString('en-US')}`;
  }
}

export function formatLocalizedDate(isoDate: string, language: SupportedLanguage): string {
  if (!isoDate) return '';
  const locale = LOCALE_MAP[language] || 'en-US';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}
