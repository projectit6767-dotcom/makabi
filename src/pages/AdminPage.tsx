import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  KeyRound,
  Lock,
  Pencil,
  RefreshCw,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import {
  DESTINATION_CATEGORY_LABELS,
  HOTEL_CATEGORY_LABELS,
} from '../data/localizedCatalog';
import {
  adminDeleteBooking,
  adminDeleteCustomerInquiry,
  adminDeleteDestination,
  adminDeleteExperience,
  adminDeleteHotel,
  adminDeletePartnerInquiry,
  adminDeleteRestaurant,
  adminDeleteTestimonial,
  adminFetchAllBookings,
  adminFetchAllDestinations,
  adminFetchAllExperiences,
  adminFetchAllHotels,
  adminFetchAllRestaurants,
  adminFetchAllTestimonials,
  adminFetchAllUsers,
  adminFetchCustomerInquiries,
  adminFetchPartnerInquiries,
  adminSaveDestination,
  adminSaveExperience,
  adminSaveHotel,
  adminSavePlatformConfig,
  adminSaveRestaurant,
  adminSaveTestimonial,
  adminSeedCatalogToFirestore,
  adminUpdateBookingStatus,
  adminUpdateCustomerInquiryStatus,
  adminUpdatePartnerStatus,
} from '../services/firestoreService';
import {
  IMG_DEST_AMALFI,
  IMG_EXP_ARRIVAL,
  IMG_HOTEL_ALPINE,
  IMG_RESTAURANT_PARIS,
} from '../data/catalog';
import {
  BookingRecord,
  BookingStatus,
  CustomerInquiryRecord,
  DestinationCategory,
  DestinationGuide,
  ExperienceService,
  HotelCategory,
  HotelListing,
  PartnerInquiryRecord,
  PlatformConfig,
  RestaurantListing,
  TestimonialRecord,
  UserProfile,
} from '../types/velliona';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'hotels'
  | 'restaurants'
  | 'destinations'
  | 'experiences'
  | 'partners'
  | 'inquiries'
  | 'testimonials'
  | 'users'
  | 'config';

interface AdminAuthStatusResponse {
  initialized: boolean;
  authenticated: boolean;
  username: string | null;
  source: 'env' | 'setup_file' | 'unconfigured';
}

interface TelegramStatusResponse {
  botName: string;
  botUrl: string;
  botTokenConfigured: boolean;
  webhookSecretConfigured: boolean;
  recommendedWebhookUrl: string;
}

const CYRILLIC_MAP: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
  ў: 'o',
  қ: 'q',
  ғ: 'g',
  ҳ: 'h',
};

function slugifySafe(val: string): string {
  const transliterated = val
    .toLowerCase()
    .split('')
    .map((ch) => (CYRILLIC_MAP[ch] !== undefined ? CYRILLIC_MAP[ch] : ch))
    .join('')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  if (transliterated.length >= 2) return transliterated;
  return `item-${Date.now().toString(36)}`;
}

function parseCsvList(raw: string, fallback: string[]): string[] {
  const items = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : fallback;
}

export const AdminPage: React.FC = () => {
  const {
    user,
    authReady,
    isAdmin,
    hotels: publicHotels,
    restaurants: publicRestaurants,
    destinations: publicDestinations,
    experiences: publicExperiences,
    catalogSources,
    platformConfig,
    refreshCatalog,
    signInWithGoogle,
    signOutUser,
    t,
    language,
  } = useVelliona();

  // --- Admin Login + Password Session State (Memory Only) ---
  const [adminStatus, setAdminStatus] = useState<AdminAuthStatusResponse | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [loginUsernameInput, setLoginUsernameInput] = useState('');
  const [loginPasswordInput, setLoginPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // --- Console Workspace State ---
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [partnerInquiries, setPartnerInquiries] = useState<PartnerInquiryRecord[]>([]);
  const [customerInquiries, setCustomerInquiries] = useState<CustomerInquiryRecord[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<TestimonialRecord[]>([]);
  const [adminHotels, setAdminHotels] = useState<HotelListing[]>([]);
  const [adminRestaurants, setAdminRestaurants] = useState<RestaurantListing[]>([]);
  const [adminDestinations, setAdminDestinations] = useState<DestinationGuide[]>([]);
  const [adminExperiences, setAdminExperiences] = useState<ExperienceService[]>([]);

  const [configDraft, setConfigDraft] = useState<PlatformConfig>(platformConfig);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // --- Bookings Filter ---
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<'all' | BookingStatus>('all');

  // --- Hotel Create/Edit State ---
  const [editingHotel, setEditingHotel] = useState<HotelListing | null>(null);
  const [hotelName, setHotelName] = useState('');
  const [hotelCity, setHotelCity] = useState('');
  const [hotelCountry, setHotelCountry] = useState('');
  const [hotelRegion, setHotelRegion] = useState('Europe');
  const [hotelCategory, setHotelCategory] = useState<HotelCategory>('Boutique Sanctuary');
  const [hotelRating, setHotelRating] = useState(4.8);
  const [hotelPrice, setHotelPrice] = useState(550);
  const [hotelShortDesc, setHotelShortDesc] = useState(
    'Curated international property managed in the VELLIONA catalog.'
  );
  const [hotelDesc, setHotelDesc] = useState(
    'Curated hospitality property connected to the VELLIONA booking request and travel concierge platform.'
  );
  const [hotelImageUrl, setHotelImageUrl] = useState(IMG_HOTEL_ALPINE);
  const [hotelAmenitiesCsv, setHotelAmenitiesCsv] = useState('Concierge Desk, Private Transfer');
  const [hotelPublished, setHotelPublished] = useState(true);

  // --- Restaurant Create/Edit State ---
  const [editingRest, setEditingRest] = useState<RestaurantListing | null>(null);
  const [restName, setRestName] = useState('');
  const [restCity, setRestCity] = useState('');
  const [restCountry, setRestCountry] = useState('');
  const [restCuisine, setRestCuisine] = useState('Contemporary');
  const [restPriceCat, setRestPriceCat] = useState<'$$' | '$$$' | '$$$$'>('$$$');
  const [restAvgPrice, setRestAvgPrice] = useState(140);
  const [restRating, setRestRating] = useState(4.8);
  const [restAtmosphere, setRestAtmosphere] = useState('Refined architectural dining room');
  const [restShortDesc, setRestShortDesc] = useState(
    'Curated dining venue managed via the VELLIONA catalog.'
  );
  const [restDesc, setRestDesc] = useState(
    'International dining destination connected to the VELLIONA table reservation request platform.'
  );
  const [restImageUrl, setRestImageUrl] = useState(IMG_RESTAURANT_PARIS);
  const [restSeatingCsv, setRestSeatingCsv] = useState('Main Dining Salon, Private Table');
  const [restPublished, setRestPublished] = useState(true);

  // --- Destination Create/Edit State ---
  const [editingDest, setEditingDest] = useState<DestinationGuide | null>(null);
  const [destName, setDestName] = useState('');
  const [destCountry, setDestCountry] = useState('');
  const [destRegion, setDestRegion] = useState('Mediterranean Europe');
  const [destCategory, setDestCategory] = useState<DestinationCategory>('Cultural');
  const [destTagline, setDestTagline] = useState(
    'Curated destination guide created for international travelers.'
  );
  const [destSummary, setDestSummary] = useState(
    'Regional destination overview prepared for international travelers exploring stays and dining.'
  );
  const [destEditorial, setDestEditorial] = useState(
    'Editorial travel brief detailing seasonal highlights, cultural access, and hospitality coordination across the region.'
  );
  const [destBestSeason, setDestBestSeason] = useState('Spring & Autumn');
  const [destImageUrl, setDestImageUrl] = useState(IMG_DEST_AMALFI);
  const [destHighlightsCsv, setDestHighlightsCsv] = useState(
    'Curated stays, Regional dining, Private transfers'
  );
  const [destPublished, setDestPublished] = useState(true);

  // --- Experience Create/Edit State ---
  const [editingExp, setEditingExp] = useState<ExperienceService | null>(null);
  const [expTitle, setExpTitle] = useState('');
  const [expCategory, setExpCategory] = useState('Concierge Service');
  const [expEstimateUsd, setExpEstimateUsd] = useState(250);
  const [expSummary, setExpSummary] = useState(
    'Tailored international travel assistance and ground coordination.'
  );
  const [expDesc, setExpDesc] = useState(
    'Bespoke concierge coordination tailored around itinerary timing, local hosts, and private transfers.'
  );
  const [expImageUrl, setExpImageUrl] = useState(IMG_EXP_ARRIVAL);
  const [expHighlightsCsv, setExpHighlightsCsv] = useState(
    'Dedicated coordinator, Multilingual support, Flexible scheduling'
  );
  const [expPublished, setExpPublished] = useState(true);

  // --- Testimonial Create/Edit State ---
  const [editingTest, setEditingTest] = useState<TestimonialRecord | null>(null);
  const [testAuthor, setTestAuthor] = useState('');
  const [testOrigin, setTestOrigin] = useState('');
  const [testContext, setTestContext] = useState('Demonstration Review · Admin Curated');
  const [testQuote, setTestQuote] = useState('');
  const [testPublished, setTestPublished] = useState(true);

  // --- Config / Password / Telegram State ---
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [tgStatus, setTgStatus] = useState<TelegramStatusResponse | null>(null);
  const [settingUpWebhook, setSettingUpWebhook] = useState(false);

  const showNotice = useCallback((type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
  }, []);

  const checkAdminAuthStatus = useCallback(async (token?: string | null) => {
    setCheckingAuth(true);
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/admin/auth/status', { headers });
      if (!res.ok) throw new Error('Failed to check admin auth status');
      const data = (await res.json()) as AdminAuthStatusResponse;
      setAdminStatus(data);
      if (data.authenticated && token) {
        setAdminToken(token);
        setAdminUsername(data.username);
      }
    } catch {
      setAdminStatus({
        initialized: true,
        authenticated: false,
        username: null,
        source: 'unconfigured',
      });
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    void checkAdminAuthStatus(null);
  }, [checkAdminAuthStatus]);

  useEffect(() => {
    setConfigDraft(platformConfig);
  }, [platformConfig]);

  const fetchTelegramStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/telegram/status');
      if (res.ok) {
        const data = (await res.json()) as TelegramStatusResponse;
        setTgStatus(data);
      }
    } catch {
      // Non-blocking
    }
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!adminToken) return;
    await fetchTelegramStatus();

    if (!isAdmin) return;
    setLoading(true);
    try {
      const [bks, usrs, prts, inqs, tests, hots, rests, dests, exps] = await Promise.all([
        adminFetchAllBookings(),
        adminFetchAllUsers(),
        adminFetchPartnerInquiries(),
        adminFetchCustomerInquiries(),
        adminFetchAllTestimonials(),
        adminFetchAllHotels(),
        adminFetchAllRestaurants(),
        adminFetchAllDestinations(),
        adminFetchAllExperiences(),
      ]);
      setBookings(bks);
      setUsersList(usrs);
      setPartnerInquiries(prts);
      setCustomerInquiries(inqs);
      setTestimonialsList(tests);
      setAdminHotels(hots);
      setAdminRestaurants(rests);
      setAdminDestinations(dests);
      setAdminExperiences(exps);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.adminPage.loadErrorText);
    } finally {
      setLoading(false);
    }
  }, [adminToken, fetchTelegramStatus, isAdmin, showNotice, t.adminPage.loadErrorText]);

  useEffect(() => {
    if (adminToken) {
      void loadAdminData();
    }
  }, [adminToken, loadAdminData]);

  // Helper to verify Firestore admin linkage before writes
  const requireFirestoreAdmin = useCallback((): boolean => {
    if (!isAdmin) {
      showNotice('error', t.adminPage.googleLink.bannerBody);
      return false;
    }
    return true;
  }, [isAdmin, showNotice, t.adminPage.googleLink.bannerBody]);

  // --- Auth Gate Handlers ---
  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (loginPasswordInput !== confirmPasswordInput) {
      setLoginError(t.adminPage.loginGate.passwordMismatchError);
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsernameInput.trim(),
          password: loginPasswordInput,
        }),
      });
      const json = (await res.json()) as { token?: string; username?: string; error?: string };
      if (!res.ok || !json.token) {
        setLoginError(json.error || t.errors.saveFailed);
        return;
      }
      setAdminToken(json.token);
      setAdminUsername(json.username || loginUsernameInput.trim());
      setAdminStatus((prev) => ({
        initialized: true,
        authenticated: true,
        username: json.username || loginUsernameInput.trim(),
        source: prev?.source === 'env' ? 'env' : 'setup_file',
      }));
      setLoginPasswordInput('');
      setConfirmPasswordInput('');
    } catch {
      setLoginError(t.errors.saveFailed);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsernameInput.trim(),
          password: loginPasswordInput,
        }),
      });
      const json = (await res.json()) as { token?: string; username?: string; error?: string };
      if (!res.ok || !json.token) {
        setLoginError(json.error || t.errors.saveFailed);
        return;
      }
      setAdminToken(json.token);
      setAdminUsername(json.username || loginUsernameInput.trim());
      setAdminStatus((prev) => ({
        initialized: true,
        authenticated: true,
        username: json.username || loginUsernameInput.trim(),
        source: prev?.source || 'setup_file',
      }));
      setLoginPasswordInput('');
    } catch {
      setLoginError(t.errors.saveFailed);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLockConsole = () => {
    setAdminToken(null);
    setAdminUsername(null);
    setLoginPasswordInput('');
    setConfirmPasswordInput('');
    setNotice(null);
  };

  // --- Form Reset Helpers ---
  const resetHotelForm = () => {
    setEditingHotel(null);
    setHotelName('');
    setHotelCity('');
    setHotelCountry('');
    setHotelRegion('Europe');
    setHotelCategory('Boutique Sanctuary');
    setHotelRating(4.8);
    setHotelPrice(550);
    setHotelShortDesc('Curated international property managed in the VELLIONA catalog.');
    setHotelDesc(
      'Curated hospitality property connected to the VELLIONA booking request and travel concierge platform.'
    );
    setHotelImageUrl(IMG_HOTEL_ALPINE);
    setHotelAmenitiesCsv('Concierge Desk, Private Transfer');
    setHotelPublished(true);
  };

  const resetRestForm = () => {
    setEditingRest(null);
    setRestName('');
    setRestCity('');
    setRestCountry('');
    setRestCuisine('Contemporary');
    setRestPriceCat('$$$');
    setRestAvgPrice(140);
    setRestRating(4.8);
    setRestAtmosphere('Refined architectural dining room');
    setRestShortDesc('Curated dining venue managed via the VELLIONA catalog.');
    setRestDesc(
      'International dining destination connected to the VELLIONA table reservation request platform.'
    );
    setRestImageUrl(IMG_RESTAURANT_PARIS);
    setRestSeatingCsv('Main Dining Salon, Private Table');
    setRestPublished(true);
  };

  const resetDestForm = () => {
    setEditingDest(null);
    setDestName('');
    setDestCountry('');
    setDestRegion('Mediterranean Europe');
    setDestCategory('Cultural');
    setDestTagline('Curated destination guide created for international travelers.');
    setDestSummary(
      'Regional destination overview prepared for international travelers exploring stays and dining.'
    );
    setDestEditorial(
      'Editorial travel brief detailing seasonal highlights, cultural access, and hospitality coordination across the region.'
    );
    setDestBestSeason('Spring & Autumn');
    setDestImageUrl(IMG_DEST_AMALFI);
    setDestHighlightsCsv('Curated stays, Regional dining, Private transfers');
    setDestPublished(true);
  };

  const resetExpForm = () => {
    setEditingExp(null);
    setExpTitle('');
    setExpCategory('Concierge Service');
    setExpEstimateUsd(250);
    setExpSummary('Tailored international travel assistance and ground coordination.');
    setExpDesc(
      'Bespoke concierge coordination tailored around itinerary timing, local hosts, and private transfers.'
    );
    setExpImageUrl(IMG_EXP_ARRIVAL);
    setExpHighlightsCsv('Dedicated coordinator, Multilingual support, Flexible scheduling');
    setExpPublished(true);
  };

  const resetTestForm = () => {
    setEditingTest(null);
    setTestAuthor('');
    setTestOrigin('');
    setTestContext('Demonstration Review · Admin Curated');
    setTestQuote('');
    setTestPublished(true);
  };

  // --- CRUD Handlers ---
  const handleSeedCatalog = async () => {
    if (!requireFirestoreAdmin()) return;
    setLoading(true);
    try {
      await adminSeedCatalogToFirestore();
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.syncSuccess);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireFirestoreAdmin()) return;
    if (
      hotelName.trim().length < 2 ||
      hotelCity.trim().length < 2 ||
      hotelCountry.trim().length < 2 ||
      hotelRegion.trim().length < 2 ||
      hotelShortDesc.trim().length < 10 ||
      hotelDesc.trim().length < 20 ||
      !hotelImageUrl.trim()
    ) {
      showNotice('error', t.adminPage.validationError);
      return;
    }

    setLoading(true);
    try {
      const slug = editingHotel ? editingHotel.slug : slugifySafe(hotelName);
      const id = editingHotel ? editingHotel.id : `hotel-${slug}-${Date.now().toString(36)}`;
      await adminSaveHotel({
        id,
        slug,
        name: hotelName.trim(),
        city: hotelCity.trim(),
        country: hotelCountry.trim(),
        region: hotelRegion.trim(),
        category: hotelCategory,
        rating: Math.max(1, Math.min(5, Number(hotelRating) || 4.8)),
        basePriceUsd: Math.max(1, Number(hotelPrice) || 400),
        shortDescription: hotelShortDesc.trim(),
        description: hotelDesc.trim(),
        imageUrl: hotelImageUrl.trim(),
        amenities: parseCsvList(hotelAmenitiesCsv, ['Concierge Desk']),
        roomTypes:
          editingHotel?.roomTypes?.length
            ? editingHotel.roomTypes
            : [
                {
                  name: 'Signature Suite',
                  sizeSqm: 55,
                  maxGuests: 2,
                  nightlyRateUsd: Math.max(1, Number(hotelPrice) || 400),
                  bedding: 'King Bed',
                },
              ],
        isSampleListing: editingHotel ? editingHotel.isSampleListing : false,
        published: hotelPublished,
      });
      resetHotelForm();
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.hotelSaved);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireFirestoreAdmin()) return;
    if (
      restName.trim().length < 2 ||
      restCity.trim().length < 2 ||
      restCountry.trim().length < 2 ||
      restCuisine.trim().length < 2 ||
      restAtmosphere.trim().length < 4 ||
      restShortDesc.trim().length < 10 ||
      restDesc.trim().length < 20 ||
      !restImageUrl.trim()
    ) {
      showNotice('error', t.adminPage.validationError);
      return;
    }

    setLoading(true);
    try {
      const slug = editingRest ? editingRest.slug : slugifySafe(restName);
      const id = editingRest ? editingRest.id : `rest-${slug}-${Date.now().toString(36)}`;
      await adminSaveRestaurant({
        id,
        slug,
        name: restName.trim(),
        city: restCity.trim(),
        country: restCountry.trim(),
        cuisine: restCuisine.trim(),
        priceCategory: restPriceCat,
        averagePriceUsd: Math.max(1, Number(restAvgPrice) || 100),
        rating: Math.max(1, Math.min(5, Number(restRating) || 4.8)),
        atmosphere: restAtmosphere.trim(),
        shortDescription: restShortDesc.trim(),
        description: restDesc.trim(),
        imageUrl: restImageUrl.trim(),
        seatingOptions: parseCsvList(restSeatingCsv, ['Main Dining Salon']),
        isSampleListing: editingRest ? editingRest.isSampleListing : false,
        published: restPublished,
      });
      resetRestForm();
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.restSaved);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireFirestoreAdmin()) return;
    if (
      destName.trim().length < 2 ||
      destCountry.trim().length < 2 ||
      destRegion.trim().length < 2 ||
      destTagline.trim().length < 6 ||
      destSummary.trim().length < 15 ||
      destEditorial.trim().length < 30 ||
      !destImageUrl.trim()
    ) {
      showNotice('error', t.adminPage.validationError);
      return;
    }

    setLoading(true);
    try {
      const slug = editingDest ? editingDest.slug : slugifySafe(destName);
      const id = editingDest ? editingDest.id : `dest-${slug}-${Date.now().toString(36)}`;
      await adminSaveDestination({
        id,
        slug,
        name: destName.trim(),
        country: destCountry.trim(),
        region: destRegion.trim(),
        category: destCategory,
        tagline: destTagline.trim(),
        summary: destSummary.trim(),
        editorialBody: destEditorial.trim(),
        bestSeason: destBestSeason.trim() || 'Year-round',
        imageUrl: destImageUrl.trim(),
        highlights: parseCsvList(destHighlightsCsv, ['Curated stays']),
        published: destPublished,
      });
      resetDestForm();
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.destSaved);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireFirestoreAdmin()) return;
    if (
      expTitle.trim().length < 2 ||
      expCategory.trim().length < 2 ||
      expSummary.trim().length < 10 ||
      expDesc.trim().length < 20 ||
      !expImageUrl.trim()
    ) {
      showNotice('error', t.adminPage.validationError);
      return;
    }

    setLoading(true);
    try {
      const slug = editingExp ? editingExp.slug : slugifySafe(expTitle);
      const id = editingExp ? editingExp.id : `exp-${slug}-${Date.now().toString(36)}`;
      await adminSaveExperience({
        id,
        slug,
        title: expTitle.trim(),
        category: expCategory.trim(),
        summary: expSummary.trim(),
        description: expDesc.trim(),
        imageUrl: expImageUrl.trim(),
        startingEstimateUsd: Math.max(1, Number(expEstimateUsd) || 150),
        highlights: parseCsvList(expHighlightsCsv, ['Dedicated concierge support']),
        published: expPublished,
      });
      resetExpForm();
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.expSaved);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireFirestoreAdmin()) return;
    if (
      testAuthor.trim().length < 2 ||
      testOrigin.trim().length < 2 ||
      testContext.trim().length < 2 ||
      testQuote.trim().length < 15
    ) {
      showNotice('error', t.adminPage.validationError);
      return;
    }

    setLoading(true);
    try {
      await adminSaveTestimonial({
        id: editingTest ? editingTest.id : `test-${Date.now().toString(36)}`,
        authorName: testAuthor.trim(),
        authorOrigin: testOrigin.trim(),
        travelContext: testContext.trim(),
        quote: testQuote.trim(),
        isDemonstration: editingTest ? editingTest.isDemonstration : true,
        published: testPublished,
      });
      resetTestForm();
      await Promise.all([loadAdminData(), refreshCatalog()]);
      showNotice('success', t.adminPage.quoteSaved);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWithKey = async (key: string, fn: () => Promise<void>) => {
    if (!requireFirestoreAdmin()) return;
    setLoading(true);
    try {
      await fn();
      setConfirmDeleteKey(null);
      await Promise.all([refreshCatalog(), loadAdminData()]);
      showNotice('success', t.adminPage.itemDeleted);
    } catch (err) {
      showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setPwSaving(true);
    try {
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          currentPassword: currentPw,
          newPassword: newPw,
        }),
      });
      const json = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        showNotice('error', json.error || t.errors.saveFailed);
        return;
      }
      setAdminToken(json.token);
      setCurrentPw('');
      setNewPw('');
      showNotice('success', t.adminPage.forms.passwordUpdatedNotice);
    } catch {
      showNotice('error', t.errors.saveFailed);
    } finally {
      setPwSaving(false);
    }
  };

  const handleSetupWebhook = async () => {
    if (!adminToken) return;
    setSettingUpWebhook(true);
    try {
      const res = await fetch('/api/telegram/setup-webhook', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; webhookUrl?: string };
      if (!res.ok || !json.ok) {
        showNotice('error', json.error || t.errors.saveFailed);
        return;
      }
      showNotice(
        'success',
        `${t.adminPage.forms.webhookRegisteredNotice} (${json.webhookUrl || ''})`
      );
      await fetchTelegramStatus();
    } catch {
      showNotice('error', t.errors.saveFailed);
    } finally {
      setSettingUpWebhook(false);
    }
  };

  // Lists shown inside Admin (full Firestore docs when Firestore Admin connected, else public preview)
  const displayedHotels = isAdmin ? adminHotels : publicHotels;
  const displayedRestaurants = isAdmin ? adminRestaurants : publicRestaurants;
  const displayedDestinations = isAdmin ? adminDestinations : publicDestinations;
  const displayedExperiences = isAdmin ? adminExperiences : publicExperiences;

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = bookingStatusFilter === 'all' || b.status === bookingStatusFilter;
      const matchesQuery =
        !q ||
        b.orderRef.toLowerCase().includes(q) ||
        b.guestName.toLowerCase().includes(q) ||
        b.userEmail.toLowerCase().includes(q) ||
        b.itemTitle.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, bookingSearch, bookingStatusFilter]);

  // --- GATE 1: Loading Security Status ---
  if (checkingAuth) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#F5F5F2] text-sm text-[#25466B]">
        {t.adminPage.loginGate.authLoadingText}
      </div>
    );
  }

  // --- GATE 2: Mandatory Admin Login + Password Form ---
  if (!adminToken) {
    const isSetupMode = adminStatus ? !adminStatus.initialized : false;
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-[#F5F5F2] px-4 py-14">
        <div className="max-w-md w-full bg-white border border-[#B8C2D0]/70 p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#25466B] mb-2">
            <Lock className="w-4 h-4" />
            <span>{t.adminPage.kicker}</span>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#101D35] mb-2">
            {isSetupMode ? t.adminPage.loginGate.setupTitle : t.adminPage.loginGate.loginTitle}
          </h1>
          <p className="text-sm text-[#172943]/80 leading-relaxed mb-6">
            {isSetupMode ? t.adminPage.loginGate.setupSubtitle : t.adminPage.loginGate.loginSubtitle}
          </p>

          <form
            onSubmit={isSetupMode ? handleSetupSubmit : handleLoginSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.adminPage.loginGate.usernameLabel}
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                minLength={3}
                maxLength={64}
                value={loginUsernameInput}
                onChange={(e) => setLoginUsernameInput(e.target.value)}
                placeholder={t.adminPage.loginGate.usernamePlaceholder}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm text-[#101D35]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.adminPage.loginGate.passwordLabel}
              </label>
              <input
                type="password"
                required
                autoComplete={isSetupMode ? 'new-password' : 'current-password'}
                minLength={8}
                maxLength={128}
                value={loginPasswordInput}
                onChange={(e) => setLoginPasswordInput(e.target.value)}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm text-[#101D35]"
              />
            </div>

            {isSetupMode && (
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                  {t.adminPage.loginGate.confirmPasswordLabel}
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={128}
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm text-[#101D35]"
                />
              </div>
            )}

            {loginError && (
              <div className="bg-red-50 border border-red-200 px-3 py-2.5 text-xs text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full min-h-[46px] bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors disabled:opacity-60"
            >
              {authSubmitting
                ? t.adminPage.verifyingText
                : isSetupMode
                  ? t.adminPage.loginGate.setupSubmitBtn
                  : t.adminPage.loginGate.loginSubmitBtn}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: t.adminPage.tabs.overview },
    { id: 'bookings', label: t.adminPage.tabs.bookings },
    { id: 'hotels', label: t.adminPage.tabs.hotels },
    { id: 'restaurants', label: t.adminPage.tabs.restaurants },
    { id: 'destinations', label: t.adminPage.tabs.destinations },
    { id: 'experiences', label: t.adminPage.tabs.experiences },
    { id: 'partners', label: t.adminPage.tabs.partners },
    { id: 'inquiries', label: t.adminPage.tabs.inquiries },
    { id: 'testimonials', label: t.adminPage.tabs.testimonials },
    { id: 'users', label: t.adminPage.tabs.users },
    { id: 'config', label: t.adminPage.tabs.config },
  ];

  const hotelCategories: HotelCategory[] = [
    'Boutique Sanctuary',
    'Luxury Palace',
    'Urban Flagship',
    'Coastal Resort',
  ];

  const destinationCategories: DestinationCategory[] = [
    'Popular',
    'Cultural',
    'Beach',
    'Luxury Escapes',
    'Nature & Adventure',
  ];

  const renderDeleteButton = (key: string, label: string, onConfirm: () => Promise<void>) => {
    if (confirmDeleteKey === key) {
      return (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() => void handleDeleteWithKey(key, onConfirm)}
            className="px-2.5 py-1.5 bg-red-700 text-white text-xs font-medium hover:bg-red-800"
          >
            {t.adminPage.actions.confirmDeleteBtn}
          </button>
          <button
            type="button"
            onClick={() => setConfirmDeleteKey(null)}
            className="px-2.5 py-1.5 border border-[#B8C2D0] text-xs text-[#101D35]"
          >
            {t.adminPage.actions.cancelBtn}
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setConfirmDeleteKey(key)}
        className="p-2 text-red-700 hover:bg-red-50 transition-colors"
        aria-label={`${t.adminPage.actions.deleteBtn}: ${label}`}
        title={t.adminPage.actions.deleteBtn}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    );
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      {/* Header Bar */}
      <section className="bg-[#101D35] text-[#F5F5F2] py-10 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#B8C2D0] mb-1">
              {t.adminPage.kicker} · {t.adminPage.loginGate.sessionLabel}:{' '}
              <span className="text-white font-medium">{adminUsername}</span>
            </p>
            <h1 className="font-serif text-3xl font-semibold text-white">{t.adminPage.title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#172943] border border-[#B8C2D0]/30 text-xs text-[#E8EBF0]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.adminPage.googleLink.connectedBadge}</span>
              </span>
            )}
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleSeedCatalog()}
              className="px-4 py-2 bg-[#25466B] text-white text-xs font-medium hover:bg-[#2f5682] disabled:opacity-60"
            >
              {t.adminPage.syncCatalogBtn}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void Promise.all([refreshCatalog(), loadAdminData()])}
              className="px-4 py-2 border border-[#B8C2D0]/40 text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#172943]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.adminPage.refreshBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleLockConsole}
              className="px-4 py-2 border border-[#B8C2D0]/40 text-[#B8C2D0] hover:text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.adminPage.loginGate.logoutAdminBtn}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        {/* Firestore Admin Google Authorization Banner */}
        {authReady && !isAdmin && (
          <div className="mb-6 bg-white border-l-4 border-[#25466B] border border-[#B8C2D0]/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#25466B] mt-0.5 shrink-0" />
              <div>
                <h2 className="text-sm font-semibold text-[#101D35]">
                  {t.adminPage.googleLink.bannerTitle}
                </h2>
                <p className="text-xs text-[#172943]/80 mt-1 max-w-3xl">
                  {user ? t.adminPage.googleLink.wrongAccountBody : t.adminPage.googleLink.bannerBody}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {user && (
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="px-3 py-2 border border-[#B8C2D0] text-xs font-medium text-[#101D35]"
                >
                  {t.adminPage.googleLink.signOutGoogleBtn}
                </button>
              )}
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B]"
              >
                {t.adminPage.googleLink.connectBtn}
              </button>
            </div>
          </div>
        )}

        {/* Horizontal Tab Navigation */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-[#B8C2D0]/50 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setConfirmDeleteKey(null);
              }}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#101D35] text-white'
                  : 'bg-white border border-[#B8C2D0]/60 text-[#101D35] hover:border-[#25466B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {notice && (
          <div
            className={`mb-6 bg-white border px-4 py-3 text-xs flex items-center justify-between ${
              notice.type === 'error'
                ? 'border-red-300 bg-red-50 text-red-800'
                : 'border-[#25466B] text-[#101D35]'
            }`}
          >
            <span>{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="underline ml-4">
              {t.adminPage.dismissBtn}
            </button>
          </div>
        )}

        {loading && <p className="text-xs text-[#25466B] mb-4">{t.adminPage.syncingText}</p>}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: t.adminPage.metrics.users, val: usersList.length },
                { label: t.adminPage.metrics.bookings, val: bookings.length },
                {
                  label: t.adminPage.metrics.pending,
                  val: bookings.filter((b) => b.status === 'pending').length,
                },
                { label: t.adminPage.metrics.partners, val: partnerInquiries.length },
                { label: t.adminPage.metrics.tickets, val: customerInquiries.length },
                { label: t.adminPage.metrics.hotels, val: displayedHotels.length },
                { label: t.adminPage.metrics.restaurants, val: displayedRestaurants.length },
                { label: t.adminPage.metrics.destinations, val: displayedDestinations.length },
                { label: t.adminPage.metrics.experiences, val: displayedExperiences.length },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-[#B8C2D0]/50 p-6">
                  <p className="text-xs text-[#25466B] mb-2">{stat.label}</p>
                  <p className="font-serif text-4xl font-semibold text-[#101D35] tabular-nums">
                    {stat.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#B8C2D0]/60 p-6">
              <h2 className="font-serif text-xl font-semibold text-[#101D35] mb-4">
                Firestore Collection Sync Status
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                {(
                  [
                    ['hotels', t.adminPage.tabs.hotels],
                    ['restaurants', t.adminPage.tabs.restaurants],
                    ['destinations', t.adminPage.tabs.destinations],
                    ['experiences', t.adminPage.tabs.experiences],
                    ['testimonials', t.adminPage.tabs.testimonials],
                    ['platformConfig', t.adminPage.tabs.config],
                  ] as const
                ).map(([key, label]) => {
                  const src = catalogSources[key];
                  return (
                    <div key={key} className="border border-[#B8C2D0]/50 p-3">
                      <p className="text-[#25466B] mb-1">{label}</p>
                      <span
                        className={`inline-block px-2 py-0.5 font-medium ${
                          src === 'firestore'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {src === 'firestore'
                          ? t.adminPage.sourceBadge.firestore
                          : t.adminPage.sourceBadge.sample}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#B8C2D0]/60 p-4 flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                placeholder={t.adminPage.forms.searchBookingsPlaceholder}
                className="flex-1 min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
              />
              <select
                value={bookingStatusFilter}
                onChange={(e) =>
                  setBookingStatusFilter(e.target.value as 'all' | BookingStatus)
                }
                className="min-h-[40px] px-3 border border-[#B8C2D0] text-sm bg-white"
              >
                <option value="all">{t.adminPage.forms.filterAllStatuses}</option>
                <option value="pending">{t.statuses.pending}</option>
                <option value="confirmed">{t.statuses.confirmed}</option>
                <option value="cancelled">{t.statuses.cancelled}</option>
                <option value="completed">{t.statuses.completed}</option>
              </select>
            </div>

            <div className="bg-white border border-[#B8C2D0]/60 overflow-x-auto">
              {filteredBookings.length === 0 ? (
                <p className="p-8 text-sm text-[#172943]/80">{t.adminPage.forms.noBookings}</p>
              ) : (
                <table className="w-full text-start text-sm">
                  <thead className="bg-[#172943] text-white text-xs">
                    <tr>
                      <th className="p-4 text-start">{t.adminPage.tables.orderRef}</th>
                      <th className="p-4 text-start">{t.adminPage.tables.guest}</th>
                      <th className="p-4 text-start">{t.adminPage.tables.item}</th>
                      <th className="p-4 text-start">{t.adminPage.tables.amountUsd}</th>
                      <th className="p-4 text-start">{t.adminPage.tables.bookingStatus}</th>
                      <th className="p-4 text-end">{t.adminPage.actions.deleteBtn}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#B8C2D0]/40">
                    {filteredBookings.map((bk) => (
                      <tr key={bk.id} className="align-top">
                        <td className="p-4 font-mono text-xs whitespace-nowrap">
                          {bk.orderRef}
                          <div className="text-[11px] text-[#25466B] font-sans mt-1">
                            {t.accountPage.bookingTypeLabels[bk.bookingType]}
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-[#101D35]">{bk.guestName}</p>
                          <p className="text-xs text-[#25466B]">{bk.userEmail}</p>
                        </td>
                        <td className="p-4 space-y-1">
                          <p className="font-medium text-[#101D35]">{bk.itemTitle}</p>
                          <p className="text-xs text-[#25466B]">
                            {t.adminPage.forms.bookingDetailsDates}: {bk.checkInDate}
                            {bk.checkOutDate ? ` → ${bk.checkOutDate}` : ''}
                            {bk.reservationTime ? ` · ${bk.reservationTime}` : ''}
                          </p>
                          <p className="text-xs text-[#172943]/80">
                            {t.adminPage.forms.bookingDetailsGuests}: {bk.guestsCount}
                            {bk.roomsCount
                              ? ` · ${t.adminPage.forms.bookingDetailsRooms}: ${bk.roomsCount}`
                              : ''}
                            {bk.selectedOption
                              ? ` · ${t.adminPage.forms.bookingDetailsOption}: ${bk.selectedOption}`
                              : ''}
                          </p>
                          {bk.specialRequests && (
                            <p className="text-xs text-[#172943]/75 italic">
                              {t.adminPage.forms.bookingDetailsRequests}: {bk.specialRequests}
                            </p>
                          )}
                        </td>
                        <td className="p-4 tabular-nums font-medium whitespace-nowrap">
                          ${bk.settlementEstimatedAmount.toLocaleString('en-US')}
                        </td>
                        <td className="p-4">
                          <select
                            value={bk.status}
                            onChange={(e) => {
                              if (!requireFirestoreAdmin()) return;
                              const nextStatus = e.target.value as BookingStatus;
                              void adminUpdateBookingStatus(
                                bk.id,
                                nextStatus,
                                nextStatus === 'cancelled' ? 'cancelled' : 'unconfigured_demo'
                              )
                                .then(() => loadAdminData())
                                .catch((err) =>
                                  showNotice(
                                    'error',
                                    err instanceof Error ? err.message : t.errors.saveFailed
                                  )
                                );
                            }}
                            className="border border-[#B8C2D0] px-2 py-1.5 text-xs bg-white"
                          >
                            <option value="pending">{t.statuses.pending}</option>
                            <option value="confirmed">{t.statuses.confirmed}</option>
                            <option value="cancelled">{t.statuses.cancelled}</option>
                            <option value="completed">{t.statuses.completed}</option>
                          </select>
                        </td>
                        <td className="p-4 text-end">
                          {renderDeleteButton(`bk-${bk.id}`, bk.orderRef, () =>
                            adminDeleteBooking(bk.id)
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* HOTELS TAB */}
        {activeTab === 'hotels' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveHotel}
              className="bg-white border border-[#B8C2D0]/60 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                  {editingHotel ? t.adminPage.editModeHeading : t.adminPage.forms.addHotel}
                </h2>
                {editingHotel && (
                  <button
                    type="button"
                    onClick={resetHotelForm}
                    className="text-xs text-[#25466B] underline"
                  >
                    {t.adminPage.actions.cancelEditBtn}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.hotelName}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={140}
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.city}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={hotelCity}
                    onChange={(e) => setHotelCity(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.country}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={hotelCountry}
                    onChange={(e) => setHotelCountry(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.region}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={hotelRegion}
                    onChange={(e) => setHotelRegion(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.category}
                  </label>
                  <select
                    value={hotelCategory}
                    onChange={(e) => setHotelCategory(e.target.value as HotelCategory)}
                    className="w-full min-h-[40px] px-2 border border-[#B8C2D0] text-sm bg-white"
                  >
                    {hotelCategories.map((hc) => (
                      <option key={hc} value={hc}>
                        {HOTEL_CATEGORY_LABELS[hc][language]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.categoryUsd}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100000}
                    value={hotelPrice}
                    onChange={(e) => setHotelPrice(Number(e.target.value) || 400)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.ratingLabel}
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    min={1}
                    max={5}
                    value={hotelRating}
                    onChange={(e) => setHotelRating(Number(e.target.value) || 4.8)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.imageUrlLabel}
                  </label>
                  <input
                    required
                    maxLength={400}
                    value={hotelImageUrl}
                    onChange={(e) => setHotelImageUrl(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.shortDescLabel}
                  </label>
                  <input
                    required
                    minLength={10}
                    maxLength={320}
                    value={hotelShortDesc}
                    onChange={(e) => setHotelShortDesc(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.amenitiesCsvLabel}
                  </label>
                  <input
                    value={hotelAmenitiesCsv}
                    onChange={(e) => setHotelAmenitiesCsv(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#25466B] mb-1">
                  {t.adminPage.forms.fullDescLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={20}
                  maxLength={2400}
                  value={hotelDesc}
                  onChange={(e) => setHotelDesc(e.target.value)}
                  className="w-full p-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#101D35]">
                  <input
                    type="checkbox"
                    checked={hotelPublished}
                    onChange={(e) => setHotelPublished(e.target.checked)}
                  />
                  <span>{t.adminPage.forms.publishedLabel}</span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[40px] px-6 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                >
                  {editingHotel ? t.adminPage.forms.updateHotelBtn : t.adminPage.forms.addHotel}
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
              {displayedHotels.map((h) => (
                <div
                  key={h.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#101D35]">{h.name}</p>
                      <span
                        className={`text-[11px] px-2 py-0.5 ${
                          h.published
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-300'
                        }`}
                      >
                        {h.published ? t.adminPage.forms.yesLabel : t.adminPage.forms.noLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#25466B] tabular-nums mt-0.5">
                      {h.city}, {h.country} · {HOTEL_CATEGORY_LABELS[h.category][language]} · $
                      {h.basePriceUsd}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHotel(h);
                        setHotelName(h.name);
                        setHotelCity(h.city);
                        setHotelCountry(h.country);
                        setHotelRegion(h.region);
                        setHotelCategory(h.category);
                        setHotelRating(h.rating);
                        setHotelPrice(h.basePriceUsd);
                        setHotelShortDesc(h.shortDescription);
                        setHotelDesc(h.description);
                        setHotelImageUrl(h.imageUrl);
                        setHotelAmenitiesCsv((h.amenities || []).join(', '));
                        setHotelPublished(h.published);
                      }}
                      className="px-3 py-1.5 border border-[#B8C2D0] text-xs font-medium text-[#101D35] inline-flex items-center gap-1 hover:border-[#25466B]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.adminPage.actions.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!requireFirestoreAdmin()) return;
                        void adminSaveHotel({ ...h, published: !h.published })
                          .then(() => Promise.all([refreshCatalog(), loadAdminData()]))
                          .then(() => showNotice('success', t.adminPage.hotelSaved))
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="px-3 py-1.5 border border-[#101D35] text-xs font-medium whitespace-nowrap"
                    >
                      {h.published ? t.adminPage.forms.unpublishBtn : t.adminPage.forms.publishBtn}
                    </button>
                    {renderDeleteButton(`hotel-${h.id}`, h.name, () => adminDeleteHotel(h.id))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESTAURANTS TAB */}
        {activeTab === 'restaurants' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveRestaurant}
              className="bg-white border border-[#B8C2D0]/60 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                  {editingRest ? t.adminPage.editModeHeading : t.adminPage.forms.addRest}
                </h2>
                {editingRest && (
                  <button
                    type="button"
                    onClick={resetRestForm}
                    className="text-xs text-[#25466B] underline"
                  >
                    {t.adminPage.actions.cancelEditBtn}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.restName}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={140}
                    value={restName}
                    onChange={(e) => setRestName(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.city}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={restCity}
                    onChange={(e) => setRestCity(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.country}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={restCountry}
                    onChange={(e) => setRestCountry(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.cuisine}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={restCuisine}
                    onChange={(e) => setRestCuisine(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.priceCategoryLabel}
                  </label>
                  <select
                    value={restPriceCat}
                    onChange={(e) => setRestPriceCat(e.target.value as '$$' | '$$$' | '$$$$')}
                    className="w-full min-h-[40px] px-2 border border-[#B8C2D0] text-sm bg-white"
                  >
                    <option value="$$">$$</option>
                    <option value="$$$">$$$</option>
                    <option value="$$$$">$$$$</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.averagePriceUsdLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={restAvgPrice}
                    onChange={(e) => setRestAvgPrice(Number(e.target.value) || 100)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.ratingLabel}
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    min={1}
                    max={5}
                    value={restRating}
                    onChange={(e) => setRestRating(Number(e.target.value) || 4.8)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.imageUrlLabel}
                  </label>
                  <input
                    required
                    maxLength={400}
                    value={restImageUrl}
                    onChange={(e) => setRestImageUrl(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.atmosphereLabel}
                  </label>
                  <input
                    required
                    minLength={4}
                    maxLength={160}
                    value={restAtmosphere}
                    onChange={(e) => setRestAtmosphere(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.shortDescLabel}
                  </label>
                  <input
                    required
                    minLength={10}
                    maxLength={320}
                    value={restShortDesc}
                    onChange={(e) => setRestShortDesc(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.seatingCsvLabel}
                  </label>
                  <input
                    value={restSeatingCsv}
                    onChange={(e) => setRestSeatingCsv(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#25466B] mb-1">
                  {t.adminPage.forms.fullDescLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={20}
                  maxLength={2400}
                  value={restDesc}
                  onChange={(e) => setRestDesc(e.target.value)}
                  className="w-full p-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#101D35]">
                  <input
                    type="checkbox"
                    checked={restPublished}
                    onChange={(e) => setRestPublished(e.target.checked)}
                  />
                  <span>{t.adminPage.forms.publishedLabel}</span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[40px] px-6 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                >
                  {editingRest ? t.adminPage.forms.updateRestBtn : t.adminPage.forms.addRest}
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
              {displayedRestaurants.map((r) => (
                <div
                  key={r.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#101D35]">{r.name}</p>
                      <span
                        className={`text-[11px] px-2 py-0.5 ${
                          r.published
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-300'
                        }`}
                      >
                        {r.published ? t.adminPage.forms.yesLabel : t.adminPage.forms.noLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#25466B] mt-0.5">
                      {r.city}, {r.country} · {r.cuisine} · {r.priceCategory} · ${r.averagePriceUsd}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingRest(r);
                        setRestName(r.name);
                        setRestCity(r.city);
                        setRestCountry(r.country);
                        setRestCuisine(r.cuisine);
                        setRestPriceCat(r.priceCategory);
                        setRestAvgPrice(r.averagePriceUsd);
                        setRestRating(r.rating);
                        setRestAtmosphere(r.atmosphere);
                        setRestShortDesc(r.shortDescription);
                        setRestDesc(r.description);
                        setRestImageUrl(r.imageUrl);
                        setRestSeatingCsv((r.seatingOptions || []).join(', '));
                        setRestPublished(r.published);
                      }}
                      className="px-3 py-1.5 border border-[#B8C2D0] text-xs font-medium text-[#101D35] inline-flex items-center gap-1 hover:border-[#25466B]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.adminPage.actions.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!requireFirestoreAdmin()) return;
                        void adminSaveRestaurant({ ...r, published: !r.published })
                          .then(() => Promise.all([refreshCatalog(), loadAdminData()]))
                          .then(() => showNotice('success', t.adminPage.restSaved))
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="px-3 py-1.5 border border-[#101D35] text-xs font-medium whitespace-nowrap"
                    >
                      {r.published ? t.adminPage.forms.unpublishBtn : t.adminPage.forms.publishBtn}
                    </button>
                    {renderDeleteButton(`rest-${r.id}`, r.name, () =>
                      adminDeleteRestaurant(r.id)
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DESTINATIONS TAB */}
        {activeTab === 'destinations' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveDestination}
              className="bg-white border border-[#B8C2D0]/60 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                  {editingDest ? t.adminPage.editModeHeading : t.adminPage.forms.addDest}
                </h2>
                {editingDest && (
                  <button
                    type="button"
                    onClick={resetDestForm}
                    className="text-xs text-[#25466B] underline"
                  >
                    {t.adminPage.actions.cancelEditBtn}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.destName}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={120}
                    value={destName}
                    onChange={(e) => setDestName(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.country}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={destCountry}
                    onChange={(e) => setDestCountry(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.region}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={destRegion}
                    onChange={(e) => setDestRegion(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.category}
                  </label>
                  <select
                    value={destCategory}
                    onChange={(e) => setDestCategory(e.target.value as DestinationCategory)}
                    className="w-full min-h-[40px] px-2 border border-[#B8C2D0] text-sm bg-white"
                  >
                    {destinationCategories.map((dc) => (
                      <option key={dc} value={dc}>
                        {DESTINATION_CATEGORY_LABELS[dc][language]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.taglineLabel}
                  </label>
                  <input
                    required
                    minLength={6}
                    maxLength={180}
                    value={destTagline}
                    onChange={(e) => setDestTagline(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.bestSeasonLabel}
                  </label>
                  <input
                    maxLength={80}
                    value={destBestSeason}
                    onChange={(e) => setDestBestSeason(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.imageUrlLabel}
                  </label>
                  <input
                    required
                    maxLength={400}
                    value={destImageUrl}
                    onChange={(e) => setDestImageUrl(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.summaryLabel}
                  </label>
                  <input
                    required
                    minLength={15}
                    maxLength={500}
                    value={destSummary}
                    onChange={(e) => setDestSummary(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.highlightsCsvLabel}
                  </label>
                  <input
                    value={destHighlightsCsv}
                    onChange={(e) => setDestHighlightsCsv(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#25466B] mb-1">
                  {t.adminPage.forms.editorialBodyLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={30}
                  maxLength={3500}
                  value={destEditorial}
                  onChange={(e) => setDestEditorial(e.target.value)}
                  className="w-full p-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#101D35]">
                  <input
                    type="checkbox"
                    checked={destPublished}
                    onChange={(e) => setDestPublished(e.target.checked)}
                  />
                  <span>{t.adminPage.forms.publishedLabel}</span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[40px] px-6 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                >
                  {editingDest ? t.adminPage.forms.updateDestBtn : t.adminPage.forms.addDest}
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
              {displayedDestinations.map((d) => (
                <div
                  key={d.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#101D35]">{d.name}</p>
                      <span
                        className={`text-[11px] px-2 py-0.5 ${
                          d.published
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-300'
                        }`}
                      >
                        {d.published ? t.adminPage.forms.yesLabel : t.adminPage.forms.noLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#25466B] mt-0.5">
                      {d.region} · {d.country} · {DESTINATION_CATEGORY_LABELS[d.category][language]}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingDest(d);
                        setDestName(d.name);
                        setDestCountry(d.country);
                        setDestRegion(d.region);
                        setDestCategory(d.category);
                        setDestTagline(d.tagline);
                        setDestSummary(d.summary);
                        setDestEditorial(d.editorialBody);
                        setDestBestSeason(d.bestSeason);
                        setDestImageUrl(d.imageUrl);
                        setDestHighlightsCsv((d.highlights || []).join(', '));
                        setDestPublished(d.published);
                      }}
                      className="px-3 py-1.5 border border-[#B8C2D0] text-xs font-medium text-[#101D35] inline-flex items-center gap-1 hover:border-[#25466B]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.adminPage.actions.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!requireFirestoreAdmin()) return;
                        void adminSaveDestination({ ...d, published: !d.published })
                          .then(() => Promise.all([refreshCatalog(), loadAdminData()]))
                          .then(() => showNotice('success', t.adminPage.destSaved))
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="px-3 py-1.5 border border-[#101D35] text-xs font-medium whitespace-nowrap"
                    >
                      {d.published ? t.adminPage.forms.unpublishBtn : t.adminPage.forms.publishBtn}
                    </button>
                    {renderDeleteButton(`dest-${d.id}`, d.name, () =>
                      adminDeleteDestination(d.id)
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCES TAB */}
        {activeTab === 'experiences' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveExperience}
              className="bg-white border border-[#B8C2D0]/60 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                  {editingExp ? t.adminPage.editModeHeading : t.adminPage.forms.addExpBtn}
                </h2>
                {editingExp && (
                  <button
                    type="button"
                    onClick={resetExpForm}
                    className="text-xs text-[#25466B] underline"
                  >
                    {t.adminPage.actions.cancelEditBtn}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.expTitleLabel}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={160}
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.expCategoryLabel}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.expEstimateLabel}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100000}
                    value={expEstimateUsd}
                    onChange={(e) => setExpEstimateUsd(Number(e.target.value) || 150)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.imageUrlLabel}
                  </label>
                  <input
                    required
                    maxLength={400}
                    value={expImageUrl}
                    onChange={(e) => setExpImageUrl(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.shortDescLabel}
                  </label>
                  <input
                    required
                    minLength={10}
                    maxLength={320}
                    value={expSummary}
                    onChange={(e) => setExpSummary(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.highlightsCsvLabel}
                  </label>
                  <input
                    value={expHighlightsCsv}
                    onChange={(e) => setExpHighlightsCsv(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#25466B] mb-1">
                  {t.adminPage.forms.fullDescLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={20}
                  maxLength={2400}
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  className="w-full p-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#101D35]">
                  <input
                    type="checkbox"
                    checked={expPublished}
                    onChange={(e) => setExpPublished(e.target.checked)}
                  />
                  <span>{t.adminPage.forms.publishedLabel}</span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[40px] px-6 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                >
                  {editingExp ? t.adminPage.forms.updateExpBtn : t.adminPage.forms.addExpBtn}
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
              {displayedExperiences.length === 0 ? (
                <p className="p-8 text-sm text-[#172943]/80">{t.adminPage.forms.noExperiences}</p>
              ) : (
                displayedExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[#101D35]">{exp.title}</p>
                        <span
                          className={`text-[11px] px-2 py-0.5 ${
                            exp.published !== false
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-gray-100 text-gray-700 border border-gray-300'
                          }`}
                        >
                          {exp.published !== false
                            ? t.adminPage.forms.yesLabel
                            : t.adminPage.forms.noLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#25466B] mt-0.5 tabular-nums">
                        {exp.category} · ${exp.startingEstimateUsd}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingExp(exp);
                          setExpTitle(exp.title);
                          setExpCategory(exp.category);
                          setExpEstimateUsd(exp.startingEstimateUsd);
                          setExpSummary(exp.summary);
                          setExpDesc(exp.description);
                          setExpImageUrl(exp.imageUrl);
                          setExpHighlightsCsv((exp.highlights || []).join(', '));
                          setExpPublished(exp.published !== false);
                        }}
                        className="px-3 py-1.5 border border-[#B8C2D0] text-xs font-medium text-[#101D35] inline-flex items-center gap-1 hover:border-[#25466B]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>{t.adminPage.actions.editBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!requireFirestoreAdmin()) return;
                          void adminSaveExperience({
                            ...exp,
                            published: exp.published === false,
                          })
                            .then(() => Promise.all([refreshCatalog(), loadAdminData()]))
                            .then(() => showNotice('success', t.adminPage.expSaved))
                            .catch((err) =>
                              showNotice(
                                'error',
                                err instanceof Error ? err.message : t.errors.saveFailed
                              )
                            );
                        }}
                        className="px-3 py-1.5 border border-[#101D35] text-xs font-medium whitespace-nowrap"
                      >
                        {exp.published !== false
                          ? t.adminPage.forms.unpublishBtn
                          : t.adminPage.forms.publishBtn}
                      </button>
                      {renderDeleteButton(`exp-${exp.id}`, exp.title, () =>
                        adminDeleteExperience(exp.id)
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PARTNERS TAB */}
        {activeTab === 'partners' && (
          <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
            {partnerInquiries.length === 0 ? (
              <p className="p-8 text-sm text-[#172943]/80">{t.adminPage.forms.noPartners}</p>
            ) : (
              partnerInquiries.map((p) => (
                <div key={p.id} className="p-6 flex flex-col sm:flex-row justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#25466B]">
                      {t.partnersPage.businessTypes[p.businessType] || p.businessType} · {p.city},{' '}
                      {p.country}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                      {p.organizationName}
                    </h3>
                    <p className="text-xs text-[#172943]">
                      {p.contactName} ({p.email})
                      {p.phone ? ` · ${p.phone}` : ''}
                      {p.website ? ` · ${p.website}` : ''}
                    </p>
                    <p className="text-sm text-[#172943]/85 pt-2">{p.message}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <select
                      value={p.status}
                      onChange={(e) => {
                        if (!requireFirestoreAdmin()) return;
                        void adminUpdatePartnerStatus(
                          p.id,
                          e.target.value as PartnerInquiryRecord['status']
                        )
                          .then(() => loadAdminData())
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="border border-[#B8C2D0] px-3 py-1.5 text-xs bg-white"
                    >
                      <option value="new">{t.adminPage.statuses.partner.new}</option>
                      <option value="reviewing">{t.adminPage.statuses.partner.reviewing}</option>
                      <option value="approved">{t.adminPage.statuses.partner.approved}</option>
                      <option value="archived">{t.adminPage.statuses.partner.archived}</option>
                    </select>
                    {renderDeleteButton(`prt-${p.id}`, p.organizationName, () =>
                      adminDeletePartnerInquiry(p.id)
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
          <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
            {customerInquiries.length === 0 ? (
              <p className="p-8 text-sm text-[#172943]/80">{t.adminPage.forms.noInquiries}</p>
            ) : (
              customerInquiries.map((inq) => (
                <div key={inq.id} className="p-6 flex flex-col sm:flex-row justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-[#25466B]">
                      {inq.referenceCode} ·{' '}
                      {t.contactPage.categories[inq.category] || inq.category}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                      {inq.subject}
                    </h3>
                    <p className="text-xs text-[#172943]">
                      {inq.name} ({inq.email})
                    </p>
                    <p className="text-sm text-[#172943]/85 pt-2 whitespace-pre-line">
                      {inq.message}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) => {
                        if (!requireFirestoreAdmin()) return;
                        void adminUpdateCustomerInquiryStatus(
                          inq.id,
                          e.target.value as CustomerInquiryRecord['status']
                        )
                          .then(() => loadAdminData())
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="border border-[#B8C2D0] px-3 py-1.5 text-xs bg-white"
                    >
                      <option value="open">{t.adminPage.statuses.inquiry.open}</option>
                      <option value="in_progress">
                        {t.adminPage.statuses.inquiry.in_progress}
                      </option>
                      <option value="resolved">{t.adminPage.statuses.inquiry.resolved}</option>
                    </select>
                    {renderDeleteButton(`inq-${inq.id}`, inq.referenceCode, () =>
                      adminDeleteCustomerInquiry(inq.id)
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div className="space-y-8">
            <form
              onSubmit={handleSaveTestimonial}
              className="bg-white border border-[#B8C2D0]/60 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                  {editingTest ? t.adminPage.editModeHeading : t.adminPage.forms.addQuote}
                </h2>
                {editingTest && (
                  <button
                    type="button"
                    onClick={resetTestForm}
                    className="text-xs text-[#25466B] underline"
                  >
                    {t.adminPage.actions.cancelEditBtn}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.authorName}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={testAuthor}
                    onChange={(e) => setTestAuthor(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.originCity}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={testOrigin}
                    onChange={(e) => setTestOrigin(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#25466B] mb-1">
                    {t.adminPage.forms.travelContextLabel}
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={120}
                    value={testContext}
                    onChange={(e) => setTestContext(e.target.value)}
                    className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#25466B] mb-1">
                  {t.adminPage.forms.quoteLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={15}
                  maxLength={600}
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  className="w-full p-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#101D35]">
                  <input
                    type="checkbox"
                    checked={testPublished}
                    onChange={(e) => setTestPublished(e.target.checked)}
                  />
                  <span>{t.adminPage.forms.publishedLabel}</span>
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[40px] px-6 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                >
                  {editingTest ? t.adminPage.forms.updateQuoteBtn : t.adminPage.forms.addQuote}
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
              {testimonialsList.map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm text-[#101D35]">“{item.quote}”</p>
                    <p className="text-xs text-[#25466B] mt-1">
                      {item.authorName} · {item.authorOrigin} · {item.travelContext} ·{' '}
                      {t.adminPage.forms.publishedLabel}:{' '}
                      {item.published ? t.adminPage.forms.yesLabel : t.adminPage.forms.noLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTest(item);
                        setTestAuthor(item.authorName);
                        setTestOrigin(item.authorOrigin);
                        setTestContext(item.travelContext);
                        setTestQuote(item.quote);
                        setTestPublished(item.published);
                      }}
                      className="px-3 py-1.5 border border-[#B8C2D0] text-xs font-medium text-[#101D35] inline-flex items-center gap-1 hover:border-[#25466B]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.adminPage.actions.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!requireFirestoreAdmin()) return;
                        void adminSaveTestimonial({
                          ...item,
                          published: !item.published,
                        })
                          .then(() => Promise.all([loadAdminData(), refreshCatalog()]))
                          .then(() => showNotice('success', t.adminPage.quoteSaved))
                          .catch((err) =>
                            showNotice(
                              'error',
                              err instanceof Error ? err.message : t.errors.saveFailed
                            )
                          );
                      }}
                      className="px-3 py-1.5 border border-[#101D35] text-xs font-medium whitespace-nowrap"
                    >
                      {item.published
                        ? t.adminPage.forms.unpublishBtn
                        : t.adminPage.forms.publishBtn}
                    </button>
                    {renderDeleteButton(`test-${item.id}`, item.authorName, () =>
                      adminDeleteTestimonial(item.id)
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <div className="bg-white border border-[#B8C2D0]/60 overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-[#172943] text-white text-xs">
                <tr>
                  <th className="p-4 text-start">{t.adminPage.tables.name}</th>
                  <th className="p-4 text-start">{t.adminPage.tables.email}</th>
                  <th className="p-4 text-start">{t.adminPage.tables.language}</th>
                  <th className="p-4 text-start">{t.adminPage.tables.currency}</th>
                  <th className="p-4 text-start">{t.adminPage.tables.role}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B8C2D0]/40">
                {usersList.map((u) => (
                  <tr key={u.uid}>
                    <td className="p-4 font-medium">{u.displayName}</td>
                    <td className="p-4 text-xs">{u.email}</td>
                    <td className="p-4 uppercase text-xs">{u.preferredLanguage}</td>
                    <td className="p-4 text-xs">{u.preferredCurrency}</td>
                    <td className="p-4 text-xs">{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CONFIG, TELEGRAM & SECURITY TAB */}
        {activeTab === 'config' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!requireFirestoreAdmin()) return;
                void adminSavePlatformConfig(configDraft)
                  .then(async () => {
                    await refreshCatalog();
                    showNotice('success', t.adminPage.configSaved);
                  })
                  .catch((err) =>
                    showNotice('error', err instanceof Error ? err.message : t.errors.saveFailed)
                  );
              }}
              className="lg:col-span-7 bg-white border border-[#B8C2D0]/60 p-8 space-y-5"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
                {t.adminPage.forms.channelsTitle}
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.adminPage.forms.telegramUrlLabel}
                </label>
                <input
                  type="url"
                  required
                  value={configDraft.telegramBotUrl}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, telegramBotUrl: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.adminPage.forms.businessEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={configDraft.businessEmail}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, businessEmail: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.adminPage.forms.supportEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={configDraft.supportEmail}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, supportEmail: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.adminPage.forms.partnersEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={configDraft.partnersEmail}
                  onChange={(e) =>
                    setConfigDraft((prev) => ({ ...prev, partnersEmail: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-6 bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B]"
              >
                {t.adminPage.forms.saveChannelsBtn}
              </button>
            </form>

            <div className="lg:col-span-5 space-y-6">
              {/* Telegram Webhook Panel */}
              <div className="bg-white border border-[#B8C2D0]/60 p-7 space-y-4">
                <div className="flex items-center gap-2 text-[#101D35]">
                  <Send className="w-4 h-4 text-[#25466B]" />
                  <h3 className="font-serif text-xl font-semibold">
                    {t.adminPage.forms.telegramSectionTitle}
                  </h3>
                </div>

                {tgStatus && (
                  <div className="space-y-2 text-xs">
                    <p
                      className={
                        tgStatus.botTokenConfigured ? 'text-emerald-700' : 'text-amber-700'
                      }
                    >
                      {tgStatus.botTokenConfigured
                        ? t.adminPage.forms.telegramStatusReady
                        : t.adminPage.forms.telegramStatusMissingToken}
                    </p>
                    <p>
                      <span className="text-[#25466B]">
                        {t.adminPage.forms.telegramBotTokenLabel}:
                      </span>{' '}
                      <strong>
                        {tgStatus.botTokenConfigured
                          ? t.adminPage.forms.configuredLabel
                          : t.adminPage.forms.missingLabel}
                      </strong>
                    </p>
                    <p>
                      <span className="text-[#25466B]">
                        {t.adminPage.forms.telegramWebhookSecretLabel}:
                      </span>{' '}
                      <strong>
                        {tgStatus.webhookSecretConfigured
                          ? t.adminPage.forms.configuredLabel
                          : t.adminPage.forms.missingLabel}
                      </strong>
                    </p>
                    <p className="font-mono break-all text-[11px] bg-[#F5F5F2] p-2.5 border border-[#B8C2D0]/50">
                      {t.adminPage.forms.telegramRecommendedUrl}: {tgStatus.recommendedWebhookUrl}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={settingUpWebhook}
                    onClick={() => void handleSetupWebhook()}
                    className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                  >
                    {settingUpWebhook
                      ? t.adminPage.actions.settingUpWebhookBtn
                      : t.adminPage.actions.setupWebhookBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => void fetchTelegramStatus()}
                    className="px-4 py-2 border border-[#B8C2D0] text-xs font-medium text-[#101D35]"
                  >
                    {t.adminPage.actions.checkStatusBtn}
                  </button>
                </div>
              </div>

              {/* Password Management Panel */}
              <div className="bg-white border border-[#B8C2D0]/60 p-7 space-y-4">
                <div className="flex items-center gap-2 text-[#101D35]">
                  <KeyRound className="w-4 h-4 text-[#25466B]" />
                  <h3 className="font-serif text-xl font-semibold">
                    {t.adminPage.forms.passwordSectionTitle}
                  </h3>
                </div>

                {adminStatus?.source === 'env' ? (
                  <p className="text-xs text-[#172943]/80">{t.adminPage.forms.envManagedNote}</p>
                ) : (
                  <form onSubmit={handleChangePassword} className="space-y-3">
                    <div>
                      <label className="block text-xs text-[#25466B] mb-1">
                        {t.adminPage.forms.currentPasswordLabel}
                      </label>
                      <input
                        type="password"
                        required
                        value={currentPw}
                        onChange={(e) => setCurrentPw(e.target.value)}
                        className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#25466B] mb-1">
                        {t.adminPage.forms.newPasswordLabel}
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        maxLength={128}
                        value={newPw}
                        onChange={(e) => setNewPw(e.target.value)}
                        className="w-full min-h-[40px] px-3 border border-[#B8C2D0] text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={pwSaving}
                      className="min-h-[40px] px-4 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] disabled:opacity-60"
                    >
                      {t.adminPage.forms.updatePasswordBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
