import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';
import {
  DEFAULT_PLATFORM_CONFIG,
  EXPERIENCE_SERVICES,
  SAMPLE_DESTINATIONS,
  SAMPLE_HOTELS,
  SAMPLE_RESTAURANTS,
  SAMPLE_TESTIMONIALS,
} from '../data/catalog';
import {
  isAdminEmail,
  loadFullCatalog,
  syncUserProfile,
  updateUserProfile,
} from '../services/firestoreService';
import { SUPPORTED_LANGUAGES, TRANSLATIONS, TranslationDictionary } from '../i18n/translations';
import {
  CatalogSources,
  DestinationGuide,
  ExperienceService,
  HotelListing,
  PlatformConfig,
  RestaurantListing,
  SupportedCurrency,
  SupportedLanguage,
  TestimonialRecord,
  UserProfile,
} from '../types/velliona';

interface VellionaContextValue {
  currentPath: string;
  currentSearch: string;
  navigate: (path: string) => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  dir: 'ltr' | 'rtl';
  t: TranslationDictionary;
  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  hotels: HotelListing[];
  restaurants: RestaurantListing[];
  destinations: DestinationGuide[];
  experiences: ExperienceService[];
  testimonials: TestimonialRecord[];
  platformConfig: PlatformConfig;
  catalogLoading: boolean;
  catalogSeeded: boolean;
  catalogSources: CatalogSources;
  refreshCatalog: () => Promise<void>;
}

const VellionaContext = createContext<VellionaContextValue | null>(null);

const LANG_STORAGE_KEY = 'velliona_lang';
const CURR_STORAGE_KEY = 'velliona_curr';

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang') as SupportedLanguage | null;
  if (queryLang && SUPPORTED_LANGUAGES.some((l) => l.code === queryLang)) {
    return queryLang;
  }
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as SupportedLanguage | null;
  if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
    return saved;
  }
  return 'en';
}

function getInitialCurrency(): SupportedCurrency {
  if (typeof window === 'undefined') return 'USD';
  const saved = window.localStorage.getItem(CURR_STORAGE_KEY) as SupportedCurrency | null;
  if (saved && ['USD', 'EUR', 'GBP', 'AED', 'UZS', 'CNY', 'JPY'].includes(saved)) {
    return saved;
  }
  return 'USD';
}

const INITIAL_SOURCES: CatalogSources = {
  hotels: 'sample',
  restaurants: 'sample',
  destinations: 'sample',
  experiences: 'sample',
  testimonials: 'sample',
  platformConfig: 'sample',
};

export const VellionaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );
  const [currentSearch, setCurrentSearch] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search || '' : ''
  );
  const [language, setLanguageState] = useState<SupportedLanguage>(getInitialLanguage);
  const [currency, setCurrencyState] = useState<SupportedCurrency>(getInitialCurrency);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [hotels, setHotels] = useState<HotelListing[]>(SAMPLE_HOTELS);
  const [restaurants, setRestaurants] = useState<RestaurantListing[]>(SAMPLE_RESTAURANTS);
  const [destinations, setDestinations] = useState<DestinationGuide[]>(SAMPLE_DESTINATIONS);
  const [experiences, setExperiences] = useState<ExperienceService[]>(EXPERIENCE_SERVICES);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(SAMPLE_TESTIMONIALS);
  const [platformConfig, setPlatformConfig] = useState<PlatformConfig>(DEFAULT_PLATFORM_CONFIG);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogSeeded, setCatalogSeeded] = useState(false);
  const [catalogSources, setCatalogSources] = useState<CatalogSources>(INITIAL_SOURCES);

  const dir: 'ltr' | 'rtl' =
    SUPPORTED_LANGUAGES.find((l) => l.code === language)?.dir || 'ltr';

  const t = useMemo(() => TRANSLATIONS[language] || TRANSLATIONS.en, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
  }, [language, dir]);

  useEffect(() => {
    window.localStorage.setItem(CURR_STORAGE_KEY, currency);
  }, [currency]);

  // Dynamic SEO updates per route and language
  useEffect(() => {
    const baseRoute = '/' + (currentPath.split('/').filter(Boolean)[0] || '');
    const seoMap = t.seo as Record<string, { title: string; description: string }>;
    const seo = seoMap[baseRoute] || t.seo['/'];
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);

    // Maintain international hreflang links using live origin
    const origin = window.location.origin;
    const pathPart = currentPath === '/' ? '' : currentPath;
    document.querySelectorAll('link[data-velliona-hreflang]').forEach((el) => el.remove());
    const langs = ['x-default', ...SUPPORTED_LANGUAGES.map((l) => l.code)];
    langs.forEach((code) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = code;
      link.href = code === 'x-default' ? `${origin}${pathPart || '/'}` : `${origin}${pathPart || '/'}?lang=${code}`;
      link.setAttribute('data-velliona-hreflang', 'true');
      document.head.appendChild(link);
    });
  }, [currentPath, t]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setCurrentSearch(window.location.search || '');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    const parsed = new URL(normalized, window.location.origin);
    const nextPathname = parsed.pathname || '/';
    const nextSearch = parsed.search || '';
    const fullTarget = `${nextPathname}${nextSearch}`;

    if (`${window.location.pathname}${window.location.search}` !== fullTarget) {
      window.history.pushState({}, '', fullTarget);
    }
    setCurrentPath(nextPathname);
    setCurrentSearch(nextSearch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const res = await loadFullCatalog();
      setHotels(res.hotels);
      setRestaurants(res.restaurants);
      setDestinations(res.destinations);
      setExperiences(res.experiences);
      setTestimonials(res.testimonials);
      setPlatformConfig(res.platformConfig);
      setCatalogSources(res.sources);
      setCatalogSeeded(res.catalogSeeded);
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const loadUserProfile = useCallback(
    async (firebaseUser: User) => {
      if (!firebaseUser.email) return;
      try {
        const synced = await syncUserProfile(
          firebaseUser.uid,
          firebaseUser.email,
          firebaseUser.displayName || firebaseUser.email.split('@')[0],
          language,
          currency
        );
        setProfile(synced);
        const validSyncedLang = SUPPORTED_LANGUAGES.some((l) => l.code === synced.preferredLanguage)
          ? synced.preferredLanguage
          : 'en';
        if (validSyncedLang !== language) {
          setLanguageState(validSyncedLang);
        }
        if (synced.preferredCurrency && synced.preferredCurrency !== currency) {
          setCurrencyState(synced.preferredCurrency);
        }
      } catch (err) {
        console.error('Failed to sync profile:', err);
      }
    },
    // Intentionally omit language/currency so initial login restores stored preferences
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await loadUserProfile(firebaseUser);
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [loadUserProfile]);

  const setLanguage = useCallback(
    (lang: SupportedLanguage) => {
      setLanguageState(lang);
      if (user && profile) {
        void updateUserProfile(user.uid, {
          displayName: profile.displayName,
          phone: profile.phone,
          country: profile.country,
          preferredLanguage: lang,
          preferredCurrency: currency,
        }).catch(() => undefined);
      }
    },
    [user, profile, currency]
  );

  const setCurrency = useCallback(
    (curr: SupportedCurrency) => {
      setCurrencyState(curr);
      if (user && profile) {
        void updateUserProfile(user.uid, {
          displayName: profile.displayName,
          phone: profile.phone,
          country: profile.country,
          preferredLanguage: language,
          preferredCurrency: curr,
        }).catch(() => undefined);
      }
    },
    [user, profile, language]
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : (TRANSLATIONS[language] || TRANSLATIONS.en).errors.signInGeneric;
      setAuthError(msg);
    }
  }, [language]);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await loadUserProfile(user);
    }
  }, [user, loadUserProfile]);

  const isAdmin = useMemo(
    () => Boolean(user && isAdminEmail(user.email, user.emailVerified)),
    [user]
  );

  const value: VellionaContextValue = {
    currentPath,
    currentSearch,
    navigate,
    language,
    setLanguage,
    dir,
    t,
    currency,
    setCurrency,
    user,
    profile,
    authReady,
    isAdmin,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutUser,
    refreshProfile,
    hotels,
    restaurants,
    destinations,
    experiences,
    testimonials,
    platformConfig,
    catalogLoading,
    catalogSeeded,
    catalogSources,
    refreshCatalog,
  };

  return <VellionaContext.Provider value={value}>{children}</VellionaContext.Provider>;
};

export function useVelliona(): VellionaContextValue {
  const ctx = useContext(VellionaContext);
  if (!ctx) {
    throw new Error('useVelliona must be used inside VellionaProvider');
  }
  return ctx;
}
