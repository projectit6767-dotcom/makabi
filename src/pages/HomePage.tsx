import React from 'react';
import { ArrowRight, ArrowUpRight, Compass, Globe, ShieldCheck, Utensils } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { IMG_HERO_COASTAL } from '../data/catalog';
import {
  getLocalizedDestination,
  getLocalizedHotel,
  getLocalizedRestaurant,
  getLocalizedTestimonial,
} from '../data/localizedCatalog';
import { formatCurrencyAmount } from '../lib/currency';
import { BRAND_NAME, OFFICIAL_SLOGAN } from '../i18n/translations';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { TelegramIcon } from '../components/Layout';

export const HomePage: React.FC = () => {
  const {
    t,
    navigate,
    hotels,
    restaurants,
    destinations,
    testimonials,
    catalogLoading,
    currency,
    language,
    platformConfig,
  } = useVelliona();

  const featuredDestinations = destinations
    .slice(0, 3)
    .map((d) => getLocalizedDestination(d, language));
  const featuredHotels = hotels.slice(0, 3).map((h) => getLocalizedHotel(h, language));
  const featuredRestaurants = restaurants
    .slice(0, 3)
    .map((r) => getLocalizedRestaurant(r, language));
  const localizedTestimonials = testimonials.map((item) =>
    getLocalizedTestimonial(item, language)
  );

  const serviceIcons = [Compass, Utensils, Globe, ShieldCheck];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#101D35] text-[#F5F5F2] min-h-[76vh] lg:min-h-[82vh] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src={IMG_HERO_COASTAL}
            alt={t.hero.imageAlt}
            className="w-full h-full object-cover object-center"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101D35] via-[#101D35]/65 to-[#101D35]/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.28em] uppercase text-[#B8C2D0] mb-4">
              {BRAND_NAME} · {OFFICIAL_SLOGAN}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08] mb-6">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#E8EBF0]/90 max-w-2xl leading-relaxed mb-9">
              {t.hero.supportingText}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/destinations')}
                className="min-h-[44px] px-7 py-3.5 bg-[#F5F5F2] text-[#101D35] text-sm font-medium hover:bg-white transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/experiences')}
                className="min-h-[44px] px-7 py-3.5 border border-[#B8C2D0]/50 text-[#F5F5F2] text-sm font-medium hover:bg-[#172943] transition-colors whitespace-nowrap"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO VELLIONA */}
      <section className="bg-[#F5F5F2] border-b border-[#B8C2D0]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#25466B] mb-3">
              {t.home.introKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] leading-tight">
              {t.home.introTitle}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#172943]/85 leading-relaxed max-w-2xl">
              {t.home.introBody}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#B8C2D0]/50">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#101D35] tabular-nums">
                  {t.home.statLanguagesCount}
                </p>
                <p className="text-xs text-[#25466B] mt-1">{t.home.statLanguagesLabel}</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#101D35] tabular-nums">
                  {t.home.statCurrenciesCount}
                </p>
                <p className="text-xs text-[#25466B] mt-1">{t.home.statCurrenciesLabel}</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#101D35]">
                  {t.home.statChannelValue}
                </p>
                <p className="text-xs text-[#25466B] mt-1">{t.home.statChannelLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="bg-white border-b border-[#B8C2D0]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-3">
                {t.home.servicesTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/80 max-w-xl">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/experiences')}
              className="text-sm font-medium text-[#25466B] hover:text-[#101D35] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-s border-[#B8C2D0]/40">
            {t.home.serviceItems.map((service, idx) => {
              const Icon = serviceIcons[idx] || Compass;
              return (
                <button
                  key={service.num}
                  type="button"
                  onClick={() => navigate(service.path)}
                  className="text-start p-8 border-e border-b border-[#B8C2D0]/40 hover:bg-[#F5F5F2] transition-colors group flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#25466B] mb-5">
                      <span className="font-mono">{service.num}</span>
                      <Icon className="w-4 h-4 text-[#25466B]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2.5 group-hover:text-[#25466B] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#172943]/80 leading-relaxed">{service.desc}</p>
                  </div>
                  <span className="mt-6 text-xs font-medium text-[#101D35] inline-flex items-center gap-1">
                    <span>{t.labels.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED DESTINATIONS */}
      <section className="bg-[#F5F5F2] border-b border-[#B8C2D0]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-3">
                {t.home.destinationsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/80 max-w-xl">
                {t.home.destinationsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/destinations')}
              className="text-sm font-medium text-[#25466B] hover:text-[#101D35] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.viewAll}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {featuredDestinations.length === 0 ? (
            <div className="bg-white border border-[#B8C2D0]/50 p-10 text-center text-sm text-[#25466B]">
              {catalogLoading ? t.adminPage.syncingText : t.home.catalogEmptyNotice}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {featuredDestinations.map((dest, idx) => (
                <article
                  key={dest.id}
                  className={`${
                    idx === 0 ? 'lg:col-span-6' : 'lg:col-span-3'
                  } bg-white border border-[#B8C2D0]/50 flex flex-col justify-between group`}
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
                      <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                        {dest.displayName}
                      </h3>
                      <p className="text-sm text-[#172943]/80 leading-relaxed mb-5">{dest.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/destinations/${dest.slug}`)}
                      className="text-xs font-medium text-[#101D35] hover:text-[#25466B] inline-flex items-center gap-1.5 self-start"
                    >
                      <span>{t.home.exploreGuide}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. EXCEPTIONAL HOTELS */}
      <section className="bg-white border-b border-[#B8C2D0]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-3">
                {t.home.hotelsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/80 max-w-xl">
                {t.home.hotelsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/hotels')}
              className="text-sm font-medium text-[#25466B] hover:text-[#101D35] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.viewAll}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {featuredHotels.length === 0 ? (
            <div className="bg-[#F5F5F2]/60 border border-[#B8C2D0]/50 p-10 text-center text-sm text-[#25466B]">
              {catalogLoading ? t.adminPage.syncingText : t.home.catalogEmptyNotice}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredHotels.map((hotel) => (
                <article
                  key={hotel.id}
                  className="border border-[#B8C2D0]/50 bg-[#F5F5F2]/40 flex flex-col justify-between group"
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
                          {hotel.cityLabel}, {hotel.countryLabel}
                        </span>
                        <span className="tabular-nums font-medium">{hotel.rating.toFixed(1)} / 5</span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                        {hotel.name}
                      </h3>
                      <p className="text-sm text-[#172943]/80 leading-relaxed mb-5">
                        {hotel.shortDescription}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#B8C2D0]/40 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] text-[#25466B]">{hotel.categoryLabel}</p>
                        <p className="text-sm font-medium text-[#101D35] tabular-nums">
                          {t.labels.fromPrice}{' '}
                          {formatCurrencyAmount(hotel.basePriceUsd, currency, language)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(`/hotels/${hotel.slug}`)}
                        className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] transition-colors whitespace-nowrap"
                      >
                        {t.labels.viewDetails}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. RESTAURANT EXPERIENCES */}
      <section className="bg-[#F5F5F2] border-b border-[#B8C2D0]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-3">
                {t.home.restaurantsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/80 max-w-xl">
                {t.home.restaurantsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/restaurants')}
              className="text-sm font-medium text-[#25466B] hover:text-[#101D35] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.viewAll}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {featuredRestaurants.length === 0 ? (
            <div className="bg-white border border-[#B8C2D0]/50 p-10 text-center text-sm text-[#25466B]">
              {catalogLoading ? t.adminPage.syncingText : t.home.catalogEmptyNotice}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredRestaurants.map((rest) => (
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
                      <p className="text-xs text-[#25466B] mb-2">
                        {rest.cityLabel} · {rest.cuisineLabel} · {rest.priceCategory}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                        {rest.name}
                      </h3>
                      <p className="text-sm text-[#172943]/80 leading-relaxed mb-5">
                        {rest.shortDescription}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#B8C2D0]/40 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] text-[#25466B]">{rest.cuisineLabel}</p>
                        <p className="text-sm font-medium text-[#101D35] tabular-nums">
                          {formatCurrencyAmount(rest.averagePriceUsd, currency, language)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(`/restaurants/${rest.slug}`)}
                        className="px-4 py-2 border border-[#101D35] text-[#101D35] text-xs font-medium hover:bg-[#101D35] hover:text-white transition-colors whitespace-nowrap"
                      >
                        {t.labels.viewDetails}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. WHY CHOOSE VELLIONA & 8. HOW IT WORKS */}
      <section className="bg-[#101D35] text-[#F5F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              {t.home.whyTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B8C2D0] leading-relaxed max-w-xl">
              {t.home.whySubtitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {t.home.whyItems.map((item) => (
                <div key={item.title} className="border-t border-[#B8C2D0]/25 pt-4">
                  <h3 className="font-serif text-xl font-medium text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#B8C2D0]/85 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#172943] border border-[#B8C2D0]/20 p-8 sm:p-10">
            <h2 className="font-serif text-3xl font-semibold text-white mb-2">
              {t.home.howTitle}
            </h2>
            <p className="text-sm text-[#B8C2D0] mb-8">{t.home.howSubtitle}</p>
            <div className="space-y-6 divide-y divide-[#B8C2D0]/15">
              {t.home.howSteps.map((s, i) => (
                <div key={s.step} className={i > 0 ? 'pt-6' : ''}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#B8C2D0]">{s.step}.</span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-white mb-1">{s.title}</h3>
                      <p className="text-sm text-[#B8C2D0]/85 leading-relaxed">{s.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS (Shown only when real testimonials exist in Firestore) */}
      {localizedTestimonials.length > 0 && (
        <section className="bg-white border-b border-[#B8C2D0]/40">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-2">
                {t.home.testimonialsTitle}
              </h2>
              {localizedTestimonials.some((item) => item.isDemonstration) && (
                <p className="text-xs text-[#25466B]">{t.home.testimonialsNotice}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {localizedTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="p-7 bg-[#F5F5F2] border border-[#B8C2D0]/50 flex flex-col justify-between"
                >
                  <p className="font-serif text-lg text-[#101D35] leading-relaxed mb-6">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#B8C2D0]/40">
                    <p className="text-sm font-semibold text-[#101D35]">{item.authorName}</p>
                    <p className="text-xs text-[#25466B]">
                      {item.authorOrigin}
                      {item.travelContext ? ` · ${item.travelContext}` : ''}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. PARTNERSHIP INVITATION & 11. FINAL CTA */}
      <section className="bg-[#F5F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#B8C2D0]/60 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#25466B] mb-3">
                {t.home.partnerKicker}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-4">
                {t.home.partnerTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/80 leading-relaxed mb-8">
                {t.home.partnerBody}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/partners')}
              className="self-start min-h-[44px] px-6 py-3 bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors inline-flex items-center gap-2"
            >
              <span>{t.home.partnerCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#172943] text-[#F5F5F2] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#B8C2D0] mb-3">
                {OFFICIAL_SLOGAN}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-white mb-4">
                {t.home.finalTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#B8C2D0] leading-relaxed mb-8">
                {t.home.finalBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/hotels')}
                className="min-h-[44px] px-6 py-3 bg-[#F5F5F2] text-[#101D35] text-sm font-medium hover:bg-white transition-colors"
              >
                {t.hero.primaryCta}
              </button>
              <a
                href={platformConfig.telegramBotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 py-3 border border-[#B8C2D0]/45 text-white text-sm font-medium hover:bg-[#25466B] transition-colors inline-flex items-center gap-2"
              >
                <TelegramIcon className="w-4 h-4" />
                <span>{t.nav.telegramCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
