export type SupportedLanguage = 'en' | 'ru' | 'uz' | 'es' | 'fr' | 'ar' | 'zh';

export type LocalizedText = Record<SupportedLanguage, string>;
export type LocalizedList = Record<SupportedLanguage, string[]>;

export type SupportedCurrency = 'USD' | 'EUR' | 'GBP' | 'AED' | 'UZS' | 'CNY' | 'JPY';

export type HotelCategory =
  | 'Luxury Palace'
  | 'Boutique Sanctuary'
  | 'Urban Flagship'
  | 'Coastal Resort';

export type DestinationCategory =
  | 'Popular'
  | 'Cultural'
  | 'Beach'
  | 'Luxury Escapes'
  | 'Nature & Adventure';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type PaymentStatus =
  | 'unconfigured_demo'
  | 'awaiting_provider'
  | 'refund_ready'
  | 'cancelled';

export interface RoomTypeOption {
  name: string;
  sizeSqm: number;
  maxGuests: number;
  nightlyRateUsd: number;
  bedding: string;
}

export interface HotelListing {
  id: string;
  slug: string;
  name: string;
  city: string;
  country: string;
  region: string;
  category: HotelCategory;
  rating: number;
  basePriceUsd: number;
  shortDescription: string;
  description: string;
  imageUrl: string;
  amenities: string[];
  roomTypes: RoomTypeOption[];
  isSampleListing: boolean;
  published: boolean;
}

export interface RestaurantListing {
  id: string;
  slug: string;
  name: string;
  city: string;
  country: string;
  cuisine: string;
  priceCategory: '$$' | '$$$' | '$$$$';
  averagePriceUsd: number;
  rating: number;
  atmosphere: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  seatingOptions: string[];
  isSampleListing: boolean;
  published: boolean;
}

export interface DestinationGuide {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  category: DestinationCategory;
  tagline: string;
  summary: string;
  editorialBody: string;
  bestSeason: string;
  imageUrl: string;
  highlights: string[];
  published: boolean;
}

export interface ExperienceService {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  imageUrl: string;
  startingEstimateUsd: number;
  highlights: string[];
  published: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  country?: string;
  preferredLanguage: SupportedLanguage;
  preferredCurrency: SupportedCurrency;
  role: 'traveler' | 'admin';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BookingRecord {
  id: string;
  orderRef: string;
  userId: string;
  userEmail: string;
  guestName: string;
  bookingType: 'hotel' | 'restaurant' | 'experience';
  itemId: string;
  itemTitle: string;
  city: string;
  checkInDate: string;
  checkOutDate?: string;
  reservationTime?: string;
  guestsCount: number;
  roomsCount?: number;
  selectedOption?: string;
  specialRequests?: string;
  displayCurrency: SupportedCurrency;
  displayEstimatedAmount: number;
  settlementCurrency: 'USD';
  settlementEstimatedAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  isRequestOnly: true;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PartnerInquiryRecord {
  id: string;
  organizationName: string;
  businessType:
    | 'Hotel'
    | 'Restaurant'
    | 'Travel Agency'
    | 'Tourism Provider'
    | 'Hospitality Group';
  contactName: string;
  email: string;
  phone?: string;
  country: string;
  city: string;
  website?: string;
  message: string;
  status: 'new' | 'reviewing' | 'approved' | 'archived';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CustomerInquiryRecord {
  id: string;
  referenceCode: string;
  category:
    | 'General Support'
    | 'Hotel Concierge'
    | 'Restaurant Reservation'
    | 'Bespoke Experience'
    | 'Account & Billing'
    | 'Partnership';
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestimonialRecord {
  id: string;
  authorName: string;
  authorOrigin: string;
  travelContext: string;
  quote: string;
  isDemonstration: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PlatformConfig {
  telegramBotUrl: string;
  businessEmail: string;
  supportEmail: string;
  partnersEmail: string;
  catalogSeeded?: boolean;
  updatedAt?: unknown;
}

export type CatalogDataSource = 'firestore' | 'unavailable';

export interface CatalogSources {
  hotels: CatalogDataSource;
  restaurants: CatalogDataSource;
  destinations: CatalogDataSource;
  experiences: CatalogDataSource;
  testimonials: CatalogDataSource;
  platformConfig: CatalogDataSource;
}

export const FIELD_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  SLUG_PATTERN: /^[a-z0-9-]+$/,
  MAX_NAME: 120,
  MAX_TITLE: 160,
  MAX_EMAIL: 200,
  MAX_PHONE: 40,
  MAX_CITY: 80,
  MAX_MESSAGE: 2000,
  MAX_SPECIAL_REQUESTS: 1000,
} as const;

export const ADMIN_EMAIL = 'projectit6767@gmail.com';
