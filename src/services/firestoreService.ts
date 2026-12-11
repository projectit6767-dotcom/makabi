import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  ADMIN_EMAIL,
  BookingRecord,
  BookingStatus,
  CatalogDataSource,
  CatalogSources,
  CustomerInquiryRecord,
  DestinationGuide,
  ExperienceService,
  HotelListing,
  PartnerInquiryRecord,
  PaymentStatus,
  PlatformConfig,
  RestaurantListing,
  SupportedCurrency,
  SupportedLanguage,
  TestimonialRecord,
  UserProfile,
} from '../types/velliona';
import {
  DEFAULT_PLATFORM_CONFIG,
  EXPERIENCE_SERVICES,
  SAMPLE_DESTINATIONS,
  SAMPLE_HOTELS,
  SAMPLE_RESTAURANTS,
  SAMPLE_TESTIMONIALS,
} from '../data/catalog';

const CATALOG_QUERY_LIMIT = 200;

function cleanStr(val: string, maxLen: number): string {
  return String(val ?? '').trim().slice(0, maxLen);
}

export async function syncUserProfile(
  uid: string,
  email: string,
  displayName: string,
  defaultLang: SupportedLanguage = 'en',
  defaultCurr: SupportedCurrency = 'USD'
): Promise<UserProfile> {
  const path = `users/${uid}`;
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const existing = snap.data() as UserProfile;
      return existing;
    }

    const profile: UserProfile = {
      uid,
      email: cleanStr(email, 200),
      displayName: cleanStr(displayName || email.split('@')[0] || 'Traveler', 120),
      preferredLanguage: defaultLang,
      preferredCurrency: defaultCurr,
      role: 'traveler', // Always 'traveler' on self-create per security rules
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userRef, profile);
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: {
    displayName: string;
    phone?: string;
    country?: string;
    preferredLanguage: SupportedLanguage;
    preferredCurrency: SupportedCurrency;
  }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const userRef = doc(db, 'users', uid);
    const payload: Record<string, unknown> = {
      displayName: cleanStr(updates.displayName, 120),
      preferredLanguage: updates.preferredLanguage,
      preferredCurrency: updates.preferredCurrency,
      updatedAt: serverTimestamp(),
    };
    if (updates.phone !== undefined) payload.phone = cleanStr(updates.phone, 40);
    if (updates.country !== undefined) payload.country = cleanStr(updates.country, 80);
    await updateDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createBookingRequest(
  input: Omit<
    BookingRecord,
    'id' | 'orderRef' | 'userId' | 'userEmail' | 'status' | 'paymentStatus' | 'isRequestOnly' | 'createdAt' | 'updatedAt'
  >
): Promise<BookingRecord> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required to submit a booking request.');

  const bookingId = `bk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const orderRef = `VEL-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const path = `bookings/${bookingId}`;
  const payload: Record<string, unknown> = {
    orderRef,
    userId: user.uid,
    userEmail: cleanStr(user.email || '', 200),
    guestName: cleanStr(input.guestName, 120),
    bookingType: input.bookingType,
    itemId: cleanStr(input.itemId, 128),
    itemTitle: cleanStr(input.itemTitle, 160),
    city: cleanStr(input.city, 80),
    checkInDate: cleanStr(input.checkInDate, 20),
    guestsCount: Math.max(1, Math.min(30, Math.floor(input.guestsCount))),
    displayCurrency: input.displayCurrency,
    displayEstimatedAmount: Number(input.displayEstimatedAmount) || 0,
    settlementCurrency: 'USD',
    settlementEstimatedAmount: Number(input.settlementEstimatedAmount) || 0,
    status: 'pending',
    paymentStatus: 'unconfigured_demo',
    isRequestOnly: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.checkOutDate) payload.checkOutDate = cleanStr(input.checkOutDate, 20);
  if (input.reservationTime) payload.reservationTime = cleanStr(input.reservationTime, 20);
  if (input.roomsCount) payload.roomsCount = Math.max(1, Math.min(15, Math.floor(input.roomsCount)));
  if (input.selectedOption) payload.selectedOption = cleanStr(input.selectedOption, 140);
  if (input.specialRequests) payload.specialRequests = cleanStr(input.specialRequests, 1000);

  try {
    await setDoc(doc(db, 'bookings', bookingId), payload);
    return {
      ...(payload as unknown as BookingRecord),
      id: bookingId,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserBookings(uid: string): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(
      collection(db, 'bookings'),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(CATALOG_QUERY_LIMIT)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookingRecord, 'id'>) }));
  } catch (error) {
    // Fallback without orderBy in case composite index is still building
    try {
      const qFallback = query(
        collection(db, 'bookings'),
        where('userId', '==', uid),
        limit(CATALOG_QUERY_LIMIT)
      );
      const snap = await getDocs(qFallback);
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookingRecord, 'id'>) }));
    } catch {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }
}

export async function fetchBookingById(bookingId: string): Promise<BookingRecord | null> {
  const path = `bookings/${bookingId}`;
  try {
    const snap = await getDoc(doc(db, 'bookings', bookingId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<BookingRecord, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function cancelPendingBooking(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'cancelled',
      paymentStatus: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitPartnerInquiry(
  input: Omit<PartnerInquiryRecord, 'id' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const inquiryId = `prt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `partnerInquiries/${inquiryId}`;
  const payload: Record<string, unknown> = {
    organizationName: cleanStr(input.organizationName, 160),
    businessType: input.businessType,
    contactName: cleanStr(input.contactName, 120),
    email: cleanStr(input.email, 200),
    country: cleanStr(input.country, 80),
    city: cleanStr(input.city, 80),
    message: cleanStr(input.message, 2000),
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.phone) payload.phone = cleanStr(input.phone, 40);
  if (input.website) payload.website = cleanStr(input.website, 240);

  try {
    await setDoc(doc(db, 'partnerInquiries', inquiryId), payload);
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitCustomerInquiry(
  input: Omit<CustomerInquiryRecord, 'id' | 'referenceCode' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const inquiryId = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const referenceCode = `INQ-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;
  const path = `customerInquiries/${inquiryId}`;

  const payload = {
    referenceCode,
    category: input.category,
    name: cleanStr(input.name, 120),
    email: cleanStr(input.email, 200),
    subject: cleanStr(input.subject, 160),
    message: cleanStr(input.message, 2500),
    status: 'open',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'customerInquiries', inquiryId), payload);
    return referenceCode;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// --- Public Catalog Loaders (Firestore Authoritative Once Seeded or Non-Empty) ---

export interface CatalogLoadResult {
  hotels: HotelListing[];
  restaurants: RestaurantListing[];
  destinations: DestinationGuide[];
  experiences: ExperienceService[];
  testimonials: TestimonialRecord[];
  platformConfig: PlatformConfig;
  sources: CatalogSources;
  catalogSeeded: boolean;
}

export async function loadPlatformConfigWithMeta(): Promise<{
  config: PlatformConfig;
  source: CatalogDataSource;
}> {
  try {
    const snap = await getDoc(doc(db, 'platformConfig', 'public'));
    if (!snap.exists()) {
      return { config: DEFAULT_PLATFORM_CONFIG, source: 'sample' };
    }
    const data = snap.data() as PlatformConfig;
    const telegramBotUrl =
      !data.telegramBotUrl || data.telegramBotUrl.includes('velliona_concierge_placeholder')
        ? DEFAULT_PLATFORM_CONFIG.telegramBotUrl
        : data.telegramBotUrl;
    return {
      config: {
        ...DEFAULT_PLATFORM_CONFIG,
        ...data,
        telegramBotUrl,
      },
      source: 'firestore',
    };
  } catch {
    return { config: DEFAULT_PLATFORM_CONFIG, source: 'sample' };
  }
}

export async function loadPlatformConfig(): Promise<PlatformConfig> {
  const res = await loadPlatformConfigWithMeta();
  return res.config;
}

export async function loadHotels(catalogSeeded = false): Promise<{
  items: HotelListing[];
  source: CatalogDataSource;
}> {
  try {
    const snap = await getDocs(query(collection(db, 'hotels'), limit(CATALOG_QUERY_LIMIT)));
    if (snap.empty && !catalogSeeded) {
      return { items: SAMPLE_HOTELS, source: 'sample' };
    }
    const remote = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<HotelListing, 'id'>) }))
      .filter((h) => h.published);
    return { items: remote, source: 'firestore' };
  } catch {
    return { items: SAMPLE_HOTELS, source: 'sample' };
  }
}

export async function loadRestaurants(catalogSeeded = false): Promise<{
  items: RestaurantListing[];
  source: CatalogDataSource;
}> {
  try {
    const snap = await getDocs(query(collection(db, 'restaurants'), limit(CATALOG_QUERY_LIMIT)));
    if (snap.empty && !catalogSeeded) {
      return { items: SAMPLE_RESTAURANTS, source: 'sample' };
    }
    const remote = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<RestaurantListing, 'id'>) }))
      .filter((r) => r.published);
    return { items: remote, source: 'firestore' };
  } catch {
    return { items: SAMPLE_RESTAURANTS, source: 'sample' };
  }
}

export async function loadDestinations(catalogSeeded = false): Promise<{
  items: DestinationGuide[];
  source: CatalogDataSource;
}> {
  try {
    const snap = await getDocs(query(collection(db, 'destinations'), limit(CATALOG_QUERY_LIMIT)));
    if (snap.empty && !catalogSeeded) {
      return { items: SAMPLE_DESTINATIONS, source: 'sample' };
    }
    const remote = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<DestinationGuide, 'id'>) }))
      .filter((d) => d.published);
    return { items: remote, source: 'firestore' };
  } catch {
    return { items: SAMPLE_DESTINATIONS, source: 'sample' };
  }
}

export async function loadExperiences(catalogSeeded = false): Promise<{
  items: ExperienceService[];
  source: CatalogDataSource;
}> {
  try {
    const snap = await getDocs(query(collection(db, 'experiences'), limit(CATALOG_QUERY_LIMIT)));
    if (snap.empty && !catalogSeeded) {
      return { items: EXPERIENCE_SERVICES, source: 'sample' };
    }
    const remote = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ExperienceService, 'id'>) }))
      .filter((e) => e.published);
    return { items: remote, source: 'firestore' };
  } catch {
    return { items: EXPERIENCE_SERVICES, source: 'sample' };
  }
}

export async function loadTestimonials(catalogSeeded = false): Promise<{
  items: TestimonialRecord[];
  source: CatalogDataSource;
}> {
  try {
    const q = query(
      collection(db, 'testimonials'),
      where('published', '==', true),
      limit(CATALOG_QUERY_LIMIT)
    );
    const snap = await getDocs(q);
    if (snap.empty && !catalogSeeded) {
      return { items: SAMPLE_TESTIMONIALS, source: 'sample' };
    }
    return {
      items: snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestimonialRecord, 'id'>) })),
      source: 'firestore',
    };
  } catch {
    return { items: SAMPLE_TESTIMONIALS, source: 'sample' };
  }
}

export async function loadFullCatalog(): Promise<CatalogLoadResult> {
  const cfgRes = await loadPlatformConfigWithMeta();
  const seeded = Boolean(cfgRes.config.catalogSeeded);

  const [hotelsRes, restaurantsRes, destinationsRes, experiencesRes, testimonialsRes] =
    await Promise.all([
      loadHotels(seeded),
      loadRestaurants(seeded),
      loadDestinations(seeded),
      loadExperiences(seeded),
      loadTestimonials(seeded),
    ]);

  return {
    hotels: hotelsRes.items,
    restaurants: restaurantsRes.items,
    destinations: destinationsRes.items,
    experiences: experiencesRes.items,
    testimonials: testimonialsRes.items,
    platformConfig: cfgRes.config,
    sources: {
      hotels: hotelsRes.source,
      restaurants: restaurantsRes.source,
      destinations: destinationsRes.source,
      experiences: experiencesRes.source,
      testimonials: testimonialsRes.source,
      platformConfig: cfgRes.source,
    },
    catalogSeeded: seeded,
  };
}

// --- Admin Management Operations ---

export function isAdminEmail(email?: string | null, emailVerified?: boolean): boolean {
  return Boolean(emailVerified && email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
}

export async function adminFetchAllBookings(): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const snap = await getDocs(query(collection(db, 'bookings'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookingRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateBookingStatus(
  bookingId: string,
  status: BookingStatus,
  paymentStatus: PaymentStatus
): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status,
      paymentStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteBooking(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await deleteDoc(doc(db, 'bookings', bookingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const snap = await getDocs(query(collection(db, 'users'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchPartnerInquiries(): Promise<PartnerInquiryRecord[]> {
  const path = 'partnerInquiries';
  try {
    const snap = await getDocs(query(collection(db, 'partnerInquiries'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PartnerInquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdatePartnerStatus(
  inquiryId: string,
  status: PartnerInquiryRecord['status']
): Promise<void> {
  const path = `partnerInquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'partnerInquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeletePartnerInquiry(inquiryId: string): Promise<void> {
  const path = `partnerInquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'partnerInquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchCustomerInquiries(): Promise<CustomerInquiryRecord[]> {
  const path = 'customerInquiries';
  try {
    const snap = await getDocs(query(collection(db, 'customerInquiries'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CustomerInquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateCustomerInquiryStatus(
  inquiryId: string,
  status: CustomerInquiryRecord['status']
): Promise<void> {
  const path = `customerInquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'customerInquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteCustomerInquiry(inquiryId: string): Promise<void> {
  const path = `customerInquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'customerInquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllHotels(): Promise<HotelListing[]> {
  const path = 'hotels';
  try {
    const snap = await getDocs(query(collection(db, 'hotels'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<HotelListing, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSaveHotel(hotel: HotelListing): Promise<void> {
  const path = `hotels/${hotel.id}`;
  try {
    const ref = doc(db, 'hotels', hotel.id);
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      id: cleanStr(hotel.id, 128),
      slug: cleanStr(hotel.slug, 128),
      name: cleanStr(hotel.name, 140),
      city: cleanStr(hotel.city, 80),
      country: cleanStr(hotel.country, 80),
      region: cleanStr(hotel.region, 80),
      category: hotel.category,
      rating: Math.max(1, Math.min(5, Number(hotel.rating) || 4.8)),
      basePriceUsd: Math.max(1, Math.min(100000, Number(hotel.basePriceUsd) || 100)),
      shortDescription: cleanStr(hotel.shortDescription, 320),
      description: cleanStr(hotel.description, 2400),
      imageUrl: cleanStr(hotel.imageUrl, 400),
      amenities: (hotel.amenities || []).map((a) => cleanStr(a, 120)).filter(Boolean).slice(0, 20),
      roomTypes: (hotel.roomTypes || []).slice(0, 10),
      isSampleListing: Boolean(hotel.isSampleListing),
      published: Boolean(hotel.published),
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteHotel(hotelId: string): Promise<void> {
  const path = `hotels/${hotelId}`;
  try {
    await deleteDoc(doc(db, 'hotels', hotelId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllRestaurants(): Promise<RestaurantListing[]> {
  const path = 'restaurants';
  try {
    const snap = await getDocs(query(collection(db, 'restaurants'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RestaurantListing, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSaveRestaurant(restaurant: RestaurantListing): Promise<void> {
  const path = `restaurants/${restaurant.id}`;
  try {
    const ref = doc(db, 'restaurants', restaurant.id);
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      id: cleanStr(restaurant.id, 128),
      slug: cleanStr(restaurant.slug, 128),
      name: cleanStr(restaurant.name, 140),
      city: cleanStr(restaurant.city, 80),
      country: cleanStr(restaurant.country, 80),
      cuisine: cleanStr(restaurant.cuisine, 80),
      priceCategory: restaurant.priceCategory,
      averagePriceUsd: Math.max(1, Math.min(10000, Number(restaurant.averagePriceUsd) || 60)),
      rating: Math.max(1, Math.min(5, Number(restaurant.rating) || 4.8)),
      atmosphere: cleanStr(restaurant.atmosphere, 160),
      shortDescription: cleanStr(restaurant.shortDescription, 320),
      description: cleanStr(restaurant.description, 2400),
      imageUrl: cleanStr(restaurant.imageUrl, 400),
      seatingOptions: (restaurant.seatingOptions || [])
        .map((s) => cleanStr(s, 120))
        .filter(Boolean)
        .slice(0, 10),
      isSampleListing: Boolean(restaurant.isSampleListing),
      published: Boolean(restaurant.published),
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteRestaurant(restaurantId: string): Promise<void> {
  const path = `restaurants/${restaurantId}`;
  try {
    await deleteDoc(doc(db, 'restaurants', restaurantId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllDestinations(): Promise<DestinationGuide[]> {
  const path = 'destinations';
  try {
    const snap = await getDocs(query(collection(db, 'destinations'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DestinationGuide, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSaveDestination(destination: DestinationGuide): Promise<void> {
  const path = `destinations/${destination.id}`;
  try {
    const ref = doc(db, 'destinations', destination.id);
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      id: cleanStr(destination.id, 128),
      slug: cleanStr(destination.slug, 128),
      name: cleanStr(destination.name, 120),
      country: cleanStr(destination.country, 80),
      region: cleanStr(destination.region, 80),
      category: destination.category,
      tagline: cleanStr(destination.tagline, 180),
      summary: cleanStr(destination.summary, 500),
      editorialBody: cleanStr(destination.editorialBody, 3500),
      bestSeason: cleanStr(destination.bestSeason || '', 80),
      imageUrl: cleanStr(destination.imageUrl, 400),
      highlights: (destination.highlights || [])
        .map((h) => cleanStr(h, 160))
        .filter(Boolean)
        .slice(0, 12),
      published: Boolean(destination.published),
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteDestination(destinationId: string): Promise<void> {
  const path = `destinations/${destinationId}`;
  try {
    await deleteDoc(doc(db, 'destinations', destinationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllExperiences(): Promise<ExperienceService[]> {
  const path = 'experiences';
  try {
    const snap = await getDocs(query(collection(db, 'experiences'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExperienceService, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSaveExperience(experience: ExperienceService): Promise<void> {
  const path = `experiences/${experience.id}`;
  try {
    const ref = doc(db, 'experiences', experience.id);
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      id: cleanStr(experience.id, 128),
      slug: cleanStr(experience.slug, 128),
      title: cleanStr(experience.title, 160),
      category: cleanStr(experience.category, 80),
      summary: cleanStr(experience.summary, 320),
      description: cleanStr(experience.description, 2400),
      imageUrl: cleanStr(experience.imageUrl, 400),
      startingEstimateUsd: Math.max(1, Math.min(100000, Number(experience.startingEstimateUsd) || 100)),
      highlights: (experience.highlights || [])
        .map((h) => cleanStr(h, 160))
        .filter(Boolean)
        .slice(0, 12),
      published: Boolean(experience.published),
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteExperience(experienceId: string): Promise<void> {
  const path = `experiences/${experienceId}`;
  try {
    await deleteDoc(doc(db, 'experiences', experienceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminFetchAllTestimonials(): Promise<TestimonialRecord[]> {
  const path = 'testimonials';
  try {
    const snap = await getDocs(query(collection(db, 'testimonials'), limit(CATALOG_QUERY_LIMIT)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestimonialRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminSaveTestimonial(item: TestimonialRecord): Promise<void> {
  const path = `testimonials/${item.id}`;
  try {
    const ref = doc(db, 'testimonials', item.id);
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      authorName: cleanStr(item.authorName, 100),
      authorOrigin: cleanStr(item.authorOrigin, 100),
      travelContext: cleanStr(item.travelContext, 120),
      quote: cleanStr(item.quote, 600),
      isDemonstration: Boolean(item.isDemonstration),
      published: Boolean(item.published),
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminDeleteTestimonial(testimonialId: string): Promise<void> {
  const path = `testimonials/${testimonialId}`;
  try {
    await deleteDoc(doc(db, 'testimonials', testimonialId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSavePlatformConfig(config: PlatformConfig): Promise<void> {
  const path = 'platformConfig/public';
  try {
    const ref = doc(db, 'platformConfig', 'public');
    const existing = await getDoc(ref);
    const existingSeeded = existing.exists() ? Boolean(existing.data()?.catalogSeeded) : false;

    const payload: Record<string, unknown> = {
      telegramBotUrl: cleanStr(config.telegramBotUrl, 240),
      businessEmail: cleanStr(config.businessEmail, 160),
      supportEmail: cleanStr(config.supportEmail, 160),
      partnersEmail: cleanStr(config.partnersEmail, 160),
      updatedAt: serverTimestamp(),
    };

    const resolvedSeeded =
      typeof config.catalogSeeded === 'boolean' ? config.catalogSeeded : existingSeeded;
    if (resolvedSeeded) {
      payload.catalogSeeded = true;
    }

    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminSeedCatalogToFirestore(): Promise<void> {
  for (const h of SAMPLE_HOTELS) {
    await adminSaveHotel(h);
  }
  for (const r of SAMPLE_RESTAURANTS) {
    await adminSaveRestaurant(r);
  }
  for (const d of SAMPLE_DESTINATIONS) {
    await adminSaveDestination(d);
  }
  for (const e of EXPERIENCE_SERVICES) {
    await adminSaveExperience(e);
  }
  for (const t of SAMPLE_TESTIMONIALS) {
    await adminSaveTestimonial(t);
  }
  await adminSavePlatformConfig({
    ...DEFAULT_PLATFORM_CONFIG,
    catalogSeeded: true,
  });
}
