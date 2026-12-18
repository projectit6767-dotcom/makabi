import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import {
  getLocalizedHotel,
  HOTEL_CATEGORY_LABELS,
  localizeAmenity,
} from '../data/localizedCatalog';
import { formatCurrencyAmount } from '../lib/currency';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { HotelCategory } from '../types/velliona';

export const HotelsPage: React.FC = () => {
  const { hotels, catalogLoading, t, currency, language, navigate } = useVelliona();

  const priceCeiling = useMemo(
    () => Math.max(1500, ...hotels.map((h) => Math.ceil((h.basePriceUsd || 0) / 50) * 50)),
    [hotels]
  );

  const [queryText, setQueryText] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(priceCeiling);
  const [minRating, setMinRating] = useState<number>(4.0);
  const [selectedAmenity, setSelectedAmenity] = useState<string>('All');

  const allAmenities = useMemo(() => {
    const set = new Set<string>();
    hotels.forEach((h) => h.amenities.forEach((a) => set.add(a)));
    return ['All', ...Array.from(set)];
  }, [hotels]);

  const categories: ('All' | HotelCategory)[] = [
    'All',
    'Luxury Palace',
    'Boutique Sanctuary',
    'Urban Flagship',
    'Coastal Resort',
  ];

  const filteredHotels = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return hotels
      .map((h) => getLocalizedHotel(h, language))
      .filter((h) => {
        const matchesQuery =
          !q ||
          h.name.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.country.toLowerCase().includes(q) ||
          h.region.toLowerCase().includes(q) ||
          h.cityLabel.toLowerCase().includes(q) ||
          h.countryLabel.toLowerCase().includes(q) ||
          h.regionLabel.toLowerCase().includes(q) ||
          h.categoryLabel.toLowerCase().includes(q);
        const matchesCategory = selectedCategory === 'All' || h.category === selectedCategory;
        const matchesPrice = h.basePriceUsd <= maxPriceUsd;
        const matchesRating = h.rating >= minRating;
        const matchesAmenity =
          selectedAmenity === 'All' || h.amenities.includes(selectedAmenity);
        return matchesQuery && matchesCategory && matchesPrice && matchesRating && matchesAmenity;
      });
  }, [hotels, language, queryText, selectedCategory, maxPriceUsd, minRating, selectedAmenity]);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-14 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.hotelsTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.hotelsSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Search & Availability Request Filter Bar */}
        <div className="bg-white border border-[#B8C2D0]/60 p-6 mb-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.hotelsPage.destinationLabel}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#25466B] absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder={t.labels.searchPlaceholder}
                  className="w-full min-h-[44px] ps-9 pe-3 border border-[#B8C2D0] bg-[#F5F5F2]/40 text-sm text-[#101D35]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.checkIn}
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-[#F5F5F2]/40 text-sm text-[#101D35]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.checkOut}
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-[#F5F5F2]/40 text-sm text-[#101D35]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                  {t.labels.guests}
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-[#F5F5F2]/40 text-sm text-[#101D35] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                  {t.labels.rooms}
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={rooms}
                  onChange={(e) => setRooms(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-[#F5F5F2]/40 text-sm text-[#101D35] tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#B8C2D0]/40">
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.category}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm text-[#101D35]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? t.labels.allCategories : HOTEL_CATEGORY_LABELS[cat][language]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.amenities}
              </label>
              <select
                value={selectedAmenity}
                onChange={(e) => setSelectedAmenity(e.target.value)}
                className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm text-[#101D35]"
              >
                {allAmenities.map((am) => (
                  <option key={am} value={am}>
                    {am === 'All' ? t.labels.allCategories : localizeAmenity(am, language)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.labels.rating}: {minRating.toFixed(1)}+
              </label>
              <input
                type="range"
                min={3.5}
                max={4.9}
                step={0.1}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full accent-[#101D35] mt-2"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1.5">
                {t.hotelsPage.maxRateLabel}:{' '}
                <span className="tabular-nums">
                  {formatCurrencyAmount(maxPriceUsd, currency, language)}
                </span>
              </label>
              <input
                type="range"
                min={350}
                max={priceCeiling}
                step={50}
                value={Math.min(maxPriceUsd, priceCeiling)}
                onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
                className="w-full accent-[#101D35] mt-2"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {catalogLoading && hotels.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center text-sm text-[#25466B]">
            {t.adminPage.syncingText}
          </div>
        ) : hotels.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.hotelsPage.catalogEmptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80">{t.hotelsPage.catalogEmptyBody}</p>
          </div>
        ) : filteredHotels.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.hotelsPage.emptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80 mb-6">{t.hotelsPage.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setQueryText('');
                setSelectedCategory('All');
                setSelectedAmenity('All');
                setMaxPriceUsd(priceCeiling);
                setMinRating(4.0);
              }}
              className="px-5 py-2.5 bg-[#101D35] text-white text-sm font-medium"
            >
              {t.hotelsPage.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredHotels.map((hotel) => (
              <article
                key={hotel.id}
                className="bg-white border border-[#B8C2D0]/50 flex flex-col justify-between group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#172943]">
                  <ImageWithFallback
                    src={hotel.imageUrl}
                    alt={hotel.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#25466B] mb-2">
                      <span>
                        {hotel.cityLabel}, {hotel.countryLabel} · {hotel.categoryLabel}
                      </span>
                      <span className="tabular-nums font-medium">{hotel.rating.toFixed(1)}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                      {hotel.name}
                    </h2>
                    <p className="text-sm text-[#172943]/80 leading-relaxed mb-4">
                      {hotel.shortDescription}
                    </p>
                    <p className="text-xs text-[#25466B] mb-5">
                      {hotel.amenitiesLocalized.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#B8C2D0]/40 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] text-[#25466B]">{hotel.categoryLabel}</p>
                      <p className="text-base font-semibold text-[#101D35] tabular-nums">
                        {formatCurrencyAmount(hotel.basePriceUsd, currency, language)}{' '}
                        <span className="text-xs font-normal text-[#172943]/75">
                          / {t.labels.perNight}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const params = new URLSearchParams();
                        if (checkIn) params.set('checkIn', checkIn);
                        if (checkOut) params.set('checkOut', checkOut);
                        if (guests) params.set('guests', String(guests));
                        if (rooms) params.set('rooms', String(rooms));
                        const qs = params.toString();
                        navigate(`/hotels/${hotel.slug}${qs ? `?${qs}` : ''}`);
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
