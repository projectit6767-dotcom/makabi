import { SupportedCurrency, SupportedLanguage } from '../types/velliona';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { ar } from './locales/ar';
import { zh } from './locales/zh';

export interface LanguageMeta {
  code: SupportedLanguage;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr' },
  { code: 'uz', nativeName: 'O‘zbekcha', englishName: 'Uzbek', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr' },
];

export const BRAND_NAME = 'VELLIONA';
export const OFFICIAL_SLOGAN = 'A World, Beautifully Yours.';

export interface SeoEntry {
  title: string;
  description: string;
}

export interface TranslationDictionary {
  seo: Record<
    | '/'
    | '/about'
    | '/hotels'
    | '/restaurants'
    | '/destinations'
    | '/experiences'
    | '/why-velliona'
    | '/partners'
    | '/contact'
    | '/faq'
    | '/account'
    | '/admin',
    SeoEntry
  >;
  nav: {
    home: string;
    hotels: string;
    restaurants: string;
    destinations: string;
    experiences: string;
    about: string;
    whyVelliona: string;
    partners: string;
    contact: string;
    faq: string;
    account: string;
    admin: string;
    signIn: string;
    signOut: string;
    telegramCta: string;
    more: string;
    languageLabel: string;
    currencyLabel: string;
    languageCurrencyAria: string;
    primaryNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  currencies: Record<SupportedCurrency, string>;
  hero: {
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  home: {
    introKicker: string;
    introTitle: string;
    introBody: string;
    statLanguagesCount: string;
    statLanguagesLabel: string;
    statCurrenciesCount: string;
    statCurrenciesLabel: string;
    statChannelValue: string;
    statChannelLabel: string;
    servicesTitle: string;
    servicesSubtitle: string;
    serviceItems: { num: string; title: string; desc: string; path: string }[];
    destinationsTitle: string;
    destinationsSubtitle: string;
    hotelsTitle: string;
    hotelsSubtitle: string;
    restaurantsTitle: string;
    restaurantsSubtitle: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: { title: string; desc: string }[];
    howTitle: string;
    howSubtitle: string;
    howSteps: { step: string; title: string; body: string }[];
    testimonialsTitle: string;
    testimonialsNotice: string;
    partnerKicker: string;
    partnerTitle: string;
    partnerBody: string;
    partnerCta: string;
    finalTitle: string;
    finalBody: string;
    exploreHotelsBtn: string;
    viewAll: string;
    exploreGuide: string;
    catalogEmptyNotice: string;
  };
  about: {
    whoKicker: string;
    whoTitle: string;
    whoP1: string;
    whoP2: string;
    whoImageAlt: string;
    missionKicker: string;
    missionTitle: string;
    missionBody: string;
    visionKicker: string;
    visionTitle: string;
    visionBody: string;
    valuesKicker: string;
    valuesTitle: string;
    valuesList: { title: string; body: string }[];
    approachKicker: string;
    approachTitle: string;
    approachBody: string;
    approachImageAlt: string;
    commitmentKicker: string;
    commitmentBody: string;
  };
  whyPage: {
    pillars: { num: string; title: string; body: string }[];
    ctaTitle: string;
    ctaBody: string;
    exploreHotels: string;
  };
  hotelsPage: {
    destinationLabel: string;
    maxRateLabel: string;
    emptyTitle: string;
    emptyBody: string;
    catalogEmptyTitle: string;
    catalogEmptyBody: string;
    resetFilters: string;
    sampleCategoriesTitle: string;
    guestImpressionsTitle: string;
    guestImpressionsNotice: string;
    sampleReviewQuote: string;
    policiesTitle: string;
    checkInOutLabel: string;
    checkInOutValue: string;
    cancellationLabel: string;
    cancellationValue: string;
    bookingTermsLabel: string;
    bookingTermsValue: string;
    sqmUnit: string;
    maxGuestsPrefix: string;
    maxGuestsSuffix: string;
    indicativeEstimateNights: string;
    nightsWord: string;
    roomWord: string;
    settlementLinePrefix: string;
    guestNamePlaceholder: string;
    specialRequestsPlaceholder: string;
    guestNameError: string;
    submitError: string;
  };
  restaurantsPage: {
    cityOrVenueLabel: string;
    atmosphereLabel: string;
    hoursLabel: string;
    menuHighlightsLabel: string;
    policiesLabel: string;
    sampleReviewsTitle: string;
    sampleReviewsNotice: string;
    sampleReviewQuote: string;
    indicativeEstimateGuests: string;
    guestsWord: string;
    specialRequestsPlaceholder: string;
    emptyTitle: string;
    emptyBody: string;
    catalogEmptyTitle: string;
    catalogEmptyBody: string;
    resetFilters: string;
  };
  destinationsPage: {
    allRegions: string;
    filterByRegionAria: string;
    editorialDossier: string;
    recommendedSeason: string;
    curatedHighlights: string;
    requestBespoke: string;
    sampleStaysIn: string;
    sampleDiningIn: string;
    emptyTitle: string;
    emptyBody: string;
    catalogEmptyTitle: string;
    catalogEmptyBody: string;
    resetFilters: string;
  };
  experiencesPage: {
    indicativeFrom: string;
    inquireBtn: string;
    catalogEmptyNotice: string;
    generalConciergeOption: string;
    formTitle: string;
    formSubtitle: string;
    serviceCategoryLabel: string;
    fullNameLabel: string;
    emailLabel: string;
    destinationCityLabel: string;
    destinationPlaceholder: string;
    targetDateLabel: string;
    itineraryDetailsLabel: string;
    itineraryPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    referenceCodeLabel: string;
    submitAnotherBtn: string;
    validationError: string;
    submitError: string;
  };
  partnersPage: {
    kicker: string;
    heading: string;
    partnerTypes: string[];
    deskTitle: string;
    deskDesc: string;
    formTitle: string;
    formSubtitle: string;
    orgNameLabel: string;
    businessTypeLabel: string;
    businessTypes: Record<
      'Hotel' | 'Restaurant' | 'Travel Agency' | 'Tourism Provider' | 'Hospitality Group',
      string
    >;
    contactPersonLabel: string;
    businessEmailLabel: string;
    countryLabel: string;
    cityLabel: string;
    phoneLabel: string;
    websiteLabel: string;
    proposalLabel: string;
    proposalPlaceholder: string;
    validationError: string;
    submitError: string;
    successTitle: string;
    successBodyPrefix: string;
    submitAnotherBtn: string;
  };
  contactPage: {
    channelsTitle: string;
    channelsNote: string;
    businessInquiriesLabel: string;
    supportDeskLabel: string;
    partnerInquiriesLabel: string;
    telegramTitle: string;
    telegramDesc: string;
    liveChatTitle: string;
    liveChatDesc: string;
    formTitle: string;
    formSubtitle: string;
    categoryLabel: string;
    categories: Record<
      | 'General Support'
      | 'Hotel Concierge'
      | 'Restaurant Reservation'
      | 'Bespoke Experience'
      | 'Account & Billing'
      | 'Partnership',
      string
    >;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitBtn: string;
    successTitle: string;
    successBodyPrefix: string;
    sendAnotherBtn: string;
    validationError: string;
    submitError: string;
  };
  faqPage: {
    searchPlaceholder: string;
    emptyMessage: string;
    allCategory: string;
  };
  accountPage: {
    loadingText: string;
    signInPrompt: string;
    openAdminBtn: string;
    profileTitle: string;
    displayNameLabel: string;
    phoneLabel: string;
    countryLabel: string;
    preferredLangLabel: string;
    preferredCurrLabel: string;
    savedNotice: string;
    saveBtn: string;
    savingBtn: string;
    historyTitle: string;
    newRequestBtn: string;
    loadingBookings: string;
    emptyBookings: string;
    browseHotelsBtn: string;
    browseRestaurantsBtn: string;
    guestsSuffix: string;
    cancellingBtn: string;
    bookingTypeLabels: Record<'hotel' | 'restaurant' | 'experience', string>;
  };
  adminPage: {
    kicker: string;
    title: string;
    syncCatalogBtn: string;
    refreshBtn: string;
    verifyingText: string;
    restrictedTitle: string;
    restrictedBody: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    returnHomeBtn: string;
    dismissBtn: string;
    syncingText: string;
    loadErrorText: string;
    syncSuccess: string;
    hotelSaved: string;
    restSaved: string;
    destSaved: string;
    expSaved: string;
    quoteSaved: string;
    configSaved: string;
    itemDeleted: string;
    validationError: string;
    editModeHeading: string;
    loginGate: {
      setupTitle: string;
      setupSubtitle: string;
      loginTitle: string;
      loginSubtitle: string;
      usernameLabel: string;
      usernamePlaceholder: string;
      passwordLabel: string;
      confirmPasswordLabel: string;
      setupSubmitBtn: string;
      loginSubmitBtn: string;
      logoutAdminBtn: string;
      sessionLabel: string;
      passwordMismatchError: string;
      authLoadingText: string;
    };
    googleLink: {
      bannerTitle: string;
      bannerBody: string;
      wrongAccountBody: string;
      connectedBadge: string;
      connectBtn: string;
      signOutGoogleBtn: string;
    };
    sourceBadge: {
      firestore: string;
      unavailable: string;
    };
    tabs: {
      overview: string;
      bookings: string;
      hotels: string;
      restaurants: string;
      destinations: string;
      experiences: string;
      partners: string;
      inquiries: string;
      testimonials: string;
      users: string;
      config: string;
    };
    metrics: {
      users: string;
      bookings: string;
      pending: string;
      partners: string;
      tickets: string;
      hotels: string;
      restaurants: string;
      destinations: string;
      experiences: string;
    };
    tables: {
      orderRef: string;
      guest: string;
      item: string;
      amountUsd: string;
      bookingStatus: string;
      name: string;
      email: string;
      language: string;
      currency: string;
      role: string;
    };
    actions: {
      editBtn: string;
      cancelEditBtn: string;
      saveChangesBtn: string;
      deleteBtn: string;
      confirmDeleteBtn: string;
      cancelBtn: string;
      setupWebhookBtn: string;
      settingUpWebhookBtn: string;
      checkStatusBtn: string;
    };
    statuses: {
      partner: Record<'new' | 'reviewing' | 'approved' | 'archived', string>;
      inquiry: Record<'open' | 'in_progress' | 'resolved', string>;
    };
    forms: {
      hotelName: string;
      city: string;
      country: string;
      categoryUsd: string;
      addHotel: string;
      updateHotelBtn: string;
      restName: string;
      cuisine: string;
      addRest: string;
      updateRestBtn: string;
      destName: string;
      region: string;
      category: string;
      addDest: string;
      updateDestBtn: string;
      expTitleLabel: string;
      expCategoryLabel: string;
      expEstimateLabel: string;
      addExpBtn: string;
      updateExpBtn: string;
      noExperiences: string;
      emptyListNotice: string;
      authorName: string;
      originCity: string;
      travelContextLabel: string;
      quoteLabel: string;
      addQuote: string;
      updateQuoteBtn: string;
      publishedLabel: string;
      publishBtn: string;
      unpublishBtn: string;
      yesLabel: string;
      noLabel: string;
      noPartners: string;
      noInquiries: string;
      noBookings: string;
      channelsTitle: string;
      telegramUrlLabel: string;
      businessEmailLabel: string;
      supportEmailLabel: string;
      partnersEmailLabel: string;
      saveChannelsBtn: string;
      ratingLabel: string;
      priceCategoryLabel: string;
      averagePriceUsdLabel: string;
      atmosphereLabel: string;
      shortDescLabel: string;
      fullDescLabel: string;
      imageUrlLabel: string;
      amenitiesCsvLabel: string;
      seatingCsvLabel: string;
      taglineLabel: string;
      summaryLabel: string;
      editorialBodyLabel: string;
      bestSeasonLabel: string;
      highlightsCsvLabel: string;
      searchBookingsPlaceholder: string;
      filterAllStatuses: string;
      bookingDetailsGuests: string;
      bookingDetailsRooms: string;
      bookingDetailsOption: string;
      bookingDetailsRequests: string;
      bookingDetailsDates: string;
      passwordSectionTitle: string;
      currentPasswordLabel: string;
      newPasswordLabel: string;
      updatePasswordBtn: string;
      passwordUpdatedNotice: string;
      envManagedNote: string;
      telegramSectionTitle: string;
      telegramStatusReady: string;
      telegramStatusMissingToken: string;
      telegramRecommendedUrl: string;
      telegramBotTokenLabel: string;
      telegramWebhookSecretLabel: string;
      configuredLabel: string;
      missingLabel: string;
      webhookRegisteredNotice: string;
    };
  };
  errors: {
    boundaryTitle: string;
    boundaryBody: string;
    returnHome: string;
    authRequired: string;
    signInGeneric: string;
    invalidDateRange: string;
    notFoundTitle: string;
    notFoundBody: string;
    saveFailed: string;
  };
  labels: {
    sampleNotice: string;
    sampleHotelBadge: string;
    sampleRestaurantBadge: string;
    requestOnlyNotice: string;
    displayVsSettlementNotice: string;
    indicativeRateNote: string;
    perNight: string;
    perGuest: string;
    fromPrice: string;
    searchPlaceholder: string;
    checkIn: string;
    checkOut: string;
    date: string;
    time: string;
    guests: string;
    rooms: string;
    category: string;
    allCategories: string;
    cuisine: string;
    priceRange: string;
    rating: string;
    amenities: string;
    roomType: string;
    seatingOption: string;
    specialRequests: string;
    guestName: string;
    submitBookingRequest: string;
    submitting: string;
    signInToBook: string;
    viewDetails: string;
    backToList: string;
    bookingSuccessTitle: string;
    bookingSuccessBody: string;
    cancelBooking: string;
    status: string;
    orderReference: string;
  };
  statuses: {
    pending: string;
    confirmed: string;
    cancelled: string;
    completed: string;
  };
  pages: {
    aboutTitle: string;
    aboutSubtitle: string;
    hotelsTitle: string;
    hotelsSubtitle: string;
    restaurantsTitle: string;
    restaurantsSubtitle: string;
    destinationsTitle: string;
    destinationsSubtitle: string;
    experiencesTitle: string;
    experiencesSubtitle: string;
    whyTitle: string;
    whySubtitle: string;
    partnersTitle: string;
    partnersSubtitle: string;
    contactTitle: string;
    contactSubtitle: string;
    faqTitle: string;
    faqSubtitle: string;
    accountTitle: string;
    accountSubtitle: string;
  };
  footer: {
    description: string;
    platformHeading: string;
    companyHeading: string;
    conciergeHeading: string;
    rightsNote: string;
    developmentNotice: string;
  };
}

const en: TranslationDictionary = {
  seo: {
    '/': {
      title: 'VELLIONA — A World, Beautifully Yours.',
      description:
        'Discover exceptional hotels, remarkable dining, curated destinations, and bespoke international travel experiences with VELLIONA.',
    },
    '/about': {
      title: 'About VELLIONA — Vision, Mission & Hospitality Philosophy',
      description:
        'Learn about VELLIONA’s vision, values, and commitment to connecting international travelers with curated global hospitality.',
    },
    '/hotels': {
      title: 'International Hotels — VELLIONA',
      description:
        'Explore curated hotels and submit accommodation requests across Europe, Asia, and the Middle East.',
    },
    '/restaurants': {
      title: 'International Dining — VELLIONA',
      description:
        'Discover notable dining rooms and submit international restaurant reservation requests through VELLIONA.',
    },
    '/destinations': {
      title: 'Global Destinations — VELLIONA',
      description:
        'Editorial destination dossiers organized by culture, coastline, heritage, and nature.',
    },
    '/experiences': {
      title: 'Bespoke Travel Services — VELLIONA',
      description:
        'Private airport transfers, chauffeured mobility, guided cultural access, and personalized itinerary planning.',
    },
    '/why-velliona': {
      title: 'Why VELLIONA — International Travel Platform',
      description:
        'Multilingual accessibility, structured reservation requests, and concierge assistance in one global platform.',
    },
    '/partners': {
      title: 'Hospitality Partnerships — VELLIONA',
      description:
        'Partner with VELLIONA as a hotel, restaurant, travel agency, or regional hospitality provider.',
    },
    '/contact': {
      title: 'Contact & Concierge Support — VELLIONA',
      description:
        'Contact VELLIONA customer support, partnership inquiries, or connect directly on Telegram.',
    },
    '/faq': {
      title: 'Frequently Asked Questions — VELLIONA',
      description:
        'Answers regarding booking requests, indicative currencies, and international traveler accounts.',
    },
    '/account': {
      title: 'Traveler Account — VELLIONA',
      description: 'Manage your VELLIONA profile, preferences, and booking requests.',
    },
    '/admin': {
      title: 'Administration — VELLIONA',
      description: 'Protected VELLIONA platform administration dashboard.',
    },
  },
  nav: {
    home: 'Home',
    hotels: 'Hotels',
    restaurants: 'Restaurants',
    destinations: 'Destinations',
    experiences: 'Experiences',
    about: 'About',
    whyVelliona: 'Why VELLIONA',
    partners: 'Partners',
    contact: 'Contact',
    faq: 'FAQ',
    account: 'Account',
    admin: 'Admin',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    telegramCta: 'Contact us on Telegram',
    more: 'Company',
    languageLabel: 'Language',
    currencyLabel: 'Display Currency',
    languageCurrencyAria: 'Language and Currency',
    primaryNavAria: 'Primary Navigation',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
  },
  currencies: {
    USD: 'US Dollar',
    EUR: 'Euro',
    GBP: 'British Pound',
    AED: 'UAE Dirham',
    UZS: 'Uzbekistani Som',
    CNY: 'Chinese Yuan',
    JPY: 'Japanese Yen',
  },
  hero: {
    headline: 'Discover the World. Experience More.',
    supportingText:
      'Your gateway to exceptional stays, remarkable dining and unforgettable travel experiences around the world.',
    primaryCta: 'Explore VELLIONA',
    secondaryCta: 'Discover Our Services',
    imageAlt: 'VELLIONA Mediterranean coastal architectural hotel at twilight',
  },
  home: {
    introKicker: 'International Travel & Lifestyle Platform',
    introTitle: 'Curated hospitality across borders, unified in one architectural platform.',
    introBody:
      'VELLIONA connects discerning international travelers with distinctive hotels, notable dining rooms, destination dossiers, and personalized travel services.',
    statLanguagesCount: '7',
    statLanguagesLabel: 'Complete Interface Languages',
    statCurrenciesCount: '7',
    statCurrenciesLabel: 'International Display Currencies',
    statChannelValue: 'Direct',
    statChannelLabel: 'Web & Telegram Concierge Channel',
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Thoughtfully organized travel capabilities designed for global clarity.',
    serviceItems: [
      {
        num: '01.',
        title: 'Curated Stays',
        desc: 'Architectural sanctuaries, urban flagships, and coastal resorts organized for seamless stay requests.',
        path: '/hotels',
      },
      {
        num: '02.',
        title: 'Fine Dining',
        desc: 'Notable international dining rooms with seating preferences and clear reservation request tracking.',
        path: '/restaurants',
      },
      {
        num: '03.',
        title: 'Destination Dossiers',
        desc: 'Regional travel briefs covering seasonal pacing, cultural institutions, and local logistics.',
        path: '/destinations',
      },
      {
        num: '04.',
        title: 'Bespoke Assistance',
        desc: 'Airport arrivals, private ground mobility, guided cultural tours, and personal itinerary planning.',
        path: '/experiences',
      },
    ],
    destinationsTitle: 'Featured Destinations',
    destinationsSubtitle: 'Editorial city and coastal dossiers prepared for intentional journeys.',
    hotelsTitle: 'Exceptional Hotels',
    hotelsSubtitle: 'Architectural sanctuaries and urban flagships curated in our live catalog.',
    restaurantsTitle: 'Restaurant Experiences',
    restaurantsSubtitle: 'Selected culinary rooms across major international capitals.',
    whyTitle: 'Why Choose VELLIONA',
    whySubtitle: 'Built around multilingual clarity, transparent request workflows, and attentive human assistance.',
    whyItems: [
      {
        title: 'International Accessibility',
        desc: 'Complete 7-language global support (EN, RU, UZ, ES, FR, AR, ZH) with localized date and number formatting.',
      },
      {
        title: 'Honest Request Clarity',
        desc: 'Clear distinction between sample listings, pending booking requests, and confirmed reservations.',
      },
      {
        title: 'Unified Itinerary Space',
        desc: 'Hotels, dining requests, and private transfers tracked inside a single traveler account.',
      },
      {
        title: 'Direct Concierge Reach',
        desc: 'Human support through structured web inquiries and our direct Telegram concierge channel.',
      },
    ],
    howTitle: 'How It Works',
    howSubtitle: 'A structured three-stage reservation request flow with clear status visibility.',
    howSteps: [
      {
        step: '01',
        title: 'Explore Curated Options',
        body: 'Filter sample hotels, dining rooms, destinations, and travel services in your preferred language and display currency.',
      },
      {
        step: '02',
        title: 'Submit a Booking Request',
        body: 'Specify dates, party size, room or seating preferences. Requests are recorded immediately in Pending status without premature charges.',
      },
      {
        step: '03',
        title: 'Track Status & Concierge Coordination',
        body: 'Follow status updates from Pending to Confirmed or Completed in your Traveler Account or reach our desk via Telegram.',
      },
    ],
    testimonialsTitle: 'Traveler Perspectives',
    testimonialsNotice: 'Demonstration Content — Illustrative perspectives managed through the platform catalog.',
    partnerKicker: 'Hospitality Network',
    partnerTitle: 'Partner with VELLIONA',
    partnerBody:
      'We welcome dialogue with independent hotels, fine dining establishments, regional destination specialists, and hospitality groups.',
    partnerCta: 'Submit Partnership Inquiry',
    finalTitle: 'Begin your next itinerary with clarity.',
    finalBody:
      'Explore curated destinations online or reach our concierge desk directly through our official Telegram channel.',
    exploreHotelsBtn: 'Explore Hotels',
    viewAll: 'View Collection',
    exploreGuide: 'Read Dossier',
    catalogEmptyNotice: 'No published listings are currently in this section. Curators can publish entries from the Operations Console.',
  },
  about: {
    whoKicker: '01. Who We Are',
    whoTitle: 'An international hospitality platform in deliberate development.',
    whoP1: 'VELLIONA is designed as a single, calm point of access connecting international travelers with architectural accommodations, notable dining establishments, destination dossiers, and personal travel logistics.',
    whoP2: 'Rather than overwhelming visitors with cluttered comparison tables or unverified urgency prompts, VELLIONA brings clarity, multilingual accessibility, and structured human coordination to global travel planning.',
    whoImageAlt: 'VELLIONA editorial sanctuary architecture',
    missionKicker: '02. Our Mission',
    missionTitle: 'Simplify international travel access without compromising taste.',
    missionBody:
      'Our mission is to unify stay discovery, dining reservations, destination knowledge, and concierge coordination inside one cohesive platform accessible across seven essential international languages.',
    visionKicker: '03. Our Vision',
    visionTitle: 'Trusted hospitality connections across continents.',
    visionBody:
      'We are building toward an international ecosystem where verified properties, regional culinary hosts, and travelers communicate cleanly across borders, currencies, and service standards.',
    valuesKicker: '04. Our Values',
    valuesTitle: 'Principles guiding our platform design',
    valuesList: [
      {
        title: 'Transparency First',
        body: 'Sample listings, indicative currencies, and request-only states are always clearly labeled rather than disguised as live guarantees.',
      },
      {
        title: 'Global Respect',
        body: 'True internationalization means complete native translations, accurate regional formatting, and culturally grounded destination storytelling.',
      },
      {
        title: 'Measured Restraint',
        body: 'We remove visual noise, aggressive popups, and fabricated urgency so travelers can make thoughtful decisions.',
      },
    ],
    approachKicker: '05. Our Approach to Travel',
    approachTitle: 'Every journey connects place, stay, and table.',
    approachBody:
      'Travel rarely happens in isolated silos. A coastal stay pairs naturally with ground transfers, local culinary discovery, and seasonal destination context. VELLIONA structures these elements together.',
    approachImageAlt: 'Private arrival vehicle outside heritage courtyard',
    commitmentKicker: '06. Our Commitment to Customers',
    commitmentBody:
      'We commit to protecting traveler privacy, collecting no unrequested payment card details, and keeping every booking request traceable from submission to resolution.',
  },
  whyPage: {
    pillars: [
      {
        num: '01.',
        title: 'International Accessibility',
        body: 'Built from inception for cross-border travelers, with localized date and currency formatting and full support across seven widely spoken global languages.',
      },
      {
        num: '02.',
        title: 'Convenient Booking Experience',
        body: 'Unified search and request workflows across stays, dining, and bespoke ground services without fragmented accounts or cluttered interfaces.',
      },
      {
        num: '03.',
        title: 'Carefully Organized Travel Options',
        body: 'Curated editorial presentation prioritizing architectural context, seasonal suitability, and clear property and dining details.',
      },
      {
        num: '04.',
        title: 'Transparent Request Architecture',
        body: 'Every booking request clearly displays its current status (Pending, Confirmed, Cancelled, Completed) without misleading instant-availability claims prior to supplier integration.',
      },
      {
        num: '05.',
        title: 'Personalized Assistance',
        body: 'Dedicated web inquiry routing combined with one-click access to our official Telegram channel for traveler coordination.',
      },
      {
        num: '06.',
        title: 'Privacy-Conscious Account Controls',
        body: 'Traveler profiles isolate personal details strictly to the account owner, and payment card numbers are never collected or stored by VELLIONA.',
      },
    ],
    ctaTitle: 'Experience the platform firsthand',
    ctaBody:
      'Explore sample properties and dining rooms or speak with our concierge desk on Telegram.',
    exploreHotels: 'Explore Hotels',
  },
  hotelsPage: {
    destinationLabel: 'Destination or Property',
    maxRateLabel: 'Max Indicative Rate',
    emptyTitle: 'No properties match your current filters.',
    emptyBody:
      'Adjust your destination query, category, or price threshold to view available stays.',
    catalogEmptyTitle: 'No hotels published yet.',
    catalogEmptyBody: 'Published properties from the VELLIONA database will appear here automatically.',
    resetFilters: 'Reset Filters',
    sampleCategoriesTitle: 'Sample Categories',
    guestImpressionsTitle: 'Sample Guest Impressions',
    guestImpressionsNotice:
      'Demonstration content — verified guest reviews activate upon live supplier launch.',
    sampleReviewQuote:
      '“Calm architectural proportions, thoughtful arrival coordination, and transparent communication throughout our stay request.” — Sample Traveler Note',
    policiesTitle: 'Stay Policies & Booking Conditions',
    checkInOutLabel: 'Standard Check-in / Check-out',
    checkInOutValue: 'Check-in from 15:00 · Check-out until 12:00 (subject to property confirmation)',
    cancellationLabel: 'Request Cancellation',
    cancellationValue: 'Pending booking requests may be cancelled directly from your Traveler Account prior to confirmation.',
    bookingTermsLabel: 'Reservation Terms',
    bookingTermsValue: 'Submitting a request holds no immediate charge; final rates and room availability are confirmed upon partner verification.',
    sqmUnit: 'm²',
    maxGuestsPrefix: 'Max',
    maxGuestsSuffix: 'guests',
    indicativeEstimateNights: 'Indicative Estimate',
    nightsWord: 'nights',
    roomWord: 'room',
    settlementLinePrefix: 'Settlement currency: USD',
    guestNamePlaceholder: 'Full name',
    specialRequestsPlaceholder: 'Arrival time, bedding, airport transfer preferences...',
    guestNameError: 'Please enter the primary guest name.',
    submitError: 'Unable to submit booking request.',
  },
  restaurantsPage: {
    cityOrVenueLabel: 'City or Venue',
    atmosphereLabel: 'Atmosphere',
    hoursLabel: 'Dining Hours',
    menuHighlightsLabel: 'Menu & Culinary Focus',
    policiesLabel: 'Reservation Policy',
    sampleReviewsTitle: 'Sample Dining Reviews',
    sampleReviewsNotice:
      'Demonstration content — live diner reviews appear after restaurant partner onboarding.',
    sampleReviewQuote:
      '“Refined seasonal pacing, attentive table service, and effortless request tracking.” — Sample Diner Note',
    indicativeEstimateGuests: 'Indicative Dining Estimate',
    guestsWord: 'guests',
    specialRequestsPlaceholder: 'Dietary preferences, celebration notes...',
    emptyTitle: 'No restaurants match your current filters.',
    emptyBody: 'Adjust your city search, cuisine, or price tier to explore available dining rooms.',
    catalogEmptyTitle: 'No restaurants published yet.',
    catalogEmptyBody: 'Published dining venues from the VELLIONA database will appear here automatically.',
    resetFilters: 'Reset Filters',
  },
  destinationsPage: {
    allRegions: 'All Regions',
    filterByRegionAria: 'Filter by region',
    editorialDossier: 'Editorial Dossier',
    recommendedSeason: 'Recommended Season',
    curatedHighlights: 'Curated Highlights',
    requestBespoke: 'Request Bespoke Itinerary',
    sampleStaysIn: 'Stays in',
    sampleDiningIn: 'Dining in',
    emptyTitle: 'No destination guides match this region filter.',
    emptyBody: 'Select another region to view published destination dossiers.',
    catalogEmptyTitle: 'No destination guides published yet.',
    catalogEmptyBody: 'Published destination dossiers from the VELLIONA database will appear here automatically.',
    resetFilters: 'Show All Regions',
  },
  experiencesPage: {
    indicativeFrom: 'Indicative from',
    inquireBtn: 'Inquire',
    catalogEmptyNotice: 'No predefined experience packages are currently published. You can still submit a bespoke concierge request below.',
    generalConciergeOption: 'Bespoke Concierge Planning',
    formTitle: 'Request Bespoke Travel Service',
    formSubtitle:
      'Share your desired service, city, and dates. Inquiries are reviewed by our travel coordination desk.',
    serviceCategoryLabel: 'Service Category',
    fullNameLabel: 'Full Name',
    emailLabel: 'Email',
    destinationCityLabel: 'Destination City',
    destinationPlaceholder: 'e.g., Paris, Kyoto, Ravello',
    targetDateLabel: 'Target Date',
    itineraryDetailsLabel: 'Itinerary Details',
    itineraryPlaceholder:
      'Describe flight arrival details, party size, language preference, or special occasion notes...',
    submitBtn: 'Send Service Inquiry',
    successTitle: 'Service Inquiry Logged',
    referenceCodeLabel: 'Reference Code:',
    submitAnotherBtn: 'Submit Another Request',
    validationError:
      'Please provide your name, a valid email, and brief itinerary notes (10+ characters).',
    submitError: 'Failed to send experience inquiry.',
  },
  partnersPage: {
    kicker: 'Who We Collaborate With',
    heading: 'Built for discerning hospitality businesses worldwide.',
    partnerTypes: [
      'Independent Luxury & Boutique Hotels',
      'Fine Dining & Signature Culinary Venues',
      'International Travel Agencies & Concierges',
      'Regional Tourism & Cultural Experience Providers',
      'Hospitality Groups Seeking Multilingual Reach',
    ],
    deskTitle: 'Partnership Desk Contact',
    deskDesc: 'Direct partnership inquiries (configurable placeholder):',
    formTitle: 'Partner Registration Inquiry',
    formSubtitle:
      'Submit your organization details to begin partnership onboarding discussions with VELLIONA.',
    orgNameLabel: 'Organization / Property Name *',
    businessTypeLabel: 'Business Type *',
    businessTypes: {
      Hotel: 'Hotel',
      Restaurant: 'Restaurant',
      'Travel Agency': 'Travel Agency',
      'Tourism Provider': 'Tourism Provider',
      'Hospitality Group': 'Hospitality Group',
    },
    contactPersonLabel: 'Contact Person *',
    businessEmailLabel: 'Business Email *',
    countryLabel: 'Country *',
    cityLabel: 'City *',
    phoneLabel: 'Phone',
    websiteLabel: 'Website URL (Optional)',
    proposalLabel: 'Partnership Proposal *',
    proposalPlaceholder: 'Tell us about your property, dining room, or regional services...',
    validationError:
      'Please complete all required organization fields and include a short message (10+ characters).',
    submitError: 'Unable to submit partnership inquiry.',
    successTitle: 'Partnership Inquiry Received',
    successBodyPrefix: 'Thank you. Your inquiry reference is',
    submitAnotherBtn: 'Submit Another Inquiry',
  },
  contactPage: {
    channelsTitle: 'Communication Channels',
    channelsNote: 'Configurable channel placeholders during brand development stage:',
    businessInquiriesLabel: 'Business & General Inquiries',
    supportDeskLabel: 'Customer Support Desk',
    partnerInquiriesLabel: 'Partnership Inquiries',
    telegramTitle: 'Telegram Concierge',
    telegramDesc:
      'Connect with the official VELLIONA Telegram channel for travel assistance and inquiry follow-up.',
    liveChatTitle: 'Live Chat Architecture Ready',
    liveChatDesc:
      'Structured inquiry tickets are stored with unique reference codes and prepared for real-time live chat widget integration.',
    formTitle: 'Send a Support Inquiry',
    formSubtitle: 'All submitted fields are validated and saved directly to our support queue.',
    categoryLabel: 'Inquiry Category *',
    categories: {
      'General Support': 'General Support',
      'Hotel Concierge': 'Hotel Concierge',
      'Restaurant Reservation': 'Restaurant Reservation',
      'Bespoke Experience': 'Bespoke Experience',
      'Account & Billing': 'Account & Billing',
      Partnership: 'Partnership',
    },
    nameLabel: 'Name *',
    emailLabel: 'Email *',
    subjectLabel: 'Subject *',
    messageLabel: 'Message *',
    submitBtn: 'Submit Support Inquiry',
    successTitle: 'Inquiry Submitted',
    successBodyPrefix: 'Your support reference code is',
    sendAnotherBtn: 'Send Another Message',
    validationError:
      'Please fill out all fields and provide at least 10 characters in your message.',
    submitError: 'Unable to send support message.',
  },
  faqPage: {
    searchPlaceholder: 'Search questions, payments, cancellations, Telegram...',
    emptyMessage: 'No FAQ entries matched your search.',
    allCategory: 'All',
  },
  accountPage: {
    loadingText: 'Loading account...',
    signInPrompt:
      'Sign in securely with your Google account to manage your language and currency preferences, view booking requests, and track reservation statuses.',
    openAdminBtn: 'Open Admin Panel',
    profileTitle: 'Traveler Profile & Preferences',
    displayNameLabel: 'Display Name',
    phoneLabel: 'Phone Number (Optional)',
    countryLabel: 'Country / Residence',
    preferredLangLabel: 'Preferred Language',
    preferredCurrLabel: 'Preferred Display Currency',
    savedNotice: 'Preferences saved.',
    saveBtn: 'Save Preferences',
    savingBtn: 'Saving...',
    historyTitle: 'Booking Requests & History',
    newRequestBtn: 'New Request',
    loadingBookings: 'Loading booking history...',
    emptyBookings: 'You have not submitted any hotel or restaurant requests yet.',
    browseHotelsBtn: 'Browse Hotels',
    browseRestaurantsBtn: 'Browse Restaurants',
    guestsSuffix: 'guests',
    cancellingBtn: 'Cancelling...',
    bookingTypeLabels: {
      hotel: 'Hotel',
      restaurant: 'Restaurant',
      experience: 'Experience',
    },
  },
  adminPage: {
    kicker: 'Protected Administration',
    title: 'VELLIONA Operations Console',
    syncCatalogBtn: 'Sync Sample Catalog to Firestore',
    refreshBtn: 'Refresh',
    verifyingText: 'Verifying session...',
    restrictedTitle: 'Restricted Administration',
    restrictedBody:
      'Sign in with an authorized administrator account to access platform management.',
    accessDeniedTitle: 'Access Denied',
    accessDeniedBody: 'Administrative tools are restricted to verified platform administrators.',
    returnHomeBtn: 'Return Home',
    dismissBtn: 'Dismiss',
    syncingText: 'Synchronizing data...',
    loadErrorText: 'Unable to load administrative records.',
    syncSuccess: 'All collections and config synchronized to Cloud Firestore.',
    hotelSaved: 'Hotel record saved to Cloud Firestore.',
    restSaved: 'Restaurant record saved to Cloud Firestore.',
    destSaved: 'Destination guide saved to Cloud Firestore.',
    expSaved: 'Experience service saved to Cloud Firestore.',
    quoteSaved: 'Testimonial saved to Cloud Firestore.',
    configSaved: 'Configurable Telegram and contact channels updated.',
    itemDeleted: 'Record removed from Cloud Firestore.',
    validationError: 'Please check required field lengths and values before saving.',
    editModeHeading: 'Editing Selected Record',
    loginGate: {
      setupTitle: 'Initialize Administrator Access',
      setupSubtitle:
        'Create the administrator login and password for the VELLIONA Console. Credentials are stored hashed on the server.',
      loginTitle: 'Administrator Sign In',
      loginSubtitle:
        'Enter your administrator login and password to unlock platform operations.',
      usernameLabel: 'Administrator Login',
      usernamePlaceholder: 'e.g. velliona_admin',
      passwordLabel: 'Password (min. 8 characters)',
      confirmPasswordLabel: 'Confirm Password',
      setupSubmitBtn: 'Create Login & Enter Console',
      loginSubmitBtn: 'Unlock Admin Console',
      logoutAdminBtn: 'Lock Console',
      sessionLabel: 'Admin session',
      passwordMismatchError: 'Passwords do not match.',
      authLoadingText: 'Checking console security status...',
    },
    googleLink: {
      bannerTitle: 'Cloud Firestore Write Authorization Required',
      bannerBody:
        'You have unlocked the Admin Console. Link your authorized Google administrator account below so live database reads and writes succeed under Firestore security rules.',
      wrongAccountBody:
        'You are signed into Google with a non-admin account. Switch to the authorized administrator Google account to manage live database records.',
      connectedBadge: 'Firestore Admin Connected',
      connectBtn: 'Authorize Google Admin Session',
      signOutGoogleBtn: 'Switch Google Account',
    },
    sourceBadge: {
      firestore: 'Live Firestore',
      unavailable: 'Database Unavailable',
    },
    tabs: {
      overview: 'Overview',
      bookings: 'Bookings',
      hotels: 'Hotels',
      restaurants: 'Restaurants',
      destinations: 'Destinations',
      experiences: 'Experiences',
      partners: 'Partner Inquiries',
      inquiries: 'Support Tickets',
      testimonials: 'Testimonials',
      users: 'Users',
      config: 'Channels & Security',
    },
    metrics: {
      users: 'Registered Travelers',
      bookings: 'Total Booking Requests',
      pending: 'Pending Requests',
      partners: 'Partner Inquiries',
      tickets: 'Support Tickets',
      hotels: 'Hotels in Catalog',
      restaurants: 'Restaurants in Catalog',
      destinations: 'Destination Guides',
      experiences: 'Experience Services',
    },
    tables: {
      orderRef: 'Order Ref',
      guest: 'Guest',
      item: 'Item',
      amountUsd: 'Amount (USD)',
      bookingStatus: 'Booking Status',
      name: 'Name',
      email: 'Email',
      language: 'Language',
      currency: 'Currency',
      role: 'Role',
    },
    actions: {
      editBtn: 'Edit',
      cancelEditBtn: 'Cancel Edit',
      saveChangesBtn: 'Save Changes',
      deleteBtn: 'Delete',
      confirmDeleteBtn: 'Confirm Delete',
      cancelBtn: 'Cancel',
      setupWebhookBtn: 'Register Telegram Webhook',
      settingUpWebhookBtn: 'Registering...',
      checkStatusBtn: 'Check Bot Status',
    },
    statuses: {
      partner: {
        new: 'New',
        reviewing: 'Reviewing',
        approved: 'Approved',
        archived: 'Archived',
      },
      inquiry: {
        open: 'Open',
        in_progress: 'In Progress',
        resolved: 'Resolved',
      },
    },
    forms: {
      hotelName: 'Hotel Name',
      city: 'City',
      country: 'Country',
      categoryUsd: 'Category & USD',
      addHotel: 'Add Hotel',
      updateHotelBtn: 'Update Hotel',
      restName: 'Restaurant Name',
      cuisine: 'Cuisine',
      addRest: 'Add Restaurant',
      updateRestBtn: 'Update Restaurant',
      destName: 'Destination Name',
      region: 'Region',
      category: 'Category',
      addDest: 'Add Destination',
      updateDestBtn: 'Update Destination',
      expTitleLabel: 'Service Title',
      expCategoryLabel: 'Category',
      expEstimateLabel: 'Starting Estimate (USD)',
      addExpBtn: 'Add Experience',
      updateExpBtn: 'Update Experience',
      noExperiences: 'No bespoke experiences in catalog.',
      emptyListNotice: 'No records in the database yet. Use the form above to add the first entry.',
      authorName: 'Author Name',
      originCity: 'Origin City',
      travelContextLabel: 'Travel Context',
      quoteLabel: 'Quote (15+ chars)',
      addQuote: 'Add Testimonial',
      updateQuoteBtn: 'Update Testimonial',
      publishedLabel: 'Published',
      publishBtn: 'Publish',
      unpublishBtn: 'Unpublish',
      yesLabel: 'Yes',
      noLabel: 'No',
      noPartners: 'No partner inquiries submitted yet.',
      noInquiries: 'No customer inquiries submitted yet.',
      noBookings: 'No booking requests match the current filter.',
      channelsTitle: 'Configurable Brand Channels & Placeholders',
      telegramUrlLabel: 'TELEGRAM_BOT_URL',
      businessEmailLabel: 'Business Email Placeholder',
      supportEmailLabel: 'Support Email Placeholder',
      partnersEmailLabel: 'Partners Email Placeholder',
      saveChannelsBtn: 'Save Platform Channels',
      ratingLabel: 'Rating (1.0 - 5.0)',
      priceCategoryLabel: 'Price Tier',
      averagePriceUsdLabel: 'Avg. Price (USD)',
      atmosphereLabel: 'Atmosphere',
      shortDescLabel: 'Short Summary (10+ chars)',
      fullDescLabel: 'Full Description (20+ chars)',
      imageUrlLabel: 'Image URL',
      amenitiesCsvLabel: 'Amenities (comma-separated)',
      seatingCsvLabel: 'Seating Options (comma-separated)',
      taglineLabel: 'Tagline (6+ chars)',
      summaryLabel: 'Summary (15+ chars)',
      editorialBodyLabel: 'Editorial Body (30+ chars)',
      bestSeasonLabel: 'Best Season',
      highlightsCsvLabel: 'Highlights (comma-separated)',
      searchBookingsPlaceholder: 'Search order ref, guest, or item...',
      filterAllStatuses: 'All Statuses',
      bookingDetailsGuests: 'Guests',
      bookingDetailsRooms: 'Rooms',
      bookingDetailsOption: 'Selection',
      bookingDetailsRequests: 'Requests',
      bookingDetailsDates: 'Dates',
      passwordSectionTitle: 'Console Password Security',
      currentPasswordLabel: 'Current Password',
      newPasswordLabel: 'New Password (min. 8 characters)',
      updatePasswordBtn: 'Update Admin Password',
      passwordUpdatedNotice: 'Administrator password updated.',
      envManagedNote: 'Admin credentials are managed via server environment variables.',
      telegramSectionTitle: 'Telegram Bot & Webhook Integration',
      telegramStatusReady: 'Bot token configured on server.',
      telegramStatusMissingToken: 'TELEGRAM_BOT_TOKEN is not set in server environment.',
      telegramRecommendedUrl: 'Recommended Webhook URL',
      telegramBotTokenLabel: 'Bot Token',
      telegramWebhookSecretLabel: 'Webhook Secret',
      configuredLabel: 'Configured',
      missingLabel: 'Missing',
      webhookRegisteredNotice: 'Telegram webhook registered cleanly.',
    },
  },
  errors: {
    boundaryTitle: 'We encountered an unexpected interruption.',
    boundaryBody: 'Please reload the page or return to the home view to continue browsing.',
    returnHome: 'Return Home',
    authRequired: 'Authentication required to submit a booking request.',
    signInGeneric: 'Unable to sign in right now.',
    invalidDateRange: 'Check-out date must be after check-in date.',
    notFoundTitle: 'Requested Record Not Found',
    notFoundBody: 'The requested listing or guide is unavailable or has been unpublished.',
    saveFailed: 'Unable to save changes right now. Please try again.',
  },
  labels: {
    sampleNotice:
      'Sample Portfolio Listing — Availability and indicative rates below are illustrative examples until live supplier APIs are connected.',
    sampleHotelBadge: 'Sample Listing · Request Only',
    sampleRestaurantBadge: 'Sample Dining · Request Only',
    requestOnlyNotice:
      'Submitting this form creates a reservation request (Status: Pending) without any online payment.',
    displayVsSettlementNotice:
      'Display currency is shown for planning convenience using static reference multipliers. Reference currency is USD.',
    indicativeRateNote: 'Indicative reference display (non-live rate)',
    perNight: 'per night (indicative)',
    perGuest: 'per guest (indicative)',
    fromPrice: 'From',
    searchPlaceholder: 'Search city, property, or region...',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    date: 'Date',
    time: 'Preferred Time',
    guests: 'Guests',
    rooms: 'Rooms',
    category: 'Category',
    allCategories: 'All',
    cuisine: 'Cuisine',
    priceRange: 'Price Tier',
    rating: 'Minimum Rating',
    amenities: 'Amenities',
    roomType: 'Room Selection',
    seatingOption: 'Seating Preference',
    specialRequests: 'Special Requests & Travel Notes',
    guestName: 'Primary Guest Name',
    submitBookingRequest: 'Submit Booking Request',
    submitting: 'Submitting Request...',
    signInToBook: 'Sign In with Google to Submit Request',
    viewDetails: 'View Details',
    backToList: 'Back to Collection',
    bookingSuccessTitle: 'Booking Request Recorded',
    bookingSuccessBody:
      'Your request has been saved with Pending status. No online payment is required or collected.',
    cancelBooking: 'Cancel Request',
    status: 'Booking Status',
    orderReference: 'Order Reference',
  },
  statuses: {
    pending: 'Pending Request',
    confirmed: 'Confirmed',
    cancelled: 'Cancelled',
    completed: 'Completed',
  },
  pages: {
    aboutTitle: 'About VELLIONA',
    aboutSubtitle: 'An international hospitality technology brand built on architectural clarity and trust.',
    hotelsTitle: 'International Hotels',
    hotelsSubtitle: 'Explore curated stays across Europe, Asia, and the Middle East.',
    restaurantsTitle: 'International Dining',
    restaurantsSubtitle: 'Discover notable dining rooms and submit reservation requests worldwide.',
    destinationsTitle: 'Global Destinations',
    destinationsSubtitle: 'Regional guides organized by culture, coastline, heritage, and nature.',
    experiencesTitle: 'Bespoke Travel Services',
    experiencesSubtitle: 'Private transfers, guided cultural access, and tailored itinerary planning.',
    whyTitle: 'Why VELLIONA',
    whySubtitle: 'Designed for international travelers who value calm precision over clutter.',
    partnersTitle: 'Hospitality Partnerships',
    partnersSubtitle: 'Connect your hotel, restaurant, or destination service with an international audience.',
    contactTitle: 'Contact & Concierge Support',
    contactSubtitle: 'Reach our support desk online or connect directly via Telegram.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Clear answers regarding reservations, indicative currencies, and account controls.',
    accountTitle: 'Traveler Account',
    accountSubtitle: 'Manage your international preferences, personal profile, and booking requests.',
  },
  footer: {
    description:
      'An international travel and lifestyle booking platform uniting curated hotels, fine dining, destinations, and personalized travel services.',
    platformHeading: 'Platform',
    companyHeading: 'Company',
    conciergeHeading: 'Concierge & Channels',
    rightsNote: 'VELLIONA. International Hospitality Platform.',
    developmentNotice: 'All published listings and reservation requests are synchronized directly with our live database.',
  },
};

const ru: TranslationDictionary = {
  seo: {
    '/': {
      title: 'VELLIONA — A World, Beautifully Yours.',
      description:
        'Откройте для себя исключительные отели, изысканную гастрономию, тщательно отобранные направления и персональные путешествия по всему миру с VELLIONA.',
    },
    '/about': {
      title: 'О компании VELLIONA — Миссия, видение и философия гостеприимства',
      description:
        'Узнайте о видении, ценностях и подходе VELLIONA к организации международных путешествий и сервиса.',
    },
    '/hotels': {
      title: 'Международные отели — VELLIONA',
      description:
        'Изучите отобранные отели и отправляйте запросы на проживание в Европе, Азии и на Ближнем Востоке.',
    },
    '/restaurants': {
      title: 'Рестораны мира — VELLIONA',
      description:
        'Откройте знаковые рестораны и оформляйте запросы на бронирование столиков по всему миру через VELLIONA.',
    },
    '/destinations': {
      title: 'Мировые направления — VELLIONA',
      description:
        'Редакционные гиды по направлениям: культура, побережья, архитектурное наследие и природа.',
    },
    '/experiences': {
      title: 'Персональные тревел-сервисы — VELLIONA',
      description:
        'Частные трансферы из аэропорта, поездки с водителем, авторские экскурсии и индивидуальное планирование маршрутов.',
    },
    '/why-velliona': {
      title: 'Почему VELLIONA — Международная тревел-платформа',
      description:
        'Многоязычная доступность, прозрачные запросы на бронирование и консьерж-поддержка на одной платформе.',
    },
    '/partners': {
      title: 'Партнёрство в сфере гостеприимства — VELLIONA',
      description:
        'Станьте партнёром VELLIONA: отели, рестораны, туристические агентства и региональные провайдеры.',
    },
    '/contact': {
      title: 'Контакты и поддержка — VELLIONA',
      description:
        'Свяжитесь со службой поддержки VELLIONA, отделом партнёрств или через официальный канал Telegram.',
    },
    '/faq': {
      title: 'Часто задаваемые вопросы — VELLIONA',
      description:
        'Ответы о запросах на бронирование, ориентировочных валютах и управлении аккаунтом.',
    },
    '/account': {
      title: 'Кабинет путешественника — VELLIONA',
      description: 'Управляйте профилем VELLIONA, языковыми настройками и историей бронирований.',
    },
    '/admin': {
      title: 'Панель управления — VELLIONA',
      description: 'Защищённая панель администрирования платформы VELLIONA.',
    },
  },
  nav: {
    home: 'Главная',
    hotels: 'Отели',
    restaurants: 'Рестораны',
    destinations: 'Направления',
    experiences: 'Впечатления',
    about: 'О нас',
    whyVelliona: 'Почему VELLIONA',
    partners: 'Партнёрам',
    contact: 'Контакты',
    faq: 'Вопросы',
    account: 'Кабинет',
    admin: 'Админ',
    signIn: 'Войти',
    signOut: 'Выйти',
    telegramCta: 'Связаться в Telegram',
    more: 'Компания',
    languageLabel: 'Язык',
    currencyLabel: 'Валюта отображения',
    languageCurrencyAria: 'Выбор языка и валюты',
    primaryNavAria: 'Основная навигация',
    openMenuAria: 'Открыть меню навигации',
    closeMenuAria: 'Закрыть меню навигации',
  },
  currencies: {
    USD: 'Доллар США',
    EUR: 'Евро',
    GBP: 'Фунт стерлингов',
    AED: 'Дирхам ОАЭ',
    UZS: 'Узбекский сум',
    CNY: 'Китайский юань',
    JPY: 'Японская иена',
  },
  hero: {
    headline: 'Откройте мир. Почувствуйте больше.',
    supportingText:
      'Ваш проводник к исключительным отелям, выдающейся гастрономии и незабываемым путешествиям по всему миру.',
    primaryCta: 'Исследовать VELLIONA',
    secondaryCta: 'Наши сервисы',
    imageAlt: 'Прибрежный архитектурный отель VELLIONA на Средиземном море в сумерках',
  },
  home: {
    introKicker: 'Международная платформа путешествий и стиля жизни',
    introTitle: 'Отборное гостеприимство без границ в единой современной платформе.',
    introBody:
      'VELLIONA объединяет взыскательных международных путешественников с выдающимися отелями, знаковыми ресторанами, гидами по направлениям и персональными тревел-сервисами.',
    statLanguagesCount: '7',
    statLanguagesLabel: 'Полностью переведённых языков',
    statCurrenciesCount: '7',
    statCurrenciesLabel: 'Международных валют отображения',
    statChannelValue: 'Прямой',
    statChannelLabel: 'Веб-поддержка и консьерж в Telegram',
    servicesTitle: 'Наши сервисы',
    servicesSubtitle: 'Продуманные тревел-услуги для ясности на каждом этапе поездки.',
    serviceItems: [
      {
        num: '01.',
        title: 'Отобранные отели',
        desc: 'Архитектурные ретриты, городские флагманы и прибрежные курорты с удобным оформлением запросов на проживание.',
        path: '/hotels',
      },
      {
        num: '02.',
        title: 'Высокая гастрономия',
        desc: 'Знаковые рестораны мира с выбором посадки и прозрачным отслеживанием статуса запроса.',
        path: '/restaurants',
      },
      {
        num: '03.',
        title: 'Гиды по направлениям',
        desc: 'Региональные обзоры по сезонности, культурным маршрутам и деталям локальной логистики.',
        path: '/destinations',
      },
      {
        num: '04.',
        title: 'Персональное сопровождение',
        desc: 'Встреча в аэропорту, частный транспорт, индивидуальные экскурсии и планирование маршрутов.',
        path: '/experiences',
      },
    ],
    destinationsTitle: 'Избранные направления',
    destinationsSubtitle: 'Редакционные обзоры городов и побережий для осознанных маршрутов.',
    hotelsTitle: 'Исключительные отели',
    hotelsSubtitle: 'Архитектурные курорты и городские отели из актуального каталога платформы.',
    restaurantsTitle: 'Гастрономические впечатления',
    restaurantsSubtitle: 'Отобранные рестораны в ведущих мировых столицах.',
    whyTitle: 'Почему выбирают VELLIONA',
    whySubtitle: 'Многоязычность, прозрачный процесс запросов и внимательная человеческая поддержка.',
    whyItems: [
      {
        title: 'Международная доступность',
        desc: 'Полная поддержка 7 востребованных языков мира (EN, RU, UZ, ES, FR, AR, ZH) с локализованным форматом дат и чисел.',
      },
      {
        title: 'Прозрачность каждого запроса',
        desc: 'Чёткое разделение между демонстрационными примерами, запросами в ожидании и подтверждённым бронированием.',
      },
      {
        title: 'Единое пространство поездки',
        desc: 'Проживание, запросы в рестораны и индивидуальные трансферы собраны в одном личном кабинете.',
      },
      {
        title: 'Прямая связь с консьержем',
        desc: 'Поддержка через структурированные заявки на сайте и официальный Telegram-канал.',
      },
    ],
    howTitle: 'Как это работает',
    howSubtitle: 'Понятный трёхэтапный процесс оформления запроса с отслеживанием статуса.',
    howSteps: [
      {
        step: '01',
        title: 'Изучите отобранные предложения',
        body: 'Фильтруйте примеры отелей, ресторанов, направлений и сервисов на удобном для вас языке и в выбранной валюте.',
      },
      {
        step: '02',
        title: 'Отправьте запрос на бронирование',
        body: 'Укажите даты, количество гостей и предпочтения по номеру или столику. Запрос сохраняется со статусом «В ожидании» без списания средств.',
      },
      {
        step: '03',
        title: 'Отслеживайте статус и связь с консьержем',
        body: 'Следите за обновлением статуса в личном кабинете путешественника или свяжитесь с нами в Telegram.',
      },
    ],
    testimonialsTitle: 'Мнения путешественников',
    testimonialsNotice: 'Демонстрационный контент — примеры отзывов, управляемые через панель администратора.',
    partnerKicker: 'Сеть гостеприимства',
    partnerTitle: 'Партнёрство с VELLIONA',
    partnerBody:
      'Мы открыты к сотрудничеству с независимыми отелями, ресторанами высокой кухни, региональными экспертами и группами гостеприимства.',
    partnerCta: 'Отправить заявку партнёра',
    finalTitle: 'Начните следующее путешествие с ясности.',
    finalBody:
      'Изучайте направления на сайте или обратитесь к консьерж-службе через официальный канал Telegram.',
    exploreHotelsBtn: 'Выбрать отель',
    viewAll: 'Смотреть коллекцию',
    exploreGuide: 'Открыть обзор',
    catalogEmptyNotice: 'В этом разделе пока нет опубликованных объектов. Добавьте записи через панель администратора.',
  },
  about: {
    whoKicker: '01. Кто мы',
    whoTitle: 'Международная платформа гостеприимства в последовательном развитии.',
    whoP1: 'VELLIONA создаётся как единая, спокойная точка доступа, соединяющая международных путешественников с архитектурными отелями, выдающимися ресторанами, гидами по направлениям и персональной логистикой поездок.',
    whoP2: 'Вместо перегруженных таблиц сравнения и навязчивой срочности VELLIONA предлагает ясность, многоязычную доступность и внимательную координацию путешествий по всему миру.',
    whoImageAlt: 'Архитектура уединённого альпийского отеля VELLIONA',
    missionKicker: '02. Наша миссия',
    missionTitle: 'Упростить доступ к международным путешествиям, сохраняя безупречный вкус.',
    missionBody:
      'Наша миссия — объединить поиск отелей, бронирование ресторанов, знания о направлениях и консьерж-сопровождение на единой платформе на 7 ключевых международных языках.',
    visionKicker: '03. Наше видение',
    visionTitle: 'Надёжные связи в индустрии гостеприимства между континентами.',
    visionBody:
      'Мы формируем международную экосистему, в которой проверенные объекты размещения, гастрономические проекты и путешественники взаимодействуют без барьеров языка и границ.',
    valuesKicker: '04. Наши ценности',
    valuesTitle: 'Принципы, определяющие архитектуру платформы',
    valuesList: [
      {
        title: 'Прозрачность прежде всего',
        body: 'Образцы предложений, справочные курсы валют и статусы запросов всегда обозначены открыто и никогда не выдаются за мгновенную квоту.',
      },
      {
        title: 'Уважение к международной аудитории',
        body: 'Подлинная локализация — это грамотный перевод каждого раздела, корректное форматирование дат и уважение к культуре каждого региона.',
      },
      {
        title: 'Осознанная сдержанность',
        body: 'Мы исключаем визуальный шум, навязчивые всплывающие окна и искусственную спешку ради взвешенных решений.',
      },
    ],
    approachKicker: '05. Наш подход к путешествиям',
    approachTitle: 'Каждое путешествие соединяет место, проживание и гастрономию.',
    approachBody:
      'Поездка не состоит из разрозненных фрагментов. Отдых у моря органично дополняется частным трансфером, знакомством с кухней региона и пониманием сезона. VELLIONA объединяет эти элементы.',
    approachImageAlt: 'Представительский автомобиль у исторического входа в отель',
    commitmentKicker: '06. Обязательства перед клиентами',
    commitmentBody:
      'Мы бережно относимся к конфиденциальности путешественников, не запрашиваем данные банковских карт без подключённого провайдера и обеспечиваем полную прозрачность каждого запроса.',
  },
  whyPage: {
    pillars: [
      {
        num: '01.',
        title: 'Международная доступность',
        body: 'Создано с учётом потребностей путешественников из разных стран: локализованные форматы дат, валют и полный перевод на 7 основных языков мира.',
      },
      {
        num: '02.',
        title: 'Удобный опыт бронирования',
        body: 'Единый поиск и оформление запросов для отелей, ресторанов и трансферов без разрозненных кабинетов и перегруженных форм.',
      },
      {
        num: '03.',
        title: 'Тщательно структурированные предложения',
        body: 'Редакционная подача с фокусом на архитектуру, сезонность и понятные условия каждого объекта и заведения.',
      },
      {
        num: '04.',
        title: 'Прозрачная архитектура запросов',
        body: 'Каждый запрос чётко отображает текущий статус («В ожидании», «Подтверждено», «Отменено», «Завершено») без фиктивного подтверждения до интеграции поставщиков.',
      },
      {
        num: '05.',
        title: 'Персональная помощь',
        body: 'Обработка заявок на сайте дополнена мгновенным переходом в официальный Telegram-канал для оперативной связи.',
      },
      {
        num: '06.',
        title: 'Защита личных данных',
        body: 'Профили пользователей изолированы, а номера платёжных карт и коды CVV не собираются и не хранятся на серверах VELLIONA.',
      },
    ],
    ctaTitle: 'Познакомьтесь с платформой на практике',
    ctaBody:
      'Изучите демонстрационную коллекцию отелей и ресторанов или напишите нашему консьержу в Telegram.',
    exploreHotels: 'Перейти к отелям',
  },
  hotelsPage: {
    destinationLabel: 'Направление или отель',
    maxRateLabel: 'Макс. ориентировочный тариф',
    emptyTitle: 'По заданным фильтрам отели не найдены.',
    emptyBody:
      'Измените запрос по направлению, категорию или ценовой порог, чтобы увидеть доступные отели.',
    catalogEmptyTitle: 'Отели пока не добавлены.',
    catalogEmptyBody: 'Опубликованные отели из базы данных VELLIONA появятся в этом разделе автоматически.',
    resetFilters: 'Сбросить фильтры',
    sampleCategoriesTitle: 'Категории номеров',
    guestImpressionsTitle: 'Впечатления гостей (пример)',
    guestImpressionsNotice:
      'Демонстрационный контент — проверенные отзывы появятся после подключения отелей-поставщиков.',
    sampleReviewQuote:
      '«Спокойная архитектура, продуманная организация встречи и прозрачная коммуникация по запросу на проживание». — Образец отзыва путешественника',
    policiesTitle: 'Правила проживания и условия запроса',
    checkInOutLabel: 'Стандартный заезд и выезд',
    checkInOutValue: 'Заезд с 15:00 · Выезд до 12:00 (уточняется при подтверждении отелем)',
    cancellationLabel: 'Отмена запроса',
    cancellationValue: 'Запрос со статусом «В ожидании» можно отменить в кабинете путешественника до подтверждения.',
    bookingTermsLabel: 'Условия бронирования',
    bookingTermsValue: 'Отправка формы не списывает средства; итоговый тариф и наличие подтверждаются партнёром.',
    sqmUnit: 'м²',
    maxGuestsPrefix: 'До',
    maxGuestsSuffix: 'гостей',
    indicativeEstimateNights: 'Ориентировочный расчёт',
    nightsWord: 'ноч.',
    roomWord: 'номер',
    settlementLinePrefix: 'Базовая валюта расчёта: USD',
    guestNamePlaceholder: 'Имя и фамилия',
    specialRequestsPlaceholder: 'Время прибытия, тип кровати, пожелания по трансферу...',
    guestNameError: 'Пожалуйста, укажите имя основного гостя.',
    submitError: 'Не удалось отправить запрос на бронирование.',
  },
  restaurantsPage: {
    cityOrVenueLabel: 'Город или ресторан',
    atmosphereLabel: 'Атмосфера',
    hoursLabel: 'Часы работы',
    menuHighlightsLabel: 'Кухня и акценты меню',
    policiesLabel: 'Условия резервации',
    sampleReviewsTitle: 'Отзывы о ресторане (пример)',
    sampleReviewsNotice:
      'Демонстрационный контент — реальные отзывы гостей появятся после интеграции ресторанов.',
    sampleReviewQuote:
      '«Изящная сезонная подача, внимательный сервис у стола и удобное отслеживание заявки». — Образец отзыва гостя',
    indicativeEstimateGuests: 'Ориентировочный счёт',
    guestsWord: 'гост.',
    specialRequestsPlaceholder: 'Пищевые предпочтения, повод визита...',
    emptyTitle: 'По заданным фильтрам рестораны не найдены.',
    emptyBody: 'Измените город, тип кухни или ценовой уровень для просмотра доступных ресторанов.',
    catalogEmptyTitle: 'Рестораны пока не добавлены.',
    catalogEmptyBody: 'Опубликованные рестораны из базы данных VELLIONA появятся здесь автоматически.',
    resetFilters: 'Сбросить фильтры',
  },
  destinationsPage: {
    allRegions: 'Все регионы',
    filterByRegionAria: 'Фильтр по региону',
    editorialDossier: 'Редакционный гид',
    recommendedSeason: 'Рекомендуемый сезон',
    curatedHighlights: 'Ключевые рекомендации',
    requestBespoke: 'Запросить индивидуальный маршрут',
    sampleStaysIn: 'Отели:',
    sampleDiningIn: 'Рестораны:',
    emptyTitle: 'В выбранном регионе пока нет опубликованных гидов.',
    emptyBody: 'Выберите другой регион, чтобы просмотреть доступные направления.',
    catalogEmptyTitle: 'Направления пока не добавлены.',
    catalogEmptyBody: 'Опубликованные гиды по направлениям из базы данных появятся здесь автоматически.',
    resetFilters: 'Показать все регионы',
  },
  experiencesPage: {
    indicativeFrom: 'Ориентировочно от',
    inquireBtn: 'Запросить',
    catalogEmptyNotice: 'Готовые пакеты сервисов пока не опубликованы, но вы можете отправить индивидуальный запрос консьержу ниже.',
    generalConciergeOption: 'Индивидуальное планирование с консьержем',
    formTitle: 'Запрос персонального тревел-сервиса',
    formSubtitle:
      'Укажите интересующую услугу, город и даты. Заявки рассматриваются службой координации путешествий.',
    serviceCategoryLabel: 'Категория услуги',
    fullNameLabel: 'Полное имя',
    emailLabel: 'Электронная почта',
    destinationCityLabel: 'Город назначения',
    destinationPlaceholder: 'Например: Париж, Киото, Равелло',
    targetDateLabel: 'Желаемая дата',
    itineraryDetailsLabel: 'Детали маршрута',
    itineraryPlaceholder:
      'Укажите данные прилёта, количество гостей, предпочитаемый язык гида или особые пожелания...',
    submitBtn: 'Отправить запрос на услугу',
    successTitle: 'Запрос на услугу зарегистрирован',
    referenceCodeLabel: 'Код заявки:',
    submitAnotherBtn: 'Отправить ещё один запрос',
    validationError:
      'Пожалуйста, укажите имя, корректный email и описание запроса (от 10 символов).',
    submitError: 'Не удалось отправить запрос на услугу.',
  },
  partnersPage: {
    kicker: 'С кем мы работаем',
    heading: 'Платформа для ведущих представителей индустрии гостеприимства.',
    partnerTypes: [
      'Независимые премиальные и бутик-отели',
      'Рестораны высокой кухни и авторские проекты',
      'Международные туристические агентства и консьерж-бюро',
      'Региональные организаторы туров и культурных программ',
      'Гостиничные группы, заинтересованные в международной аудитории',
    ],
    deskTitle: 'Контакты отдела партнёрства',
    deskDesc: 'Почта для партнёрских обращений (настраиваемый адрес):',
    formTitle: 'Анкета партнёрской заявки',
    formSubtitle:
      'Оставьте сведения о вашей организации, чтобы начать диалог о подключении к VELLIONA.',
    orgNameLabel: 'Название организации / объекта *',
    businessTypeLabel: 'Тип бизнеса *',
    businessTypes: {
      Hotel: 'Отель',
      Restaurant: 'Ресторан',
      'Travel Agency': 'Туристическое агентство',
      'Tourism Provider': 'Туроператор / провайдер',
      'Hospitality Group': 'Гостиничная группа',
    },
    contactPersonLabel: 'Контактное лицо *',
    businessEmailLabel: 'Деловой Email *',
    countryLabel: 'Страна *',
    cityLabel: 'Город *',
    phoneLabel: 'Телефон',
    websiteLabel: 'Веб-сайт (необязательно)',
    proposalLabel: 'Предложение о сотрудничестве *',
    proposalPlaceholder: 'Расскажите о вашем отеле, ресторане или региональных услугах...',
    validationError:
      'Заполните обязательные поля организации и добавьте краткое сообщение (от 10 символов).',
    submitError: 'Не удалось отправить партнёрскую заявку.',
    successTitle: 'Партнёрская заявка получена',
    successBodyPrefix: 'Благодарим вас. Номер вашей заявки:',
    submitAnotherBtn: 'Отправить новую заявку',
  },
  contactPage: {
    channelsTitle: 'Каналы связи',
    channelsNote: 'Настраиваемые контактные адреса на этапе развития бренда:',
    businessInquiriesLabel: 'Деловые и общие вопросы',
    supportDeskLabel: 'Служба поддержки клиентов',
    partnerInquiriesLabel: 'Партнёрские запросы',
    telegramTitle: 'Консьерж в Telegram',
    telegramDesc:
      'Подключитесь к официальному каналу VELLIONA в Telegram для сопровождения поездок и консультаций.',
    liveChatTitle: 'Архитектура онлайн-чата готова',
    liveChatDesc:
      'Обращения сохраняются с уникальными номерами заявок и подготовлены к интеграции виджета живого чата.',
    formTitle: 'Отправить обращение в поддержку',
    formSubtitle: 'Все поля проверяются и сохраняются в очередь клиентской поддержки.',
    categoryLabel: 'Категория обращения *',
    categories: {
      'General Support': 'Общая поддержка',
      'Hotel Concierge': 'Отельный консьерж',
      'Restaurant Reservation': 'Резервация ресторанов',
      'Bespoke Experience': 'Персональные сервисы',
      'Account & Billing': 'Аккаунт и расчёты',
      Partnership: 'Партнёрство',
    },
    nameLabel: 'Имя *',
    emailLabel: 'Email *',
    subjectLabel: 'Тема *',
    messageLabel: 'Сообщение *',
    submitBtn: 'Отправить обращение',
    successTitle: 'Обращение отправлено',
    successBodyPrefix: 'Ваш регистрационный номер:',
    sendAnotherBtn: 'Написать ещё',
    validationError: 'Заполните все поля и введите сообщение длиной не менее 10 символов.',
    submitError: 'Не удалось отправить сообщение в поддержку.',
  },
  faqPage: {
    searchPlaceholder: 'Поиск по вопросам, оплате, отменам, Telegram...',
    emptyMessage: 'По вашему запросу ответы не найдены.',
    allCategory: 'Все',
  },
  accountPage: {
    loadingText: 'Загрузка аккаунта...',
    signInPrompt:
      'Войдите через защищённый аккаунт Google, чтобы управлять языком, валютой, профилем и историей запросов на бронирование.',
    openAdminBtn: 'Открыть админ-панель',
    profileTitle: 'Профиль и настройки путешественника',
    displayNameLabel: 'Отображаемое имя',
    phoneLabel: 'Номер телефона (необязательно)',
    countryLabel: 'Страна проживания',
    preferredLangLabel: 'Предпочитаемый язык',
    preferredCurrLabel: 'Валюта отображения',
    savedNotice: 'Настройки сохранены.',
    saveBtn: 'Сохранить настройки',
    savingBtn: 'Сохранение...',
    historyTitle: 'История и запросы на бронирование',
    newRequestBtn: 'Новый запрос',
    loadingBookings: 'Загрузка истории запросов...',
    emptyBookings: 'Вы ещё не отправляли запросов на отели или рестораны.',
    browseHotelsBtn: 'Выбрать отель',
    browseRestaurantsBtn: 'Выбрать ресторан',
    guestsSuffix: 'гост.',
    cancellingBtn: 'Отмена...',
    bookingTypeLabels: {
      hotel: 'Отель',
      restaurant: 'Ресторан',
      experience: 'Сервис',
    },
  },
  adminPage: {
    kicker: 'Защищённое администрирование',
    title: 'Операционная панель VELLIONA',
    syncCatalogBtn: 'Синхронизировать каталог в Firestore',
    refreshBtn: 'Обновить',
    verifyingText: 'Проверка сессии...',
    restrictedTitle: 'Ограниченный доступ',
    restrictedBody:
      'Войдите под учётной записью авторизованного администратора для управления платформой.',
    accessDeniedTitle: 'Доступ запрещён',
    accessDeniedBody: 'Инструменты управления доступны только подтверждённым администраторам.',
    returnHomeBtn: 'На главную',
    dismissBtn: 'Скрыть',
    syncingText: 'Синхронизация данных...',
    loadErrorText: 'Не удалось загрузить данные администратора.',
    syncSuccess: 'Все коллекции и настройки синхронизированы с Cloud Firestore.',
    hotelSaved: 'Отель сохранён в Cloud Firestore.',
    restSaved: 'Ресторан сохранён в Cloud Firestore.',
    destSaved: 'Направление сохранено в Cloud Firestore.',
    expSaved: 'Сервис впечатлений сохранён в Cloud Firestore.',
    quoteSaved: 'Отзыв сохранён в Cloud Firestore.',
    configSaved: 'Настройки Telegram и контактных каналов обновлены.',
    itemDeleted: 'Запись удалена из Cloud Firestore.',
    validationError: 'Проверьте обязательные поля и минимальную длину текста перед сохранением.',
    editModeHeading: 'Редактирование выбранной записи',
    loginGate: {
      setupTitle: 'Первичная настройка входа администратора',
      setupSubtitle:
        'Задайте логин и пароль администратора для панели управления VELLIONA. Пароль сохраняется на сервере в хешированном виде.',
      loginTitle: 'Вход в панель администратора',
      loginSubtitle:
        'Введите логин и пароль администратора для доступа к управлению платформой.',
      usernameLabel: 'Логин администратора',
      usernamePlaceholder: 'например, velliona_admin',
      passwordLabel: 'Пароль (от 8 символов)',
      confirmPasswordLabel: 'Подтвердите пароль',
      setupSubmitBtn: 'Создать доступ и войти',
      loginSubmitBtn: 'Войти в админ-панель',
      logoutAdminBtn: 'Выйти из панели',
      sessionLabel: 'Сессия администратора',
      passwordMismatchError: 'Пароли не совпадают.',
      authLoadingText: 'Проверка защиты панели управления...',
    },
    googleLink: {
      bannerTitle: 'Требуется авторизация записи в Cloud Firestore',
      bannerBody:
        'Вы вошли в панель администратора. Подключите авторизованный Google-аккаунт администратора ниже, чтобы чтение и запись в базу данных работали по правилам безопасности Firestore.',
      wrongAccountBody:
        'Вы вошли в Google под обычным аккаунтом. Переключитесь на авторизованный Google-аккаунт администратора для управления базой данных.',
      connectedBadge: 'Firestore Admin подключён',
      connectBtn: 'Подключить Google Admin-сессию',
      signOutGoogleBtn: 'Сменить Google-аккаунт',
    },
    sourceBadge: {
      firestore: 'База Firestore',
      unavailable: 'База недоступна',
    },
    tabs: {
      overview: 'Обзор',
      bookings: 'Бронирования',
      hotels: 'Отели',
      restaurants: 'Рестораны',
      destinations: 'Направления',
      experiences: 'Сервисы',
      partners: 'Заявки партнёров',
      inquiries: 'Обращения',
      testimonials: 'Отзывы',
      users: 'Пользователи',
      config: 'Каналы и защита',
    },
    metrics: {
      users: 'Зарегистрированные пользователи',
      bookings: 'Всего запросов на бронь',
      pending: 'Запросы в ожидании',
      partners: 'Партнёрские заявки',
      tickets: 'Обращения в поддержку',
      hotels: 'Отели в каталоге',
      restaurants: 'Рестораны в каталоге',
      destinations: 'Гиды по направлениям',
      experiences: 'Сервисы впечатлений',
    },
    tables: {
      orderRef: 'Номер заказа',
      guest: 'Гость',
      item: 'Объект',
      amountUsd: 'Сумма (USD)',
      bookingStatus: 'Статус брони',
      name: 'Имя',
      email: 'Email',
      language: 'Язык',
      currency: 'Валюта',
      role: 'Роль',
    },
    actions: {
      editBtn: 'Изменить',
      cancelEditBtn: 'Отменить правку',
      saveChangesBtn: 'Сохранить изменения',
      deleteBtn: 'Удалить',
      confirmDeleteBtn: 'Подтвердить удаление',
      cancelBtn: 'Отмена',
      setupWebhookBtn: 'Подключить Webhook Telegram',
      settingUpWebhookBtn: 'Подключение...',
      checkStatusBtn: 'Проверить статус бота',
    },
    statuses: {
      partner: {
        new: 'Новая',
        reviewing: 'На проверке',
        approved: 'Одобрена',
        archived: 'В архиве',
      },
      inquiry: {
        open: 'Открыто',
        in_progress: 'В работе',
        resolved: 'Решено',
      },
    },
    forms: {
      hotelName: 'Название отеля',
      city: 'Город',
      country: 'Страна',
      categoryUsd: 'Категория и USD',
      addHotel: 'Добавить отель',
      updateHotelBtn: 'Обновить отель',
      restName: 'Название ресторана',
      cuisine: 'Кухня',
      addRest: 'Добавить ресторан',
      updateRestBtn: 'Обновить ресторан',
      destName: 'Название направления',
      region: 'Регион',
      category: 'Категория',
      addDest: 'Добавить направление',
      updateDestBtn: 'Обновить направление',
      expTitleLabel: 'Название сервиса',
      expCategoryLabel: 'Категория',
      expEstimateLabel: 'Базовая оценка (USD)',
      addExpBtn: 'Добавить сервис',
      updateExpBtn: 'Обновить сервис',
      noExperiences: 'В каталоге пока нет сервисов впечатлений.',
      emptyListNotice: 'В базе данных пока нет записей. Добавьте первую запись через форму выше.',
      authorName: 'Имя автора',
      originCity: 'Город',
      travelContextLabel: 'Контекст поездки',
      quoteLabel: 'Цитата (от 15 символов)',
      addQuote: 'Добавить отзыв',
      updateQuoteBtn: 'Обновить отзыв',
      publishedLabel: 'Опубликовано',
      publishBtn: 'Опубликовать',
      unpublishBtn: 'Скрыть',
      yesLabel: 'Да',
      noLabel: 'Нет',
      noPartners: 'Партнёрских заявок пока нет.',
      noInquiries: 'Обращений клиентов пока нет.',
      noBookings: 'Бронирования по заданному фильтру не найдены.',
      channelsTitle: 'Настраиваемые каналы бренда и контакты',
      telegramUrlLabel: 'TELEGRAM_BOT_URL',
      businessEmailLabel: 'Деловой Email',
      supportEmailLabel: 'Email поддержки',
      partnersEmailLabel: 'Email для партнёров',
      saveChannelsBtn: 'Сохранить каналы',
      ratingLabel: 'Рейтинг (1.0 - 5.0)',
      priceCategoryLabel: 'Ценовой уровень',
      averagePriceUsdLabel: 'Средний чек (USD)',
      atmosphereLabel: 'Атмосфера',
      shortDescLabel: 'Краткое описание (от 10 симв.)',
      fullDescLabel: 'Полное описание (от 20 симв.)',
      imageUrlLabel: 'URL изображения',
      amenitiesCsvLabel: 'Удобства (через запятую)',
      seatingCsvLabel: 'Зоны посадки (через запятую)',
      taglineLabel: 'Подзаголовок (от 6 симв.)',
      summaryLabel: 'Краткая сводка (от 15 симв.)',
      editorialBodyLabel: 'Подробный гид (от 30 симв.)',
      bestSeasonLabel: 'Лучший сезон',
      highlightsCsvLabel: 'Ключевые детали (через запятую)',
      searchBookingsPlaceholder: 'Поиск по номеру, гостю или объекту...',
      filterAllStatuses: 'Все статусы',
      bookingDetailsGuests: 'Гости',
      bookingDetailsRooms: 'Номера',
      bookingDetailsOption: 'Выбор',
      bookingDetailsRequests: 'Пожелания',
      bookingDetailsDates: 'Даты',
      passwordSectionTitle: 'Пароль доступа в админ-панель',
      currentPasswordLabel: 'Текущий пароль',
      newPasswordLabel: 'Новый пароль (от 8 символов)',
      updatePasswordBtn: 'Обновить пароль администратора',
      passwordUpdatedNotice: 'Пароль администратора обновлён.',
      envManagedNote: 'Учётные данные администратора заданы через переменные окружения сервера.',
      telegramSectionTitle: 'Интеграция Telegram-бота и Webhook',
      telegramStatusReady: 'Токен бота настроен на сервере.',
      telegramStatusMissingToken: 'Переменная TELEGRAM_BOT_TOKEN не задана на сервере.',
      telegramRecommendedUrl: 'Рекомендуемый Webhook URL',
      telegramBotTokenLabel: 'Токен бота',
      telegramWebhookSecretLabel: 'Секрет Webhook',
      configuredLabel: 'Настроен',
      missingLabel: 'Отсутствует',
      webhookRegisteredNotice: 'Telegram webhook успешно зарегистрирован.',
    },
  },
  errors: {
    boundaryTitle: 'Произошёл непредвиденный сбой.',
    boundaryBody: 'Обновите страницу или вернитесь на главную страницу для продолжения работы.',
    returnHome: 'На главную',
    authRequired: 'Для отправки запроса на бронирование требуется вход в систему.',
    signInGeneric: 'Не удалось выполнить вход прямо сейчас.',
    invalidDateRange: 'Дата выезда должна быть позже даты заезда.',
    notFoundTitle: 'Запрашиваемый раздел не найден',
    notFoundBody: 'Выбранный объект или путеводитель недоступен либо снят с публикации.',
    saveFailed: 'Не удалось сохранить изменения. Попробуйте ещё раз.',
  },
  labels: {
    sampleNotice:
      'Демонстрационный каталог — наличие и ориентировочные цены указаны для ознакомления до подключения поставщиков.',
    sampleHotelBadge: 'Образец · Только запрос',
    sampleRestaurantBadge: 'Образец · Запрос столика',
    requestOnlyNotice:
      'Отправка формы создаёт запрос на бронирование (Статус: В ожидании) без онлайн-оплаты на сайте.',
    displayVsSettlementNotice:
      'Валюта отображения показана по статическому справочному курсу. Базовая валюта оценки — USD.',
    indicativeRateNote: 'Справочный курс отображения (не биржевой)',
    perNight: 'за ночь (ориентировочно)',
    perGuest: 'на гостя (ориентировочно)',
    fromPrice: 'От',
    searchPlaceholder: 'Поиск города, отеля или региона...',
    checkIn: 'Заезд',
    checkOut: 'Выезд',
    date: 'Дата',
    time: 'Желаемое время',
    guests: 'Гости',
    rooms: 'Номера',
    category: 'Категория',
    allCategories: 'Все',
    cuisine: 'Кухня',
    priceRange: 'Ценовой уровень',
    rating: 'Мин. рейтинг',
    amenities: 'Удобства',
    roomType: 'Выбор номера',
    seatingOption: 'Предпочтение по залу',
    specialRequests: 'Особые пожелания',
    guestName: 'Имя основного гостя',
    submitBookingRequest: 'Отправить запрос на бронь',
    submitting: 'Отправка запроса...',
    signInToBook: 'Войти через Google для отправки запроса',
    viewDetails: 'Подробнее',
    backToList: 'Назад к каталогу',
    bookingSuccessTitle: 'Запрос на бронирование сохранён',
    bookingSuccessBody: 'Ваш запрос сохранён со статусом «В ожидании». Онлайн-оплата не требуется.',
    cancelBooking: 'Отменить запрос',
    status: 'Статус бронирования',
    orderReference: 'Номер заказа',
  },
  statuses: {
    pending: 'В ожидании',
    confirmed: 'Подтверждено',
    cancelled: 'Отменено',
    completed: 'Завершено',
  },
  pages: {
    aboutTitle: 'О компании VELLIONA',
    aboutSubtitle: 'Международный бренд тревел-технологий, основанный на точности и доверии.',
    hotelsTitle: 'Международные отели',
    hotelsSubtitle: 'Изучите коллекцию отелей в Европе, Азии и на Ближнем Востоке.',
    restaurantsTitle: 'Рестораны мира',
    restaurantsSubtitle: 'Выбирайте выдающиеся рестораны и отправляйте запросы на резервацию.',
    destinationsTitle: 'Мировые направления',
    destinationsSubtitle: 'Путеводители по регионам, культуре, побережьям и природным маршрутам.',
    experiencesTitle: 'Персональные сервисы',
    experiencesSubtitle: 'Индивидуальные трансферы, экскурсии с гидом и планирование маршрутов.',
    whyTitle: 'Почему VELLIONA',
    whySubtitle: 'Создано для международных путешественников, ценящих спокойную точность.',
    partnersTitle: 'Партнёрство в индустрии гостеприимства',
    partnersSubtitle: 'Представьте ваш отель, ресторан или тревел-сервис международной аудитории.',
    contactTitle: 'Контакты и поддержка',
    contactSubtitle: 'Свяжитесь с нашей службой поддержки на сайте или через Telegram.',
    faqTitle: 'Часто задаваемые вопросы',
    faqSubtitle: 'Ответы о бронировании, ориентировочных валютах и управлении аккаунтом.',
    accountTitle: 'Кабинет путешественника',
    accountSubtitle: 'Управляйте языком, валютой, профилем и историей запросов.',
  },
  footer: {
    description:
      'Международная платформа бронирования путешествий и стиля жизни, объединяющая отели, рестораны, направления и персональные сервисы.',
    platformHeading: 'Платформа',
    companyHeading: 'Компания',
    conciergeHeading: 'Консьерж и каналы',
    rightsNote: 'VELLIONA. Международная платформа гостеприимства.',
    developmentNotice: 'Все опубликованные предложения и заявки синхронизируются напрямую с базой данных платформы.',
  },
};

const uz: TranslationDictionary = {
  seo: {
    '/': {
      title: 'VELLIONA — A World, Beautifully Yours.',
      description:
        'VELLIONA bilan dunyo bo‘ylab saralangan mehmonxonalar, nufuzli restoranlar, yo‘nalishlar va shaxsiy sayohat tajribalarini kashf eting.',
    },
    '/about': {
      title: 'VELLIONA haqida — Maqsad, qarash va mehmondo‘stlik falsafasi',
      description:
        'VELLIONA platformasining vazifasi, qadriyatlari va xalqaro sayohatchilar oldidagi mas’uliyati bilan tanishing.',
    },
    '/hotels': {
      title: 'Xalqaro mehmonxonalar — VELLIONA',
      description:
        'Yevropa, Osiyo va Yaqin Sharqdagi saralangan mehmonxonalarni ko‘ring va band qilish so‘rovini yuboring.',
    },
    '/restaurants': {
      title: 'Xalqaro restoranlar — VELLIONA',
      description:
        'Dunyo shaharlaridagi saralangan restoranlarni toping va VELLIONA orqali stol band qilish so‘rovini yuboring.',
    },
    '/destinations': {
      title: 'Jahon yo‘nalishlari — VELLIONA',
      description:
        'Madaniyat, sohil bo‘yi, me’moriy meros va tabiat bo‘yicha tahririy sayohat qo‘llanmalari.',
    },
    '/experiences': {
      title: 'Maxsus sayohat xizmatlari — VELLIONA',
      description:
        'Aeroport transferlari, shaxsiy haydovchi xizmati, gid bilan ekskursiyalar va individual marshrut rejalashtirish.',
    },
    '/why-velliona': {
      title: 'Nega VELLIONA — Xalqaro sayohat platformasi',
      description:
        'Ko‘p tilli qulaylik, shaffof so‘rov jarayoni va yagona platformada konsyerj ko‘magi.',
    },
    '/partners': {
      title: 'Mehmondo‘stlik hamkorligi — VELLIONA',
      description:
        'Mehmonxona, restoran, sayohat agentligi yoki mintaqaviy xizmat ko‘rsatuvchi sifatida VELLIONA bilan hamkorlik qiling.',
    },
    '/contact': {
      title: 'Aloqa va qo‘llab-quvvatlash — VELLIONA',
      description:
        'VELLIONA qo‘llab-quvvatlash xizmati, hamkorlik bo‘limi yoki rasmiy Telegram kanali orqali bog‘laning.',
    },
    '/faq': {
      title: 'Ko‘p beriladigan savollar — VELLIONA',
      description:
        'Band qilish so‘rovlari, taxminiy valyutalar va shaxsiy kabinet boshqaruvi bo‘yicha javoblar.',
    },
    '/account': {
      title: 'Sayohatchi kabineti — VELLIONA',
      description: 'VELLIONA profilingiz, til va valyuta sozlamalari hamda band qilish tarixini boshqaring.',
    },
    '/admin': {
      title: 'Boshqaruv paneli — VELLIONA',
      description: 'VELLIONA platformasining himoyalangan boshqaruv paneli.',
    },
  },
  nav: {
    home: 'Bosh sahifa',
    hotels: 'Mehmonxonalar',
    restaurants: 'Restoranlar',
    destinations: 'Yo‘nalishlar',
    experiences: 'Tajribalar',
    about: 'Biz haqimizda',
    whyVelliona: 'Nega VELLIONA',
    partners: 'Hamkorlar',
    contact: 'Aloqa',
    faq: 'Savollar',
    account: 'Kabinet',
    admin: 'Admin',
    signIn: 'Kirish',
    signOut: 'Chiqish',
    telegramCta: 'Telegram orqali bog‘lanish',
    more: 'Kompaniya',
    languageLabel: 'Til',
    currencyLabel: 'Ko‘rsatish valyutasi',
    languageCurrencyAria: 'Til va valyutani tanlash',
    primaryNavAria: 'Asosiy navigatsiya',
    openMenuAria: 'Navigatsiya menyusini ochish',
    closeMenuAria: 'Navigatsiya menyusini yopish',
  },
  currencies: {
    USD: 'AQSH dollari',
    EUR: 'Yevro',
    GBP: 'Britaniya funti',
    AED: 'BAA dirhami',
    UZS: 'O‘zbekiston so‘mi',
    CNY: 'Xitoy yuani',
    JPY: 'Yaponiya iyenasi',
  },
  hero: {
    headline: 'Dunyoni kashf eting. Ko‘proq his qiling.',
    supportingText:
      'Dunyo bo‘ylab ajoyib mehmonxonalar, betakror taomlar va unutilmas sayohat tajribalariga ishonchli yo‘lingiz.',
    primaryCta: 'VELLIONA ni kashf eting',
    secondaryCta: 'Xizmatlarimiz',
    imageAlt: 'Oqshom paytidagi O‘rta yer dengizi qoyasida joylashgan VELLIONA me’moriy mehmonxonasi',
  },
  home: {
    introKicker: 'Xalqaro sayohat va hayot tarzi platformasi',
    introTitle: 'Chegarasiz nafis mehmondo‘stlik yagona zamonaviy platformada.',
    introBody:
      'VELLIONA xalqaro sayohatchilarni saralangan mehmonxonalar, nufuzli restoranlar, yo‘nalish qo‘llanmalari va shaxsiy sayohat xizmatlari bilan bog‘laydi.',
    statLanguagesCount: '7',
    statLanguagesLabel: 'To‘liq tarjima qilingan interfeys tillari',
    statCurrenciesCount: '7',
    statCurrenciesLabel: 'Xalqaro ko‘rsatish valyutalari',
    statChannelValue: 'Bezosita',
    statChannelLabel: 'Veb va Telegram konsyerj kanali',
    servicesTitle: 'Bizning xizmatlar',
    servicesSubtitle: 'Sayohatning har bir bosqichida aniqlik va qulaylik uchun yaratilgan imkoniyatlar.',
    serviceItems: [
      {
        num: '01.',
        title: 'Saralangan mehmonxonalar',
        desc: 'Qulay band qilish so‘rovlari uchun tartiblangan me’moriy maskanlar, shahar mehmonxonalari va sohil kurortlari.',
        path: '/hotels',
      },
      {
        num: '02.',
        title: 'Nafis gastronomiya',
        desc: 'Joy tanlash imkoniyati va aniq so‘rov holati kuzatuviga ega xalqaro restoranlar.',
        path: '/restaurants',
      },
      {
        num: '03.',
        title: 'Yo‘nalish qo‘llanmalari',
        desc: 'Mavsumiylik, madaniy maskanlar va mahalliy logistika bo‘yicha mintaqaviy sharhlar.',
        path: '/destinations',
      },
      {
        num: '04.',
        title: 'Individual hamrohlik',
        desc: 'Aeroportda kutib olish, shaxsiy transport, madaniy ekskursiyalar va marshrut rejalashtirish.',
        path: '/experiences',
      },
    ],
    destinationsTitle: 'Tanlangan yo‘nalishlar',
    destinationsSubtitle: 'Mazmunli sayohatlar uchun shahar va sohil bo‘yicha tahririy qo‘llanmalar.',
    hotelsTitle: 'Alohida mehmonxonalar',
    hotelsSubtitle: 'Jonli katalogimizda chop etilgan me’moriy maskanlar va shahar mehmonxonalari.',
    restaurantsTitle: 'Restoran tajribalari',
    restaurantsSubtitle: 'Yirik xalqaro shaharlardagi saralangan gastronomik maskanlar.',
    whyTitle: 'Nega aynan VELLIONA',
    whySubtitle: 'Ko‘p tilli qulaylik, shaffof so‘rov jarayoni va e’tiborli ko‘mak.',
    whyItems: [
      {
        title: 'Xalqaro qulaylik',
        desc: 'Dunyoda keng qo‘llaniladigan 7 tilda (EN, RU, UZ, ES, FR, AR, ZH) to‘liq interfeys hamda mahalliy sana va son formatlari.',
      },
      {
        title: 'So‘rovlarda ochiq aniqlik',
        desc: 'Namunaviy takliflar, kutilayotgan so‘rovlar va tasdiqlangan band qilishlar o‘rtasida aniq farq.',
      },
      {
        title: 'Yagona sayohat makoni',
        desc: 'Mehmonxonalar, restoran so‘rovlari va shaxsiy transferlar bitta sayohatchi kabinetida kuzatiladi.',
      },
      {
        title: 'Konsyerj bilan tezkor aloqa',
        desc: 'Veb-so‘rovlar va rasmiy Telegram konsyerj kanali orqali insoniy ko‘mak.',
      },
    ],
    howTitle: 'Qanday ishlaydi',
    howSubtitle: 'Aniq holat kuzatuvi bilan uch bosqichli band qilish so‘rovi jarayoni.',
    howSteps: [
      {
        step: '01',
        title: 'Saralangan takliflarni ko‘ring',
        body: 'Mehmonxona, restoran, yo‘nalish va xizmat namunalarini o‘zingizga qulay til va valyutada saralang.',
      },
      {
        step: '02',
        title: 'Band qilish so‘rovini yuboring',
        body: 'Sanalar, mehmonlar soni va xona yoki stol bo‘yicha istaklaringizni kiriting. So‘rov mablag‘ yechilmasdan «Kutilmoqda» holatida saqlanadi.',
      },
      {
        step: '03',
        title: 'Holatni kuzating va konsyerj bilan bog‘laning',
        body: 'Kabinetda so‘rov holatini kuzating yoki qo‘shimcha kelishuv uchun Telegram orqali murojaat qiling.',
      },
    ],
    testimonialsTitle: 'Sayohatchilar fikrlari',
    testimonialsNotice: 'Namoyish kontenti — boshqaruv paneli orqali boshqariladigan namunaviy fikrlar.',
    partnerKicker: 'Mehmondo‘stlik tarmog‘i',
    partnerTitle: 'VELLIONA bilan hamkorlik',
    partnerBody:
      'Mustaqil mehmonxonalar, nufuzli restoranlar, mintaqaviy sayohat mutaxassislari va mehmondo‘stlik guruhlarini hamkorlikka taklif etamiz.',
    partnerCta: 'Hamkorlik so‘rovini yuborish',
    finalTitle: 'Keyingi sayohatingizni aniqlik bilan boshlang.',
    finalBody:
      'Yo‘nalishlarni veb-platformada ko‘ring yoki rasmiy Telegram kanalimiz orqali konsyerj bilan bog‘laning.',
    exploreHotelsBtn: 'Mehmonxonalarni ko‘rish',
    viewAll: 'To‘plamni ko‘rish',
    exploreGuide: 'Qo‘llanmani o‘qish',
    catalogEmptyNotice: 'Ushbu bo‘limda hozircha chop etilgan takliflar yo‘q. Yozuvlarni boshqaruv paneli orqali qo‘shish mumkin.',
  },
  about: {
    whoKicker: '01. Biz kimmiz',
    whoTitle: 'Izchil rivojlanayotgan xalqaro mehmondo‘stlik platformasi.',
    whoP1: 'VELLIONA xalqaro sayohatchilarni me’moriy mehmonxonalar, nufuzli restoranlar, yo‘nalish qo‘llanmalari va shaxsiy sayohat logistikasi bilan bog‘lovchi yagona va sokin maskan sifatida yaratilgan.',
    whoP2: 'Murakkab solishtiruv jadvallari va sun’iy shoshilish o‘rniga VELLIONA global sayohat rejalashtirishga aniqlik, ko‘p tilli qulaylik va tartibli muvofiqlashtirishni olib kiradi.',
    whoImageAlt: 'VELLIONA tog‘ maskani me’moriy interyeri',
    missionKicker: '02. Bizning vazifamiz',
    missionTitle: 'Did va sifatni yo‘qotmasdan xalqaro sayohatlarni soddalashtirish.',
    missionBody:
      'Bizning vazifamiz — turar joy izlash, restoran band qilish, yo‘nalish bilimlari va konsyerj ko‘magini 7 ta asosiy xalqaro tilda ishlaydigan yagona platformada birlashtirishdir.',
    visionKicker: '03. Bizning qarashimiz',
    visionTitle: 'Qit’alararo ishonchli mehmondo‘stlik aloqalari.',
    visionBody:
      'Biz tasdiqlangan maskanlar, mahalliy gastronomik mezbonlar va sayohatchilar til hamda chegara to‘siqlarisiz muloqot qiladigan xalqaro tizimni barpo etmoqdamiz.',
    valuesKicker: '04. Qadriyatlarimiz',
    valuesTitle: 'Platforma dizaynini belgilovchi tamoyillar',
    valuesList: [
      {
        title: 'Avvalo shaffoflik',
        body: 'Namuna ro‘yxatlar, ma’lumot uchun kurslar va faqat so‘rov holatlari har doim ochiq ko‘rsatiladi.',
      },
      {
        title: 'Global hurmat',
        body: 'Haqiqiy xalqarolik — har bir bo‘limning to‘liq tarjimasi, to‘g‘ri sana-son formati va madaniy mazmun demakdir.',
      },
      {
        title: 'O‘lchovli vazminlik',
        body: 'Sayohatchilar xotirjam qaror qabul qilishi uchun ortiqcha shovqin, chalg‘ituvchi oynalar va sun’iy bosimni olib tashlaymiz.',
      },
    ],
    approachKicker: '05. Sayohatga yondashuvimiz',
    approachTitle: 'Har bir safar manzil, turar joy va taomni bog‘laydi.',
    approachBody:
      'Sayohat alohida qismlardan iborat emas. Sohildagi dam olish shaxsiy transfer, mahalliy oshxona va mavsumiy tavsiyalar bilan uyg‘unlashadi. VELLIONA bularni birlashtiradi.',
    approachImageAlt: 'Tarixiy hovli darvozasi oldidagi shaxsiy kutib olish avtomobili',
    commitmentKicker: '06. Mijozlar oldidagi mas’uliyatimiz',
    commitmentBody:
      'Biz foydalanuvchi maxfiyligini himoya qilishga, provayder ulanmaguncha karta ma’lumotlarini yig‘maslikka va har bir so‘rovni oxirigacha shaffof kuzatishga sodiqmiz.',
  },
  whyPage: {
    pillars: [
      {
        num: '01.',
        title: 'Xalqaro qulaylik',
        body: 'Chegara bilmas sayohatchilar uchun yaratilgan: mahalliy sana va valyuta formatlari hamda 7 ta yetakchi jahon tilida to‘liq qo‘llab-quvvatlash.',
      },
      {
        num: '02.',
        title: 'Qulay band qilish jarayoni',
        body: 'Turar joy, restoran va transfer xizmatlari uchun ortiqcha murakkabliksiz yagona qidiruv va so‘rov tizimi.',
      },
      {
        num: '03.',
        title: 'Tartiblangan sayohat tanlovlari',
        body: 'Me’moriy muhit, mavsumiy moslik va aniq shartlarga urg‘u berilgan saralangan tahririy taqdimot.',
      },
      {
        num: '04.',
        title: 'Shaffof so‘rov arxitekturasi',
        body: 'Har bir band qilish so‘rovi o‘z holatini («Kutilmoqda», «Tasdiqlangan», «Bekor qilingan», «Yakunlangan») aniq ko‘rsatadi.',
      },
      {
        num: '05.',
        title: 'Shaxsiy yordam',
        body: 'Veb-murojaatlar tizimi va bir bosishda ochiladigan rasmiy Telegram konsyerj kanali.',
      },
      {
        num: '06.',
        title: 'Maxfiylikni asraydigan boshqaruv',
        body: 'Shaxsiy ma’lumotlar faqat hisob egasi uchun ochiq, bank karta raqamlari va CVV kodlari esa hech qachon saqlanmaydi.',
      },
    ],
    ctaTitle: 'Platformani amalda sinab ko‘ring',
    ctaBody:
      'Namunaviy mehmonxona va restoranlarni ko‘zdan kechiring yoki Telegram orqali konsyerj bilan bog‘laning.',
    exploreHotels: 'Mehmonxonalarni ko‘rish',
  },
  hotelsPage: {
    destinationLabel: 'Manzil yoki mehmonxona',
    maxRateLabel: 'Maks. taxminiy narx',
    emptyTitle: 'Tanlangan filtrlarga mos mehmonxonalar topilmadi.',
    emptyBody:
      'Mavjud takliflarni ko‘rish uchun qidiruv so‘zini, toifani yoki narx chegarasini o‘zgartiring.',
    catalogEmptyTitle: 'Mehmonxonalar hali qo‘shilmagan.',
    catalogEmptyBody: 'VELLIONA bazasida chop etilgan mehmonxonalar bu yerda avtomatik ko‘rinadi.',
    resetFilters: 'Filtrlarni tiklash',
    sampleCategoriesTitle: 'Namuna toifalari',
    guestImpressionsTitle: 'Mehmonlar taassuroti (namuna)',
    guestImpressionsNotice:
      'Namoyish kontenti — tasdiqlangan mehmon sharhlari jonli ta’minotchilar ulangach faollashadi.',
    sampleReviewQuote:
      '«Sokin me’moriy uyg‘unlik, kutib olishni puxta tashkil etish va so‘rov davomida aniq muloqot.» — Namuna sayohatchi izohi',
    policiesTitle: 'Turar joy qoidalari va band qilish shartlari',
    checkInOutLabel: 'Standart kirish va chiqish vaqti',
    checkInOutValue: 'Kirish 15:00 dan · Chiqish 12:00 gacha (mehmonxona tasdig‘iga bog‘liq)',
    cancellationLabel: 'So‘rovni bekor qilish',
    cancellationValue: '«Kutilmoqda» holatidagi so‘rovlarni tasdiqlashdan oldin Sayohatchi kabinetida bekor qilish mumkin.',
    bookingTermsLabel: 'Band qilish shartlari',
    bookingTermsValue: 'So‘rov yuborilganda mablag‘ yechilmaydi; yakuniy narx va bo‘sh xonalar hamkor tasdig‘idan so‘ng aniqlanadi.',
    sqmUnit: 'm²',
    maxGuestsPrefix: 'Maks.',
    maxGuestsSuffix: 'mehmon',
    indicativeEstimateNights: 'Taxminiy hisob',
    nightsWord: 'kecha',
    roomWord: 'xona',
    settlementLinePrefix: 'Hisob-kitob valyutasi: USD',
    guestNamePlaceholder: 'To‘liq ism-sharif',
    specialRequestsPlaceholder: 'Kelish vaqti, yotoq turi, aeroport transferi bo‘yicha istaklar...',
    guestNameError: 'Iltimos, asosiy mehmon ismini kiriting.',
    submitError: 'Band qilish so‘rovini yuborib bo‘lmadi.',
  },
  restaurantsPage: {
    cityOrVenueLabel: 'Shahar yoki restoran',
    atmosphereLabel: 'Muhit',
    hoursLabel: 'Ish vaqti',
    menuHighlightsLabel: 'Taomnoma yo‘nalishi',
    policiesLabel: 'Band qilish qoidalari',
    sampleReviewsTitle: 'Restoran haqida fikrlar (namuna)',
    sampleReviewsNotice:
      'Namoyish kontenti — jonli sharhlar hamkor restoranlar ulangach paydo bo‘ladi.',
    sampleReviewQuote:
      '«Mavsumiy taomlar uyg‘unligi, e’tiborli xizmat va so‘rov holatini qulay kuzatish.» — Namuna mehmon izohi',
    indicativeEstimateGuests: 'Taxminiy hisob',
    guestsWord: 'mehmon',
    specialRequestsPlaceholder: 'Parhez talablari, bayramona istaklar...',
    emptyTitle: 'Tanlangan filtrlarga mos restoranlar topilmadi.',
    emptyBody: 'Boshqa restoranlarni ko‘rish uchun shahar, oshxona yoki narx darajasini o‘zgartiring.',
    catalogEmptyTitle: 'Restoranlar hali qo‘shilmagan.',
    catalogEmptyBody: 'VELLIONA bazasida chop etilgan restoranlar bu yerda avtomatik ko‘rinadi.',
    resetFilters: 'Filtrlarni tiklash',
  },
  destinationsPage: {
    allRegions: 'Barcha mintaqalar',
    filterByRegionAria: 'Mintaqa bo‘yicha saralash',
    editorialDossier: 'Tahririy qo‘llanma',
    recommendedSeason: 'Tavsiya etilgan mavsum',
    curatedHighlights: 'Asosiy tavsiyalar',
    requestBespoke: 'Individual marshrut so‘rash',
    sampleStaysIn: 'Mehmonxonalar:',
    sampleDiningIn: 'Restoranlar:',
    emptyTitle: 'Ushbu mintaqa bo‘yicha yo‘nalishlar topilmadi.',
    emptyBody: 'Chop etilgan qo‘llanmalarni ko‘rish uchun boshqa mintaqani tanlang.',
    catalogEmptyTitle: 'Yo‘nalish qo‘llanmalari hali qo‘shilmagan.',
    catalogEmptyBody: 'VELLIONA bazasida chop etilgan yo‘nalishlar bu yerda avtomatik ko‘rinadi.',
    resetFilters: 'Barcha mintaqalar',
  },
  experiencesPage: {
    indicativeFrom: 'Taxminan dan',
    inquireBtn: 'So‘rash',
    catalogEmptyNotice: 'Hozircha tayyor xizmat paketlari chop etilmagan, ammo quyida individual konsyerj so‘rovini yuborishingiz mumkin.',
    generalConciergeOption: 'Individual konsyerj rejalashtirishi',
    formTitle: 'Maxsus sayohat xizmatini so‘rash',
    formSubtitle:
      'Kerakli xizmat, shahar va sanalarni kiriting. So‘rovlar sayohatlarni muvofiqlashtirish bo‘limi tomonidan ko‘rib chiqiladi.',
    serviceCategoryLabel: 'Xizmat toifasi',
    fullNameLabel: 'To‘liq ism',
    emailLabel: 'Elektron pochta',
    destinationCityLabel: 'Manzil shahri',
    destinationPlaceholder: 'Masalan: Parij, Kioto, Ravello',
    targetDateLabel: 'Mo‘ljallangan sana',
    itineraryDetailsLabel: 'Marshrut tafsilotlari',
    itineraryPlaceholder:
      'Parvoz qo‘nish vaqti, mehmonlar soni, gid tili yoki maxsus tadbir haqida yozing...',
    submitBtn: 'Xizmat so‘rovini yuborish',
    successTitle: 'Xizmat so‘rovi qayd etildi',
    referenceCodeLabel: 'Murojaat kodi:',
    submitAnotherBtn: 'Yana bir so‘rov yuborish',
    validationError:
      'Iltimos, ismingiz, to‘g‘ri elektron pochta va kamida 10 ta belgidan iborat izoh kiriting.',
    submitError: 'Xizmat so‘rovini yuborishda xatolik yuz berdi.',
  },
  partnersPage: {
    kicker: 'Hamkorlik yo‘nalishlari',
    heading: 'Dunyo bo‘ylab nufuzli mehmondo‘stlik bizneslari uchun yaratilgan.',
    partnerTypes: [
      'Mustaqil hashamatli va butik mehmonxonalar',
      'Yuqori oshxona va mualliflik restoranlari',
      'Xalqaro sayohat agentliklari va konsyerj xizmatlari',
      'Mintaqaviy turizm va madaniy tadbir tashkilotchilari',
      'Xalqaro auditoriyaga chiqishni istagan mehmonxona tarmoqlari',
    ],
    deskTitle: 'Hamkorlik bo‘limi bilan aloqa',
    deskDesc: 'Hamkorlik murojaatlari uchun manzil (sozlanadigan namuna):',
    formTitle: 'Hamkorlikka ro‘yxatdan o‘tish',
    formSubtitle:
      'VELLIONA bilan hamkorlikni boshlash uchun tashkilotingiz ma’lumotlarini yuboring.',
    orgNameLabel: 'Tashkilot / maskan nomi *',
    businessTypeLabel: 'Biznes turi *',
    businessTypes: {
      Hotel: 'Mehmonxona',
      Restaurant: 'Restoran',
      'Travel Agency': 'Sayohat agentligi',
      'Tourism Provider': 'Turizm operatori',
      'Hospitality Group': 'Mehmondo‘stlik guruhi',
    },
    contactPersonLabel: 'Mas’ul shaxs *',
    businessEmailLabel: 'Ish elektron pochtasi *',
    countryLabel: 'Mamlakat *',
    cityLabel: 'Shahar *',
    phoneLabel: 'Telefon',
    websiteLabel: 'Veb-sayt manzili (ixtiyoriy)',
    proposalLabel: 'Hamkorlik taklifi *',
    proposalPlaceholder: 'Mehmonxona, restoran yoki mintaqaviy xizmatlaringiz haqida yozing...',
    validationError:
      'Barcha majburiy tashkilot maydonlarini to‘ldiring va kamida 10 ta belgili xabar kiriting.',
    submitError: 'Hamkorlik so‘rovini yuborib bo‘lmadi.',
    successTitle: 'Hamkorlik so‘rovi qabul qilindi',
    successBodyPrefix: 'Rahmat. Murojaat raqamingiz:',
    submitAnotherBtn: 'Yana so‘rov yuborish',
  },
  contactPage: {
    channelsTitle: 'Aloqa kanallari',
    channelsNote: 'Brend rivojlanish bosqichidagi sozlanadigan aloqa manzillari:',
    businessInquiriesLabel: 'Biznes va umumiy murojaatlar',
    supportDeskLabel: 'Mijozlarni qo‘llab-quvvatlash xizmati',
    partnerInquiriesLabel: 'Hamkorlik bo‘yicha murojaatlar',
    telegramTitle: 'Telegram konsyerj',
    telegramDesc:
      'Sayohat bo‘yicha yordam va murojaatlarni kuzatish uchun rasmiy VELLIONA Telegram kanaliga ulaning.',
    liveChatTitle: 'Jonli chat arxitekturasi tayyor',
    liveChatDesc:
      'Murojaatlar noyob kod bilan saqlanadi va real vaqtdagi jonli chat integratsiyasi uchun tayyorlangan.',
    formTitle: 'Qo‘llab-quvvatlash murojaatini yuborish',
    formSubtitle: 'Barcha kiritilgan ma’lumotlar tekshiriladi va qo‘llab-quvvatlash navbatiga saqlanadi.',
    categoryLabel: 'Murojaat toifasi *',
    categories: {
      'General Support': 'Umumiy yordam',
      'Hotel Concierge': 'Mehmonxona konsyerji',
      'Restaurant Reservation': 'Restoran band qilish',
      'Bespoke Experience': 'Maxsus tajribalar',
      'Account & Billing': 'Hisob va hisob-kitob',
      Partnership: 'Hamkorlik',
    },
    nameLabel: 'Ism *',
    emailLabel: 'Elektron pochta *',
    subjectLabel: 'Mavzu *',
    messageLabel: 'Xabar *',
    submitBtn: 'Murojaatni yuborish',
    successTitle: 'Murojaat yuborildi',
    successBodyPrefix: 'Qo‘llab-quvvatlash murojaat kodingiz:',
    sendAnotherBtn: 'Yana xabar yuborish',
    validationError: 'Barcha maydonlarni to‘ldiring va kamida 10 ta belgidan iborat xabar yozing.',
    submitError: 'Qo‘llab-quvvatlash xabarini yuborib bo‘lmadi.',
  },
  faqPage: {
    searchPlaceholder: 'Savollar, to‘lovlar, bekor qilish, Telegram bo‘yicha qidirish...',
    emptyMessage: 'Qidiruvingiz bo‘yicha javoblar topilmadi.',
    allCategory: 'Barchasi',
  },
  accountPage: {
    loadingText: 'Kabinet yuklanmoqda...',
    signInPrompt:
      'Til va valyuta sozlamalarini boshqarish, band qilish so‘rovlarini ko‘rish va holatlarni kuzatish uchun Google hisobingiz orqali kiring.',
    openAdminBtn: 'Admin panelini ochish',
    profileTitle: 'Sayohatchi profili va sozlamalar',
    displayNameLabel: 'Ko‘rinadigan ism',
    phoneLabel: 'Telefon raqami (ixtiyoriy)',
    countryLabel: 'Yashash mamlakati',
    preferredLangLabel: 'Afzal ko‘rilgan til',
    preferredCurrLabel: 'Ko‘rsatish valyutasi',
    savedNotice: 'Sozlamalar saqlandi.',
    saveBtn: 'Sozlamalarni saqlash',
    savingBtn: 'Saqlanmoqda...',
    historyTitle: 'Band qilish so‘rovlari va tarix',
    newRequestBtn: 'Yangi so‘rov',
    loadingBookings: 'Band qilish tarixi yuklanmoqda...',
    emptyBookings: 'Siz hali mehmonxona yoki restoran so‘rovlarini yubormagansiz.',
    browseHotelsBtn: 'Mehmonxonalarni ko‘rish',
    browseRestaurantsBtn: 'Restoranlarni ko‘rish',
    guestsSuffix: 'mehmon',
    cancellingBtn: 'Bekor qilinmoqda...',
    bookingTypeLabels: {
      hotel: 'Mehmonxona',
      restaurant: 'Restoran',
      experience: 'Xizmat',
    },
  },
  adminPage: {
    kicker: 'Himoyalangan boshqaruv',
    title: 'VELLIONA boshqaruv konsoli',
    syncCatalogBtn: 'Katalogni Firestore ga sinxronlash',
    refreshBtn: 'Yangilash',
    verifyingText: 'Sessiya tekshirilmoqda...',
    restrictedTitle: 'Cheklangan kirish',
    restrictedBody:
      'Platformani boshqarish uchun vakolatli administrator hisobi bilan kiring.',
    accessDeniedTitle: 'Kirish rad etildi',
    accessDeniedBody: 'Boshqaruv vositalari faqat tasdiqlangan administratorlar uchun ochiq.',
    returnHomeBtn: 'Bosh sahifaga qaytish',
    dismissBtn: 'Yopish',
    syncingText: 'Ma’lumotlar sinxronlanmoqda...',
    loadErrorText: 'Boshqaruv ma’lumotlarini yuklab bo‘lmadi.',
    syncSuccess: 'Barcha to‘plamlar va sozlamalar Cloud Firestore bilan sinxronlandi.',
    hotelSaved: 'Mehmonxona Cloud Firestore ga saqlandi.',
    restSaved: 'Restoran Cloud Firestore ga saqlandi.',
    destSaved: 'Yo‘nalish qo‘llanmasi Cloud Firestore ga saqlandi.',
    expSaved: 'Sayohat xizmati Cloud Firestore ga saqlandi.',
    quoteSaved: 'Fikr Cloud Firestore ga saqlandi.',
    configSaved: 'Telegram va aloqa kanallari yangilandi.',
    itemDeleted: 'Yozuv Cloud Firestore dan o‘chirildi.',
    validationError: 'Saqlashdan oldin majburiy maydonlar va matn uzunligini tekshiring.',
    editModeHeading: 'Tanlangan yozuvni tahrirlash',
    loginGate: {
      setupTitle: 'Administrator kirishini sozlash',
      setupSubtitle:
        'VELLIONA boshqaruv konsoli uchun administrator logini va parolini yarating. Parol serverda xeshlangan holda saqlanadi.',
      loginTitle: 'Administrator kirishi',
      loginSubtitle:
        'Platforma boshqaruvini ochish uchun administrator logini va parolini kiriting.',
      usernameLabel: 'Administrator logini',
      usernamePlaceholder: 'masalan, velliona_admin',
      passwordLabel: 'Parol (kamida 8 belgi)',
      confirmPasswordLabel: 'Parolni tasdiqlang',
      setupSubmitBtn: 'Kirishni yaratish va ochish',
      loginSubmitBtn: 'Konsolga kirish',
      logoutAdminBtn: 'Konsolni qulflash',
      sessionLabel: 'Admin sessiyasi',
      passwordMismatchError: 'Parollar mos kelmadi.',
      authLoadingText: 'Konsol xavfsizlik holati tekshirilmoqda...',
    },
    googleLink: {
      bannerTitle: 'Cloud Firestore yozish ruxsati talab qilinadi',
      bannerBody:
        'Siz Admin konsolini ochdingiz. Jonli ma’lumotlar bazasini o‘qish va yozish uchun quyida vakolatli Google administrator hisobini ulang.',
      wrongAccountBody:
        'Siz oddiy Google hisobi bilan kirgansiz. Jonli ma’lumotlar bazasini boshqarish uchun vakolatli administrator Google hisobiga o‘ting.',
      connectedBadge: 'Firestore Admin ulangan',
      connectBtn: 'Google Admin sessiyasini ulash',
      signOutGoogleBtn: 'Google hisobini almashtirish',
    },
    sourceBadge: {
      firestore: 'Jonli Firestore',
      unavailable: 'Baza mavjud emas',
    },
    tabs: {
      overview: 'Umumiy ko‘rinish',
      bookings: 'Band qilishlar',
      hotels: 'Mehmonxonalar',
      restaurants: 'Restoranlar',
      destinations: 'Yo‘nalishlar',
      experiences: 'Xizmatlar',
      partners: 'Hamkor so‘rovlari',
      inquiries: 'Murojaatlar',
      testimonials: 'Fikrlar',
      users: 'Foydalanuvchilar',
      config: 'Kanallar va xavfsizlik',
    },
    metrics: {
      users: 'Ro‘yxatdan o‘tgan sayohatchilar',
      bookings: 'Jami band qilish so‘rovlari',
      pending: 'Kutilayotgan so‘rovlar',
      partners: 'Hamkorlik so‘rovlari',
      tickets: 'Qo‘llab-quvvatlash murojaatlari',
      hotels: 'Katalogdagi mehmonxonalar',
      restaurants: 'Katalogdagi restoranlar',
      destinations: 'Yo‘nalish qo‘llanmalari',
      experiences: 'Maxsus xizmatlar',
    },
    tables: {
      orderRef: 'Buyurtma raqami',
      guest: 'Mehmon',
      item: 'Obyekt',
      amountUsd: 'Summa (USD)',
      bookingStatus: 'Band qilish holati',
      name: 'Ism',
      email: 'Email',
      language: 'Til',
      currency: 'Valyuta',
      role: 'Rol',
    },
    actions: {
      editBtn: 'Tahrirlash',
      cancelEditBtn: 'Bekor qilish',
      saveChangesBtn: 'O‘zgarishlarni saqlash',
      deleteBtn: 'O‘chirish',
      confirmDeleteBtn: 'O‘chirishni tasdiqlash',
      cancelBtn: 'Bekor qilish',
      setupWebhookBtn: 'Telegram Webhook ni ulash',
      settingUpWebhookBtn: 'Ulanmoqda...',
      checkStatusBtn: 'Bot holatini tekshirish',
    },
    statuses: {
      partner: {
        new: 'Yangi',
        reviewing: 'Ko‘rib chiqilmoqda',
        approved: 'Tasdiqlangan',
        archived: 'Arxivlangan',
      },
      inquiry: {
        open: 'Ochiq',
        in_progress: 'Jarayonda',
        resolved: 'Hal qilingan',
      },
    },
    forms: {
      hotelName: 'Mehmonxona nomi',
      city: 'Shahar',
      country: 'Mamlakat',
      categoryUsd: 'Toifa va USD',
      addHotel: 'Mehmonxona qo‘shish',
      updateHotelBtn: 'Mehmonxonani yangilash',
      restName: 'Restoran nomi',
      cuisine: 'Oshxona',
      addRest: 'Restoran qo‘shish',
      updateRestBtn: 'Restoranni yangilash',
      destName: 'Yo‘nalish nomi',
      region: 'Mintaqa',
      category: 'Toifa',
      addDest: 'Yo‘nalish qo‘shish',
      updateDestBtn: 'Yo‘nalishni yangilash',
      expTitleLabel: 'Xizmat nomi',
      expCategoryLabel: 'Toifa',
      expEstimateLabel: 'Boshlang‘ich narx (USD)',
      addExpBtn: 'Xizmat qo‘shish',
      updateExpBtn: 'Xizmatni yangilash',
      noExperiences: 'Katalogda hali maxsus xizmatlar yo‘q.',
      emptyListNotice: 'Ma’lumotlar bazasida hozircha yozuvlar yo‘q. Yuqoridagi shakl orqali qo‘shing.',
      authorName: 'Muallif ismi',
      originCity: 'Shahar',
      travelContextLabel: 'Sayohat mazmuni',
      quoteLabel: 'Iqtibos (15+ belgi)',
      addQuote: 'Fikr qo‘shish',
      updateQuoteBtn: 'Fikrni yangilash',
      publishedLabel: 'Chop etilgan',
      publishBtn: 'Chop etish',
      unpublishBtn: 'Yashirish',
      yesLabel: 'Ha',
      noLabel: 'Yo‘q',
      noPartners: 'Hozircha hamkorlik so‘rovlari yo‘q.',
      noInquiries: 'Hozircha mijoz murojaatlari yo‘q.',
      noBookings: 'Tanlangan filtrga mos band qilishlar topilmadi.',
      channelsTitle: 'Sozlanadigan brend kanallari va manzillar',
      telegramUrlLabel: 'TELEGRAM_BOT_URL',
      businessEmailLabel: 'Biznes Email namunasi',
      supportEmailLabel: 'Qo‘llab-quvvatlash Email namunasi',
      partnersEmailLabel: 'Hamkorlar Email namunasi',
      saveChannelsBtn: 'Kanallarni saqlash',
      ratingLabel: 'Reyting (1.0 - 5.0)',
      priceCategoryLabel: 'Narx darajasi',
      averagePriceUsdLabel: 'O‘rtacha narx (USD)',
      atmosphereLabel: 'Muhit',
      shortDescLabel: 'Qisqa tavsif (10+ belgi)',
      fullDescLabel: 'To‘liq tavsif (20+ belgi)',
      imageUrlLabel: 'Rasm URL manzili',
      amenitiesCsvLabel: 'Qulayliklar (vergul bilan)',
      seatingCsvLabel: 'Joy turlari (vergul bilan)',
      taglineLabel: 'Shior / sarlavha (6+ belgi)',
      summaryLabel: 'Qisqacha sharh (15+ belgi)',
      editorialBodyLabel: 'To‘liq maqola (30+ belgi)',
      bestSeasonLabel: 'Eng yaxshi mavsum',
      highlightsCsvLabel: 'Asosiy jihatlar (vergul bilan)',
      searchBookingsPlaceholder: 'Buyurtma raqami, mehmon yoki obyekt bo‘yicha qidirish...',
      filterAllStatuses: 'Barcha holatlar',
      bookingDetailsGuests: 'Mehmonlar',
      bookingDetailsRooms: 'Xonalar',
      bookingDetailsOption: 'Tanlov',
      bookingDetailsRequests: 'Istaklar',
      bookingDetailsDates: 'Sanalar',
      passwordSectionTitle: 'Konsol paroli xavfsizligi',
      currentPasswordLabel: 'Joriy parol',
      newPasswordLabel: 'Yangi parol (kamida 8 belgi)',
      updatePasswordBtn: 'Administrator parolini yangilash',
      passwordUpdatedNotice: 'Administrator paroli yangilandi.',
      envManagedNote: 'Administrator ma’lumotlari server muhit o‘zgaruvchilari orqali boshqariladi.',
      telegramSectionTitle: 'Telegram boti va Webhook integratsiyasi',
      telegramStatusReady: 'Serverda bot tokeni sozlangan.',
      telegramStatusMissingToken: 'Server muhitida TELEGRAM_BOT_TOKEN kiritilmagan.',
      telegramRecommendedUrl: 'Tavsiya etilgan Webhook URL',
      telegramBotTokenLabel: 'Bot tokeni',
      telegramWebhookSecretLabel: 'Webhook siri',
      configuredLabel: 'Sozlangan',
      missingLabel: 'Yo‘q',
      webhookRegisteredNotice: 'Telegram webhook muvaffaqiyatli ulandi.',
    },
  },
  errors: {
    boundaryTitle: 'Kutilmagan uzilish yuz berdi.',
    boundaryBody: 'Davom etish uchun sahifani yangilang yoki bosh sahifaga qayting.',
    returnHome: 'Bosh sahifaga qaytish',
    authRequired: 'Band qilish so‘rovini yuborish uchun tizimga kirish talab etiladi.',
    signInGeneric: 'Hozircha tizimga kirib bo‘lmadi.',
    invalidDateRange: 'Chiqish sanasi kirish sanasidan keyin bo‘lishi kerak.',
    notFoundTitle: 'So‘ralgan ma’lumot topilmadi',
    notFoundBody: 'Tanlangan obyekt yoki qo‘llanma mavjud emas yoxud chop etilmagan.',
    saveFailed: 'O‘zgarishlarni saqlab bo‘lmadi. Qaytadan urinib ko‘ring.',
  },
  labels: {
    sampleNotice:
      'Namuna ro‘yxat — jonli ta’minotchi API lari ulanmaguncha narxlar va bandlik ma’lumotlari namunaviy hisoblanadi.',
    sampleHotelBadge: 'Namuna · Faqat so‘rov',
    sampleRestaurantBadge: 'Namuna · Stol so‘rovi',
    requestOnlyNotice:
      'Ushbu shaklni yuborish onlayn to‘lovsiz band qilish so‘rovini yaratadi (Holat: Kutilmoqda).',
    displayVsSettlementNotice:
      'Ko‘rsatilgan valyuta statik ma’lumot koeffitsienti asosida hisoblangan. Asosiy ma’lumot valyutasi — USD.',
    indicativeRateNote: 'Ma’lumot uchun ko‘rsatma kursi (jonli emas)',
    perNight: 'bir kecha uchun (taxminiy)',
    perGuest: 'bir mehmon uchun (taxminiy)',
    fromPrice: 'Dan',
    searchPlaceholder: 'Shahar, mehmonxona yoki mintaqani qidiring...',
    checkIn: 'Kirish sanasi',
    checkOut: 'Chiqish sanasi',
    date: 'Sana',
    time: 'Qulay vaqt',
    guests: 'Mehmonlar',
    rooms: 'Xonalar',
    category: 'Toifa',
    allCategories: 'Barchasi',
    cuisine: 'Oshxona',
    priceRange: 'Narx darajasi',
    rating: 'Minimal reyting',
    amenities: 'Qulayliklar',
    roomType: 'Xona turi',
    seatingOption: 'Joy tanlovi',
    specialRequests: 'Maxsus istaklar va izohlar',
    guestName: 'Asosiy mehmon ismi',
    submitBookingRequest: 'Band qilish so‘rovini yuborish',
    submitting: 'So‘rov yuborilmoqda...',
    signInToBook: 'So‘rov yuborish uchun Google orqali kiring',
    viewDetails: 'Batafsil ko‘rish',
    backToList: 'Ro‘yxatga qaytish',
    bookingSuccessTitle: 'Band qilish so‘rovi saqlandi',
    bookingSuccessBody: 'So‘rovingiz «Kutilmoqda» holati bilan saqlandi. Onlayn to‘lov talab qilinmaydi.',
    cancelBooking: 'So‘rovni bekor qilish',
    status: 'Band qilish holati',
    orderReference: 'Buyurtma raqami',
  },
  statuses: {
    pending: 'Kutilmoqda',
    confirmed: 'Tasdiqlangan',
    cancelled: 'Bekor qilingan',
    completed: 'Yakunlangan',
  },
  pages: {
    aboutTitle: 'VELLIONA haqida',
    aboutSubtitle: 'Aniqlik va ishonch asosida qurilgan xalqaro sayohat texnologiyalari brendi.',
    hotelsTitle: 'Xalqaro mehmonxonalar',
    hotelsSubtitle: 'Yevropa, Osiyo va Yaqin Sharqdagi saralangan mehmonxonalarni ko‘ring.',
    restaurantsTitle: 'Xalqaro restoranlar',
    restaurantsSubtitle: 'Mashhur restoranlarni toping va stol band qilish so‘rovini yuboring.',
    destinationsTitle: 'Jahon yo‘nalishlari',
    destinationsSubtitle: 'Madaniyat, sohil, hashamat va tabiat bo‘yicha mintaqaviy qo‘llanmalar.',
    experiencesTitle: 'Maxsus sayohat xizmatlari',
    experiencesSubtitle: 'Aeroport transferlari, shaxsiy transport va individual marshrut rejalash.',
    whyTitle: 'Nega VELLIONA',
    whySubtitle: 'Ortiqcha murakkabliksiz qulaylikni qadrlaydigan xalqaro sayohatchilar uchun.',
    partnersTitle: 'Mehmondo‘stlik hamkorligi',
    partnersSubtitle: 'Mehmonxona, restoran yoki sayohat xizmatingizni xalqaro auditoriya bilan bog‘lang.',
    contactTitle: 'Aloqa va qo‘llab-quvvatlash',
    contactSubtitle: 'Sayt orqali yozing yoki Telegram kanalimizda bog‘laning.',
    faqTitle: 'Ko‘p beriladigan savollar',
    faqSubtitle: 'Band qilish, taxminiy valyutalar va hisob boshqaruvi bo‘yicha javoblar.',
    accountTitle: 'Sayohatchi kabineti',
    accountSubtitle: 'Til, valyuta, profil ma’lumotlari va band qilish tarixini boshqaring.',
  },
  footer: {
    description:
      'Saralangan mehmonxonalar, restoranlar, yo‘nalishlar va shaxsiy sayohat xizmatlarini birlashtiruvchi xalqaro platforma.',
    platformHeading: 'Platforma',
    companyHeading: 'Kompaniya',
    conciergeHeading: 'Konsyerj va kanallar',
    rightsNote: 'VELLIONA. Xalqaro mehmondo‘stlik platformasi.',
    developmentNotice: 'Chop etilgan barcha takliflar va so‘rovlar to‘g‘ridan-to‘g‘ri jonli ma’lumotlar bazasi bilan sinxronlanadi.',
  },
};

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDictionary> = {
  en,
  ru,
  uz,
  es,
  fr,
  ar,
  zh,
};
