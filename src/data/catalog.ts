import {
  DestinationGuide,
  ExperienceService,
  HotelListing,
  PlatformConfig,
  RestaurantListing,
  TestimonialRecord,
} from '../types/velliona';

export const IMG_HERO_COASTAL = '/src/assets/images/hero_velliona_coastal_1796378849336.jpg';
export const IMG_HOTEL_ALPINE = '/src/assets/images/hotel_alpine_sanctuary_1796378848893.jpg';
export const IMG_HOTEL_KYOTO = '/src/assets/images/hotel_kyoto_courtyard_1796378850289.jpg';
export const IMG_RESTAURANT_PARIS = '/src/assets/images/restaurant_paris_dining_1796378851198.jpg';
export const IMG_DEST_AMALFI = '/src/assets/images/destination_amalfi_coast_1796378851127.jpg';
export const IMG_EXP_ARRIVAL = '/src/assets/images/experience_private_arrival_1796378850711.jpg';

const viteEnv: Record<string, string | undefined> =
  typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string | undefined> }).env
    ? ((import.meta as { env?: Record<string, string | undefined> }).env as Record<string, string | undefined>)
    : {};

export const DEFAULT_PLATFORM_CONFIG: PlatformConfig = {
  telegramBotUrl: viteEnv.VITE_TELEGRAM_BOT_URL || 'https://t.me/Vellona_bot',
  businessEmail: viteEnv.VITE_BUSINESS_EMAIL || 'concierge@velliona.com',
  supportEmail: viteEnv.VITE_SUPPORT_EMAIL || 'support@velliona.com',
  partnersEmail: viteEnv.VITE_PARTNERS_EMAIL || 'partners@velliona.com',
};

export const SAMPLE_HOTELS: HotelListing[] = [
  {
    id: 'hotel-capo-velliona',
    slug: 'palazzo-mare-ravello',
    name: 'Palazzo del Mare Sanctuary',
    city: 'Ravello',
    country: 'Italy',
    region: 'Mediterranean Europe',
    category: 'Coastal Resort',
    rating: 4.9,
    basePriceUsd: 780,
    shortDescription:
      'Limestone clifftop suites suspended above the Tyrrhenian horizon with private sea terraces.',
    description:
      'Set along a quiet limestone promontory overlooking the Amalfi coastline, this sample sanctuary pairs serene architectural proportions with terraced olive gardens, saltwater infinity decks, and unhurried coastal dining. Listed as a representative coastal property in the VELLIONA sample portfolio.',
    imageUrl: IMG_HERO_COASTAL,
    amenities: ['Infinity Terrace Pool', 'Private Airport Transfer', 'Sea View Dining', 'Thermal Spa'],
    roomTypes: [
      { name: 'Terrace Limestone Suite', sizeSqm: 58, maxGuests: 2, nightlyRateUsd: 780, bedding: 'King Bed' },
      { name: 'Horizon Cliffside Residence', sizeSqm: 96, maxGuests: 4, nightlyRateUsd: 1240, bedding: '2 King Suites' },
    ],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'hotel-engadin-haus',
    slug: 'engadin-alpine-haus',
    name: 'Engadin Alpine Haus',
    city: 'St. Moritz',
    country: 'Switzerland',
    region: 'Alpine Europe',
    category: 'Boutique Sanctuary',
    rating: 4.8,
    basePriceUsd: 890,
    shortDescription:
      'Minimalist timber and travertine suites framing panoramic Engadin valley peaks.',
    description:
      'Designed around warm oak joinery, travertine fireplaces, and floor-to-ceiling alpine glazing, this illustrative mountain retreat offers calm winter stillness and summer high-altitude trails. Availability and rates shown are sample portfolio placeholders.',
    imageUrl: IMG_HOTEL_ALPINE,
    amenities: ['Ski Concierge', 'Stone Hearth Lounge', 'Alpine Thermal Bath', 'Chauffeur Arrival'],
    roomTypes: [
      { name: 'Valley Glass Junior Suite', sizeSqm: 52, maxGuests: 2, nightlyRateUsd: 890, bedding: 'King Bed' },
      { name: 'Travertine Summit Suite', sizeSqm: 84, maxGuests: 3, nightlyRateUsd: 1380, bedding: 'King + Daybed' },
    ],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'hotel-higashiyama-pavilion',
    slug: 'higashiyama-water-pavilion',
    name: 'Higashiyama Water Pavilion',
    city: 'Kyoto',
    country: 'Japan',
    region: 'East Asia',
    category: 'Boutique Sanctuary',
    rating: 4.9,
    basePriceUsd: 720,
    shortDescription:
      'Charred cedar architecture beside quiet moss courtyards and still reflection ponds.',
    description:
      'Located near Kyoto’s historic temple quarter, this representative pavilion merges traditional Japanese timber craftsmanship with calm contemporary proportions and seasonal kaiseki hospitality.',
    imageUrl: IMG_HOTEL_KYOTO,
    amenities: ['Private Moss Garden', 'Tea Ceremony Lounge', 'Hinoki Bathing', 'Cultural Concierge'],
    roomTypes: [
      { name: 'Garden Reflection Pavilion', sizeSqm: 62, maxGuests: 2, nightlyRateUsd: 720, bedding: 'King or Twin' },
      { name: 'Cedar Courtyard Residence', sizeSqm: 110, maxGuests: 4, nightlyRateUsd: 1420, bedding: '2 Bedrooms' },
    ],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'hotel-place-vendome-house',
    slug: 'maison-saint-honore-paris',
    name: 'Maison Saint-Honoré',
    city: 'Paris',
    country: 'France',
    region: 'Western Europe',
    category: 'Urban Flagship',
    rating: 4.8,
    basePriceUsd: 840,
    shortDescription:
      'Haussmannian limestone flagship steps from classical galleries and evening salons.',
    description:
      'An illustrative Parisian townhome featuring tall French windows, quiet inner courtyards, and discreet private arrival services for business and leisure travelers.',
    imageUrl: IMG_EXP_ARRIVAL,
    amenities: ['Courtyard Arrival', 'Private Salon', '24-Hour Concierge', 'Fine Dining Access'],
    roomTypes: [
      { name: 'Deluxe Courtyard Room', sizeSqm: 44, maxGuests: 2, nightlyRateUsd: 840, bedding: 'King Bed' },
      { name: 'Balcony Ambassador Suite', sizeSqm: 78, maxGuests: 3, nightlyRateUsd: 1550, bedding: 'King Bed' },
    ],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'hotel-samarkand-registan',
    slug: 'silk-road-palace-samarkand',
    name: 'Registan Heritage Residence',
    city: 'Samarkand',
    country: 'Uzbekistan',
    region: 'Central Asia',
    category: 'Luxury Palace',
    rating: 4.7,
    basePriceUsd: 390,
    shortDescription:
      'Quiet Silk Road courtyard hospitality inspired by Samarkand astronomical heritage.',
    description:
      'A representative Central Asian heritage property celebrating carved stone, serene inner gardens, and curated cultural access along the historic Silk Road.',
    imageUrl: IMG_HOTEL_KYOTO,
    amenities: ['Heritage Courtyard', 'Silk Road Private Guide', 'Airport Chauffeur', 'Tea Conservatory'],
    roomTypes: [
      { name: 'Observatory Garden Suite', sizeSqm: 50, maxGuests: 2, nightlyRateUsd: 390, bedding: 'King Bed' },
      { name: 'Timurid Courtyard Villa', sizeSqm: 92, maxGuests: 4, nightlyRateUsd: 680, bedding: '2 King Beds' },
    ],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'hotel-jumeirah-arch',
    slug: 'gulf-horizon-palace-dubai',
    name: 'Gulf Horizon Palace',
    city: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    category: 'Luxury Palace',
    rating: 4.9,
    basePriceUsd: 690,
    shortDescription:
      'Private shoreline suites with shaded colonnades and executive aviation transfers.',
    description:
      'An illustrative coastal palace designed for international executives and families seeking serene beachfront privacy, multilingual hospitality, and direct desert or city transfers.',
    imageUrl: IMG_DEST_AMALFI,
    amenities: ['Private Shoreline', 'VIP Terminal Meet & Greet', 'Executive Lounge', 'Family Villas'],
    roomTypes: [
      { name: 'Colonnade Sea Suite', sizeSqm: 68, maxGuests: 2, nightlyRateUsd: 690, bedding: 'King Bed' },
      { name: 'Royal Gulf Pavilion', sizeSqm: 140, maxGuests: 4, nightlyRateUsd: 1850, bedding: '2 Bedrooms' },
    ],
    isSampleListing: true,
    published: true,
  },
];

export const SAMPLE_RESTAURANTS: RestaurantListing[] = [
  {
    id: 'rest-atelier-seine',
    slug: 'latelier-de-la-seine',
    name: 'L’Atelier de la Seine',
    city: 'Paris',
    country: 'France',
    cuisine: 'Contemporary French',
    priceCategory: '$$$$',
    averagePriceUsd: 210,
    rating: 4.9,
    atmosphere: 'Candlelit arched salon with classical Parisian proportions',
    shortDescription:
      'Seasonal tasting menus anchored in Atlantic seafood, heritage produce, and rare cellars.',
    description:
      'An illustrative Parisian dining room combining deep navy banquettes, crisp ivory linen, and attentive sommelier service across seven-course evening tastings.',
    imageUrl: IMG_RESTAURANT_PARIS,
    seatingOptions: ['Main Salon Window Table', 'Private Sommelier Alcove', 'Chef Tasting Counter'],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'rest-kamo-kaiseki',
    slug: 'kamo-river-kaiseki',
    name: 'Kamo River Kaiseki',
    city: 'Kyoto',
    country: 'Japan',
    cuisine: 'Modern Kaiseki',
    priceCategory: '$$$$',
    averagePriceUsd: 185,
    rating: 4.9,
    atmosphere: 'Intimate hinoki counter overlooking a tranquil water courtyard',
    shortDescription:
      'Multi-course seasonal Kyoto gastronomy guided by micro-seasons and ceramic artistry.',
    description:
      'Sample culinary residence offering measured, quiet hospitality with locally foraged mountain botanicals and line-caught coastal fish.',
    imageUrl: IMG_HOTEL_KYOTO,
    seatingOptions: ['Hinoki Counter (8 seats)', 'Private Garden Tatami Room'],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'rest-terrazza-amalfi',
    slug: 'terrazza-limonaia-ravello',
    name: 'Terrazza Limonaia',
    city: 'Ravello',
    country: 'Italy',
    cuisine: 'Coastal Italian',
    priceCategory: '$$$',
    averagePriceUsd: 135,
    rating: 4.8,
    atmosphere: 'Open-air stone belvedere above Mediterranean waters',
    shortDescription:
      'Hand-rolled pasta, coastal catch, and Campanian vintages beneath evening pergolas.',
    description:
      'Illustrative cliffside terrace dining celebrating Campania’s citrus groves, artisanal olive oils, and unhurried twilight service.',
    imageUrl: IMG_DEST_AMALFI,
    seatingOptions: ['Cliffside Pergola Terrace', 'Stone Vault Dining Room'],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'rest-navoi-salon',
    slug: 'caravanserai-table-tashkent',
    name: 'The Silk Table Tashkent',
    city: 'Tashkent',
    country: 'Uzbekistan',
    cuisine: 'Refined Central Asian',
    priceCategory: '$$',
    averagePriceUsd: 75,
    rating: 4.7,
    atmosphere: 'Warm architectural dining room with contemporary Silk Road craft',
    shortDescription:
      'Elevated Uzbek culinary heritage, hearth-baked breads, and orchard infusions.',
    description:
      'Sample flagship dining experience presenting contemporary interpretations of regional Central Asian dishes in a quiet international setting.',
    imageUrl: IMG_RESTAURANT_PARIS,
    seatingOptions: ['Main Architectural Hall', 'Private Courtyard Table'],
    isSampleListing: true,
    published: true,
  },
  {
    id: 'rest-al-marjan',
    slug: 'diwan-al-bahr-dubai',
    name: 'Diwan Al-Bahr',
    city: 'Dubai',
    country: 'United Arab Emirates',
    cuisine: 'Levantine & Coastal',
    priceCategory: '$$$',
    averagePriceUsd: 150,
    rating: 4.8,
    atmosphere: 'Refined waterfront pavilion with evening sea breeze',
    shortDescription:
      'Wood-fired Arabian Gulf seafood, saffron infusions, and private majlis seating.',
    description:
      'Illustrative waterfront restaurant designed for executive dinners and celebratory evenings along the Arabian Gulf.',
    imageUrl: IMG_HERO_COASTAL,
    seatingOptions: ['Waterfront Terrace', 'Private Majlis Salon'],
    isSampleListing: true,
    published: true,
  },
];

export const SAMPLE_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-amalfi',
    slug: 'amalfi-coast-italy',
    name: 'Amalfi Coast & Ravello',
    country: 'Italy',
    region: 'Mediterranean Europe',
    category: 'Beach',
    tagline: 'Sunlit limestone cliffs, historic villas, and calm Tyrrhenian horizons.',
    summary:
      'From the quiet hilltop gardens of Ravello to private morning boat crossings along Positano’s coves, the Amalfi Coast remains an enduring European sanctuary.',
    editorialBody:
      'The Amalfi Coast rewards travelers who arrive early or stay after day visitors depart. High above the sea in Ravello, limestone terraces look over terraced lemon groves and deep cobalt water. VELLIONA organizes coastal stays, private maritime transfers, and cliffside dining reservations so each transition feels effortless.',
    bestSeason: 'May – June & September – October',
    imageUrl: IMG_DEST_AMALFI,
    highlights: [
      'Private wooden boat charter along the Salerno Gulf',
      'Villa gardens & architectural recitals in Ravello',
      'Terraced coastal gastronomy at twilight',
    ],
    published: true,
  },
  {
    id: 'dest-kyoto',
    slug: 'kyoto-japan',
    name: 'Kyoto',
    country: 'Japan',
    region: 'East Asia',
    category: 'Cultural',
    tagline: 'Quiet timber pavilions, seasonal rituals, and contemplative gardens.',
    summary:
      'Japan’s former imperial capital balances centuries-old temple craft with contemporary minimalist hospitality and refined seasonal cuisine.',
    editorialBody:
      'Kyoto reveals itself in quiet early mornings along mossy temple paths and late-evening lantern reflections across Higashiyama. Through curated ryokan-inspired stays, private tea artisans, and vetted dining counters, travelers experience Kyoto with depth and respect.',
    bestSeason: 'March – May & October – November',
    imageUrl: IMG_HOTEL_KYOTO,
    highlights: [
      'Early-access private garden visits',
      'Craft workshops in Nishijin silk & ceramics',
      'Seasonal multi-course kaiseki reservations',
    ],
    published: true,
  },
  {
    id: 'dest-swiss-alps',
    slug: 'engadin-st-moritz',
    name: 'Engadin & St. Moritz',
    country: 'Switzerland',
    region: 'Alpine Europe',
    category: 'Luxury Escapes',
    tagline: 'High-altitude clarity, glacial lakes, and architectural alpine sanctuaries.',
    summary:
      'Bathed in crisp mountain light across all four seasons, the Upper Engadin valley pairs sporting heritage with serene spa retreats.',
    editorialBody:
      'Whether arriving by private alpine rail or chauffeured pass transfer, the Engadin valley delivers rare spatial calm. Stone hearths, thermal springs, and quiet pine trails make it an ideal year-round sanctuary.',
    bestSeason: 'December – March & July – September',
    imageUrl: IMG_HOTEL_ALPINE,
    highlights: [
      'Panoramic Bernina scenic rail arrangements',
      'Private mountain guide & ski instruction',
      'Thermal wellness & alpine fine dining',
    ],
    published: true,
  },
  {
    id: 'dest-paris',
    slug: 'paris-france',
    name: 'Paris',
    country: 'France',
    region: 'Western Europe',
    category: 'Popular',
    tagline: 'Classical avenues, private art salons, and timeless evening gastronomy.',
    summary:
      'A city of enduring architectural grace where discreet courtyard hotels and celebrated dining rooms anchor international journeys.',
    editorialBody:
      'Paris continues to anchor European itineraries for both cultural immersion and business travel. VELLIONA streamlines airport tarmac or terminal arrivals, museum curator introductions, and sought-after evening table requests.',
    bestSeason: 'April – June & September – November',
    imageUrl: IMG_RESTAURANT_PARIS,
    highlights: [
      'Private after-hours gallery & museum access',
      'Chauffeured Paris city & Versailles itineraries',
      'Curated Right and Left Bank dining requests',
    ],
    published: true,
  },
  {
    id: 'dest-samarkand',
    slug: 'samarkand-uzbekistan',
    name: 'Samarkand & Silk Road',
    country: 'Uzbekistan',
    region: 'Central Asia',
    category: 'Nature & Adventure',
    tagline: 'Azure tilework, astronomical heritage, and warm Central Asian hospitality.',
    summary:
      'At the crossroads of Silk Road history, Samarkand and Bukhara offer monumental architecture, artisan workshops, and mountain excursions.',
    editorialBody:
      'From the luminous domes of Registan Square to the Zeravshan mountain valleys beyond the city, Uzbekistan invites international explorers into living architectural history accompanied by attentive local hosts.',
    bestSeason: 'April – May & September – October',
    imageUrl: IMG_HERO_COASTAL,
    highlights: [
      'Private historian-led tours of Registan & Shah-i-Zinda',
      'High-speed rail transfers between Tashkent, Samarkand & Bukhara',
      'Artisan paper-making and silk weaving visits',
    ],
    published: true,
  },
];

export const EXPERIENCE_SERVICES: ExperienceService[] = [
  {
    id: 'exp-airport-transfers',
    slug: 'airport-transfers',
    title: 'Airport Transfers & VIP Arrivals',
    category: 'Aviation & Arrival',
    summary: 'Seamless terminal meet-and-greet, luggage coordination, and direct hotel dispatch.',
    description:
      'Coordinated arrival assistance across international hubs so travelers transition calmly from aircraft gate to private vehicle without waiting.',
    imageUrl: IMG_EXP_ARRIVAL,
    startingEstimateUsd: 180,
    highlights: ['Flight monitoring & schedule adjustment', 'Multilingual meet-and-greet host', 'Executive sedan or MPV fleet'],
    published: true,
  },
  {
    id: 'exp-private-transport',
    slug: 'private-transportation',
    title: 'Private Chauffeur & Intercity Mobility',
    category: 'Ground Mobility',
    summary: 'Dedicated vehicles and professional chauffeurs by the hour, day, or intercity route.',
    description:
      'Discreet point-to-point and full-day ground transport tailored for executive schedules, coastal drives, and alpine transfers.',
    imageUrl: IMG_EXP_ARRIVAL,
    startingEstimateUsd: 320,
    highlights: ['Late-model luxury fleet', 'Cross-border & alpine route expertise', 'Flexible daily standby'],
    published: true,
  },
  {
    id: 'exp-guided-tours',
    slug: 'guided-tours',
    title: 'Private Guided Tours',
    category: 'Expert Curation',
    summary: 'Architectural walks, museum specialists, and private local historians.',
    description:
      'Explore cities beyond standard routes alongside vetted historians, art curators, and regional specialists in your preferred language.',
    imageUrl: IMG_DEST_AMALFI,
    startingEstimateUsd: 260,
    highlights: ['Multilingual guide matching', 'Timed architectural & gallery entries', 'Custom pacing for solo or family travel'],
    published: true,
  },
  {
    id: 'exp-cultural',
    slug: 'cultural-experiences',
    title: 'Cultural & Culinary Immersion',
    category: 'Cultural Access',
    summary: 'Private ateliers, tea ceremonies, cellar tastings, and artisan studios.',
    description:
      'Meaningful encounters with local craftspeople, musicians, and culinary masters arranged respectfully on request.',
    imageUrl: IMG_HOTEL_KYOTO,
    startingEstimateUsd: 290,
    highlights: ['Private studio & cellar visits', 'Regional culinary masterclasses', 'Small-group exclusivity'],
    published: true,
  },
  {
    id: 'exp-occasions',
    slug: 'special-occasions',
    title: 'Special Occasions & Celebrations',
    category: 'Private Milestones',
    summary: 'Milestone dinners, private terrace buyouts, and anniversary travel staging.',
    description:
      'Thoughtful coordination for anniversaries, executive retreats, and family gatherings across international destinations.',
    imageUrl: IMG_RESTAURANT_PARIS,
    startingEstimateUsd: 550,
    highlights: ['Private dining room curation', 'Floral & bespoke hospitality touches', 'Dedicated coordination contact'],
    published: true,
  },
  {
    id: 'exp-travel-assistance',
    slug: 'travel-assistance',
    title: 'Dedicated Travel Assistance',
    category: 'Concierge Support',
    summary: 'Responsive itinerary adjustments, reservation coordination, and Telegram desk access.',
    description:
      'Human assistance before and during travel to handle schedule updates, dining changes, and local recommendations.',
    imageUrl: IMG_HERO_COASTAL,
    startingEstimateUsd: 120,
    highlights: ['Direct Telegram concierge channel', 'Multilingual coordination', 'Unified booking status tracking'],
    published: true,
  },
  {
    id: 'exp-custom-planning',
    slug: 'personalized-planning',
    title: 'Personalized Multi-City Travel Planning',
    category: 'Bespoke Itineraries',
    summary: 'End-to-end itinerary design uniting stays, dining, transfers, and pacing.',
    description:
      'Comprehensive multi-destination itinerary architecture crafted around your preferred season, travel rhythm, and party size.',
    imageUrl: IMG_HOTEL_ALPINE,
    startingEstimateUsd: 450,
    highlights: ['Multi-country routing design', 'Aligned hotel & dining cadence', 'Unified request dossier'],
    published: true,
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'test-1',
    authorName: 'Elena M.',
    authorOrigin: 'Zurich, Switzerland',
    travelContext: 'Demonstration Review · Alpine & Mediterranean Stay Request',
    quote:
      'Having hotel requests, airport transfers, and dinner reservations structured inside one calm, multilingual interface removed the usual friction of international planning.',
    isDemonstration: true,
    published: true,
  },
  {
    id: 'test-2',
    authorName: 'Timur K.',
    authorOrigin: 'Tashkent, Uzbekistan',
    travelContext: 'Demonstration Review · Kyoto Cultural Itinerary',
    quote:
      'The transparency between request submission and supplier confirmation gave our family complete clarity before confirming flights.',
    isDemonstration: true,
    published: true,
  },
  {
    id: 'test-3',
    authorName: 'Claire D.',
    authorOrigin: 'Lyon, France',
    travelContext: 'Demonstration Review · Paris & Coastal Dining',
    quote:
      'Clean typography, fast mobile navigation, and one-click access to Telegram concierge support make VELLIONA feel truly international.',
    isDemonstration: true,
    published: true,
  },
];

export interface FaqEntry {
  id: string;
  category:
    | 'General Questions'
    | 'Hotel Reservations'
    | 'Restaurant Reservations'
    | 'Cancellations'
    | 'Account Management'
    | 'International Services'
    | 'Customer Support';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-1',
    category: 'General Questions',
    question: 'What is VELLIONA?',
    answer:
      'VELLIONA is an international travel and lifestyle booking platform currently in brand development, designed to unite hotel stays, restaurant reservations, destination guides, and bespoke travel services in a single multilingual web experience.',
  },
  {
    id: 'faq-2',
    category: 'General Questions',
    question: 'Are the listings on the platform currently live inventory?',
    answer:
      'No. All properties, restaurants, and prices currently displayed are clearly marked sample listings for platform demonstration until live supplier APIs and hospitality partnerships are connected.',
  },
  {
    id: 'faq-3',
    category: 'Hotel Reservations',
    question: 'Is a submitted hotel booking immediately confirmed?',
    answer:
      'No. Submitting a booking form creates a Booking Request with status "Pending". A request only becomes "Confirmed" after supplier verification and explicit confirmation.',
  },
  {
    id: 'faq-4',
    category: 'Hotel Reservations',
    question: 'Can I specify room type and special requests?',
    answer:
      'Yes. Each hotel detail view allows you to select a sample room category, guest count, room count, dates, and special travel notes stored with your request.',
  },
  {
    id: 'faq-5',
    category: 'Restaurant Reservations',
    question: 'How do restaurant reservation requests work?',
    answer:
      'Select your preferred city, date, dining time, party size, and seating preference on a restaurant page. Your request is logged in your account history under Pending status.',
  },
  {
    id: 'faq-6',
    category: 'General Questions',
    question: 'Does VELLIONA collect online payments on the website?',
    answer:
      'No. VELLIONA operates purely as a reservation request and travel concierge platform. Online card processing is not active on the website, and no card numbers or CVV codes are ever collected or stored.',
  },
  {
    id: 'faq-7',
    category: 'General Questions',
    question: 'Why does the currency selector show indicative rates?',
    answer:
      'The currency selector converts sample USD estimates into EUR, GBP, AED, UZS, CNY, and JPY using static reference multipliers for planning convenience. Live market FX rates are not claimed until an external FX provider is integrated.',
  },
  {
    id: 'faq-8',
    category: 'Cancellations',
    question: 'Can I cancel a pending booking request?',
    answer:
      'Yes. Signed-in travelers can cancel any booking request that is currently in "Pending" status directly from their Account Booking History.',
  },
  {
    id: 'faq-9',
    category: 'Account Management',
    question: 'How do I create a VELLIONA traveler account?',
    answer:
      'Click Sign In in the top navigation to authenticate securely via Google. Once signed in, you can edit your display name, country, contact number, preferred language, and preferred currency.',
  },
  {
    id: 'faq-10',
    category: 'International Services',
    question: 'Which languages does VELLIONA support?',
    answer:
      'VELLIONA supports seven complete interface and content languages: English (default), Russian, Uzbek (Latin script), Spanish, French, Arabic (with RTL layout), and Simplified Chinese.',
  },
  {
    id: 'faq-11',
    category: 'Customer Support',
    question: 'How can I reach VELLIONA support or the Telegram bot?',
    answer:
      'You can submit an inquiry on the Contact page or click "Contact us on Telegram" in the navigation bar, footer, or support sections to open our official Telegram channel.',
  },
];
