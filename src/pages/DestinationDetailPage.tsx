import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import {
  getLocalizedDestination,
  getLocalizedHotel,
  getLocalizedRestaurant,
} from '../data/localizedCatalog';
import { formatCurrencyAmount } from '../lib/currency';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const DestinationDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { destinations, hotels, restaurants, catalogLoading, navigate, t, currency, language } =
    useVelliona();

  const rawDest = useMemo(() => destinations.find((d) => d.slug === slug), [destinations, slug]);

  const regionalHotels = useMemo(
    () =>
      hotels
        .filter((h) => h.country === rawDest?.country || h.region === rawDest?.region)
        .map((h) => getLocalizedHotel(h, language)),
    [hotels, rawDest, language]
  );

  const regionalRestaurants = useMemo(
    () =>
      restaurants
        .filter((r) => r.country === rawDest?.country)
        .map((r) => getLocalizedRestaurant(r, language)),
    [restaurants, rawDest, language]
  );

  if (!rawDest) {
    if (catalogLoading) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F5F2] text-sm text-[#25466B]">
          {t.adminPage.syncingText}
        </div>
      );
    }
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#F5F5F2] px-4">
        <div className="max-w-md w-full bg-white border border-[#B8C2D0]/60 p-8 text-center">
          <h1 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
            {t.errors.notFoundTitle}
          </h1>
          <p className="text-sm text-[#172943]/80 mb-6">{t.errors.notFoundBody}</p>
          <button
            type="button"
            onClick={() => navigate('/destinations')}
            className="px-5 py-2.5 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B]"
          >
            {t.labels.backToList}
          </button>
        </div>
      </div>
    );
  }

  const dest = getLocalizedDestination(rawDest, language);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="relative bg-[#101D35] text-[#F5F5F2] min-h-[48vh] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src={dest.imageUrl}
            alt={dest.imageAlt}
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101D35] via-[#101D35]/60 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
          <button
            type="button"
            onClick={() => navigate('/destinations')}
            className="inline-flex items-center gap-2 text-xs text-[#B8C2D0] hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.labels.backToList}</span>
          </button>
          <p className="text-xs tracking-[0.2em] uppercase text-[#B8C2D0] mb-2">
            {dest.regionLabel} · {dest.countryLabel} · {dest.categoryLabel}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {dest.displayName}
          </h1>
          <p className="text-base sm:text-lg text-[#E8EBF0] max-w-2xl">{dest.tagline}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-white border border-[#B8C2D0]/50 p-8 sm:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101D35] mb-4">
              {t.destinationsPage.editorialDossier}
            </h2>
            <p className="text-base text-[#172943]/85 leading-relaxed mb-6">{dest.summary}</p>
            <p className="text-base text-[#172943]/85 leading-relaxed">{dest.editorialBody}</p>
          </div>

          <div className="lg:col-span-4 bg-white border border-[#B8C2D0]/50 p-8 space-y-6">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#25466B] mb-1">
                {t.destinationsPage.recommendedSeason}
              </p>
              <p className="font-serif text-xl font-semibold text-[#101D35]">{dest.bestSeason}</p>
            </div>
            <div className="pt-5 border-t border-[#B8C2D0]/40">
              <p className="text-xs tracking-[0.16em] uppercase text-[#25466B] mb-3">
                {t.destinationsPage.curatedHighlights}
              </p>
              <ul className="space-y-2.5 text-sm text-[#172943]/85">
                {dest.highlights.map((item) => (
                  <li key={item} className="pb-2 border-b border-[#B8C2D0]/30 last:border-b-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('/experiences')}
              className="w-full min-h-[44px] bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] transition-colors"
            >
              {t.destinationsPage.requestBespoke}
            </button>
          </div>
        </div>

        {regionalHotels.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-6">
              {t.destinationsPage.sampleStaysIn} {dest.countryLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionalHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="bg-white border border-[#B8C2D0]/50 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">
                      {hotel.cityLabel} · {t.labels.sampleHotelBadge}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                      {hotel.name}
                    </h3>
                    <p className="text-sm text-[#172943]/80 mb-4">{hotel.shortDescription}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#B8C2D0]/40">
                    <span className="text-sm font-semibold tabular-nums">
                      {formatCurrencyAmount(hotel.basePriceUsd, currency, language)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/hotels/${hotel.slug}`)}
                      className="text-xs font-medium text-[#101D35] inline-flex items-center gap-1"
                    >
                      <span>{t.labels.viewDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {regionalRestaurants.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-6">
              {t.destinationsPage.sampleDiningIn} {dest.countryLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionalRestaurants.map((rest) => (
                <div
                  key={rest.id}
                  className="bg-white border border-[#B8C2D0]/50 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">
                      {rest.cityLabel} · {rest.cuisineLabel}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                      {rest.name}
                    </h3>
                    <p className="text-sm text-[#172943]/80 mb-4">{rest.shortDescription}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#B8C2D0]/40">
                    <span className="text-sm font-semibold tabular-nums">
                      {formatCurrencyAmount(rest.averagePriceUsd, currency, language)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/restaurants/${rest.slug}`)}
                      className="text-xs font-medium text-[#101D35] inline-flex items-center gap-1"
                    >
                      <span>{t.labels.viewDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
