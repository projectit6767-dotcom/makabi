import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { getLocalizedRestaurant, localizeCuisine } from '../data/localizedCatalog';
import { formatCurrencyAmount } from '../lib/currency';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const RestaurantsPage: React.FC = () => {
  const { restaurants, catalogLoading, t, currency, language, navigate } = useVelliona();

  const [cityQuery, setCityQuery] = useState('');
  const [date, setDate] = useState('2026-12-19');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');

  const cuisines = useMemo(() => {
    const set = new Set(restaurants.map((r) => r.cuisine));
    return ['All', ...Array.from(set)];
  }, [restaurants]);

  const filtered = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return restaurants
      .map((r) => getLocalizedRestaurant(r, language))
      .filter((r) => {
        const matchesQuery =
          !q ||
          r.city.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.cityLabel.toLowerCase().includes(q) ||
          r.countryLabel.toLowerCase().includes(q) ||
          r.cuisineLabel.toLowerCase().includes(q);
        const matchesCuisine = selectedCuisine === 'All' || r.cuisine === selectedCuisine;
        const matchesPrice = selectedPrice === 'All' || r.priceCategory === selectedPrice;
        return matchesQuery && matchesCuisine && matchesPrice;
      });
  }, [restaurants, language, cityQuery, selectedCuisine, selectedPrice]);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-14 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.restaurantsTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.restaurantsSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="bg-white border border-[#B8C2D0]/60 p-6 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-[#25466B] mb-1.5">
              {t.restaurantsPage.cityOrVenueLabel}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#25466B] absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder={t.labels.searchPlaceholder}
                className="w-full min-h-[44px] ps-9 pe-3 border border-[#B8C2D0] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#25466B] mb-1.5">
              {t.labels.date}
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#25466B] mb-1.5">
              {t.labels.time}
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#25466B] mb-1.5">
              {t.labels.cuisine}
            </label>
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm"
            >
              {cuisines.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? t.labels.allCategories : localizeCuisine(c, language)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.guests}
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.priceRange}
              </label>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full min-h-[44px] px-2 border border-[#B8C2D0] bg-white text-sm"
              >
                {['All', '$$', '$$$', '$$$$'].map((p) => (
                  <option key={p} value={p}>
                    {p === 'All' ? t.labels.allCategories : p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {catalogLoading && restaurants.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center text-sm text-[#25466B]">
            {t.adminPage.syncingText}
          </div>
        ) : restaurants.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.restaurantsPage.catalogEmptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80">{t.restaurantsPage.catalogEmptyBody}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.restaurantsPage.emptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80 mb-6">{t.restaurantsPage.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setCityQuery('');
                setSelectedCuisine('All');
                setSelectedPrice('All');
              }}
              className="px-5 py-2.5 bg-[#101D35] text-white text-sm font-medium"
            >
              {t.restaurantsPage.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((rest) => (
              <article
                key={rest.id}
                className="bg-white border border-[#B8C2D0]/50 flex flex-col justify-between group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#172943]">
                  <ImageWithFallback
                    src={rest.imageUrl}
                    alt={rest.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#25466B] mb-2">
                      <span>
                        {rest.cityLabel}, {rest.countryLabel} · {rest.cuisineLabel}
                      </span>
                      <span className="tabular-nums font-medium">{rest.priceCategory}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                      {rest.name}
                    </h2>
                    <p className="text-sm text-[#172943]/80 leading-relaxed mb-5">
                      {rest.shortDescription}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#B8C2D0]/40 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] text-[#25466B]">{rest.cuisineLabel}</p>
                      <p className="text-sm font-semibold text-[#101D35] tabular-nums">
                        {formatCurrencyAmount(rest.averagePriceUsd, currency, language)}{' '}
                        <span className="text-xs font-normal text-[#172943]/75">
                          / {t.labels.perGuest}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const params = new URLSearchParams();
                        if (date) params.set('date', date);
                        if (time) params.set('time', time);
                        if (guests) params.set('guests', String(guests));
                        const qs = params.toString();
                        navigate(`/restaurants/${rest.slug}${qs ? `?${qs}` : ''}`);
                      }}
                      className="min-h-[40px] px-4 py-2 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] transition-colors whitespace-nowrap"
                    >
                      {t.labels.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
