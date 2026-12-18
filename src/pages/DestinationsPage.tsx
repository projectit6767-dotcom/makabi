import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import {
  DESTINATION_CATEGORY_LABELS,
  getLocalizedDestination,
  localizeRegion,
} from '../data/localizedCatalog';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DestinationCategory } from '../types/velliona';

export const DestinationsPage: React.FC = () => {
  const { destinations, catalogLoading, t, language, navigate } = useVelliona();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const categories: ('All' | DestinationCategory)[] = [
    'All',
    'Popular',
    'Cultural',
    'Beach',
    'Luxury Escapes',
    'Nature & Adventure',
  ];

  const regions = useMemo(() => {
    const set = new Set(destinations.map((d) => d.region));
    return ['All', ...Array.from(set)];
  }, [destinations]);

  const filtered = useMemo(() => {
    return destinations
      .filter((d) => {
        const catOk = selectedCategory === 'All' || d.category === selectedCategory;
        const regOk = selectedRegion === 'All' || d.region === selectedRegion;
        return catOk && regOk;
      })
      .map((d) => getLocalizedDestination(d, language));
  }, [destinations, selectedCategory, selectedRegion, language]);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-14 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.destinationsTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.destinationsSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Category & Region Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#B8C2D0]/50 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#101D35] text-white'
                    : 'bg-white border border-[#B8C2D0]/60 text-[#101D35] hover:border-[#25466B]'
                }`}
              >
                {cat === 'All'
                  ? t.labels.allCategories
                  : DESTINATION_CATEGORY_LABELS[cat][language]}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-64">
            <select
              aria-label={t.destinationsPage.filterByRegionAria}
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full min-h-[40px] px-3 bg-white border border-[#B8C2D0]/60 text-sm text-[#101D35]"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === 'All' ? t.destinationsPage.allRegions : localizeRegion(r, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {catalogLoading && destinations.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center text-sm text-[#25466B]">
            {t.adminPage.syncingText}
          </div>
        ) : destinations.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.destinationsPage.catalogEmptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80">{t.destinationsPage.catalogEmptyBody}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#B8C2D0]/50 p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.destinationsPage.emptyTitle}
            </h2>
            <p className="text-sm text-[#172943]/80 mb-6">{t.destinationsPage.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedRegion('All');
              }}
              className="px-5 py-2.5 bg-[#101D35] text-white text-sm font-medium"
            >
              {t.destinationsPage.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                className="bg-white border border-[#B8C2D0]/50 flex flex-col justify-between group"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#172943]">
                  <ImageWithFallback
                    src={dest.imageUrl}
                    alt={dest.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#25466B] mb-2">
                      {dest.regionLabel} · {dest.countryLabel} · {dest.categoryLabel}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                      {dest.displayName}
                    </h2>
                    <p className="text-sm text-[#172943]/80 leading-relaxed mb-5">{dest.summary}</p>
                  </div>
                  <div className="pt-4 border-t border-[#B8C2D0]/40 flex items-center justify-between">
                    <span className="text-xs text-[#25466B]">{dest.bestSeason}</span>
                    <button
                      type="button"
                      onClick={() => navigate(`/destinations/${dest.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101D35] hover:text-[#25466B]"
                    >
                      <span>{t.home.exploreGuide}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
