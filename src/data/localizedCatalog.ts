import {
  DestinationGuide,
  ExperienceService,
  HotelListing,
  RestaurantListing,
  SupportedLanguage,
  TestimonialRecord,
} from '../types/velliona';
import type { FaqEntry } from './catalog';
import {
  AMENITY_LABELS,
  CITY_LABELS,
  COUNTRY_LABELS,
  CUISINE_LABELS,
  DESTINATION_CATEGORY_LABELS,
  FAQ_CATEGORY_LABELS,
  HOTEL_CATEGORY_LABELS,
  REGION_LABELS,
} from './locales/catalogLabels';
import { HOTEL_OVERRIDES, RESTAURANT_OVERRIDES } from './locales/catalogHospitality';
import {
  DESTINATION_OVERRIDES,
  EXPERIENCE_OVERRIDES,
  FAQ_TRANSLATIONS,
  TESTIMONIAL_OVERRIDES,
} from './locales/catalogEditorial';

export {
  AMENITY_LABELS,
  CITY_LABELS,
  COUNTRY_LABELS,
  CUISINE_LABELS,
  DESTINATION_CATEGORY_LABELS,
  FAQ_CATEGORY_LABELS,
  HOTEL_CATEGORY_LABELS,
  REGION_LABELS,
};

export interface LocalizedFaqItem {
  id: string;
  categoryKey: FaqEntry['category'];
  categoryLabel: string;
  question: string;
  answer: string;
}

export function localizeCity(city: string, lang: SupportedLanguage): string {
  return CITY_LABELS[city]?.[lang] || city;
}

export function localizeCountry(country: string, lang: SupportedLanguage): string {
  return COUNTRY_LABELS[country]?.[lang] || country;
}

export function localizeRegion(region: string, lang: SupportedLanguage): string {
  return REGION_LABELS[region]?.[lang] || region;
}

export function localizeAmenity(amenity: string, lang: SupportedLanguage): string {
  return AMENITY_LABELS[amenity]?.[lang] || amenity;
}

export function localizeCuisine(cuisine: string, lang: SupportedLanguage): string {
  return CUISINE_LABELS[cuisine]?.[lang] || cuisine;
}

function pickLocalizedField(
  liveValue: string,
  overrideRecord: Record<SupportedLanguage, string> | undefined,
  lang: SupportedLanguage
): string {
  if (!overrideRecord) return liveValue;
  return liveValue === overrideRecord.en ? overrideRecord[lang] : liveValue;
}

function pickLocalizedList(
  liveList: string[],
  overrideRecord: Record<SupportedLanguage, string[]> | undefined,
  lang: SupportedLanguage
): string[] {
  if (!overrideRecord) return liveList;
  const matchesDefault =
    liveList.length === overrideRecord.en.length &&
    liveList.every((item, idx) => item === overrideRecord.en[idx]);
  return matchesDefault ? overrideRecord[lang] : liveList;
}

export function getLocalizedHotel(hotel: HotelListing, lang: SupportedLanguage) {
  const ov = HOTEL_OVERRIDES[hotel.id];
  const cityLabel = localizeCity(hotel.city, lang);
  const countryLabel = localizeCountry(hotel.country, lang);
  const regionLabel = localizeRegion(hotel.region, lang);
  const categoryLabel = HOTEL_CATEGORY_LABELS[hotel.category]?.[lang] || hotel.category;

  return {
    ...hotel,
    cityLabel,
    countryLabel,
    regionLabel,
    categoryLabel,
    shortDescription: pickLocalizedField(hotel.shortDescription, ov?.shortDescription, lang),
    description: pickLocalizedField(hotel.description, ov?.description, lang),
    locationNote: ov ? ov.locationNote[lang] : `${cityLabel}, ${countryLabel}`,
    amenitiesLocalized: hotel.amenities.map((a) => localizeAmenity(a, lang)),
    roomTypesLocalized: hotel.roomTypes.map((r) => ({
      ...r,
      displayName: ov?.roomNames[r.name]?.[lang] || r.name,
      displayBedding: ov?.beddingLabels[r.bedding]?.[lang] || r.bedding,
    })),
    imageAlt: `${hotel.name} — ${cityLabel}, ${countryLabel}`,
  };
}

export function getLocalizedRestaurant(rest: RestaurantListing, lang: SupportedLanguage) {
  const ov = RESTAURANT_OVERRIDES[rest.id];
  const cityLabel = localizeCity(rest.city, lang);
  const countryLabel = localizeCountry(rest.country, lang);
  const cuisineLabel = localizeCuisine(rest.cuisine, lang);

  return {
    ...rest,
    cityLabel,
    countryLabel,
    cuisineLabel,
    atmosphere: pickLocalizedField(rest.atmosphere, ov?.atmosphere, lang),
    shortDescription: pickLocalizedField(rest.shortDescription, ov?.shortDescription, lang),
    description: pickLocalizedField(rest.description, ov?.description, lang),
    seatingOptionsLocalized: rest.seatingOptions.map((opt) => ({
      value: opt,
      label: ov?.seatingOptions[opt]?.[lang] || opt,
    })),
    openingHours: ov ? ov.openingHours[lang] : '12:00 – 23:00',
    menuHighlights: ov ? ov.menuHighlights[lang] : rest.shortDescription,
    policy: ov ? ov.policy[lang] : '',
    imageAlt: `${rest.name} — ${cityLabel}, ${countryLabel}`,
  };
}

export function getLocalizedDestination(dest: DestinationGuide, lang: SupportedLanguage) {
  const ov = DESTINATION_OVERRIDES[dest.id];
  const countryLabel = localizeCountry(dest.country, lang);
  const regionLabel = localizeRegion(dest.region, lang);
  const categoryLabel = DESTINATION_CATEGORY_LABELS[dest.category]?.[lang] || dest.category;
  const resolvedName = pickLocalizedField(dest.name, ov?.name, lang);

  return {
    ...dest,
    displayName: resolvedName,
    countryLabel,
    regionLabel,
    categoryLabel,
    tagline: pickLocalizedField(dest.tagline, ov?.tagline, lang),
    summary: pickLocalizedField(dest.summary, ov?.summary, lang),
    editorialBody: pickLocalizedField(dest.editorialBody, ov?.editorialBody, lang),
    bestSeason: pickLocalizedField(dest.bestSeason, ov?.bestSeason, lang),
    highlights: pickLocalizedList(dest.highlights, ov?.highlights, lang),
    imageAlt: `${resolvedName}, ${countryLabel}`,
  };
}

export function getLocalizedExperience(exp: ExperienceService, lang: SupportedLanguage) {
  const ov = EXPERIENCE_OVERRIDES[exp.id];
  const resolvedTitle = pickLocalizedField(exp.title, ov?.title, lang);
  return {
    ...exp,
    title: resolvedTitle,
    category: pickLocalizedField(exp.category, ov?.category, lang),
    summary: pickLocalizedField(exp.summary, ov?.summary, lang),
    description: pickLocalizedField(exp.description, ov?.description, lang),
    highlights: pickLocalizedList(exp.highlights, ov?.highlights, lang),
    imageAlt: resolvedTitle,
  };
}

export function getLocalizedTestimonial(item: TestimonialRecord, lang: SupportedLanguage) {
  const ov = TESTIMONIAL_OVERRIDES[item.id];
  return {
    ...item,
    authorOrigin: pickLocalizedField(item.authorOrigin, ov?.authorOrigin, lang),
    travelContext: pickLocalizedField(item.travelContext, ov?.travelContext, lang),
    quote: pickLocalizedField(item.quote, ov?.quote, lang),
  };
}

export function getLocalizedFaq(entry: FaqEntry, lang: SupportedLanguage): LocalizedFaqItem {
  const ov = FAQ_TRANSLATIONS[entry.id];
  return {
    id: entry.id,
    categoryKey: entry.category,
    categoryLabel: FAQ_CATEGORY_LABELS[entry.category][lang],
    question: ov ? ov.question[lang] : entry.question,
    answer: ov ? ov.answer[lang] : entry.answer,
  };
}
