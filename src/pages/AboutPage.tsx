import React from 'react';
import { useVelliona } from '../context/VellionaContext';
import { IMG_EXP_ARRIVAL, IMG_HOTEL_ALPINE } from '../data/catalog';
import { BRAND_NAME, OFFICIAL_SLOGAN } from '../i18n/translations';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const AboutPage: React.FC = () => {
  const { t, navigate } = useVelliona();

  return (
    <div className="bg-[#F5F5F2]">
      <section className="bg-[#101D35] text-[#F5F5F2] py-16 lg:py-24 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B8C2D0] mb-3">
            {BRAND_NAME} · {OFFICIAL_SLOGAN}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white max-w-3xl mb-4">
            {t.pages.aboutTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#B8C2D0] max-w-2xl leading-relaxed">
            {t.pages.aboutSubtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 bg-white border border-[#B8C2D0]/50 p-8 sm:p-10 flex flex-col justify-center">
            <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-3">
              {t.about.whoKicker}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-4">
              {t.about.whoTitle}
            </h2>
            <p className="text-base text-[#172943]/85 leading-relaxed mb-4">{t.about.whoP1}</p>
            <p className="text-base text-[#172943]/85 leading-relaxed">{t.about.whoP2}</p>
          </div>
          <div className="lg:col-span-6 min-h-[320px] bg-[#172943]">
            <ImageWithFallback
              src={IMG_HOTEL_ALPINE}
              alt={t.about.whoImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#B8C2D0]/50 p-8 sm:p-10">
            <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-3">
              {t.about.missionKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101D35] mb-4">
              {t.about.missionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#172943]/85 leading-relaxed">
              {t.about.missionBody}
            </p>
          </div>

          <div className="bg-white border border-[#B8C2D0]/50 p-8 sm:p-10">
            <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-3">
              {t.about.visionKicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101D35] mb-4">
              {t.about.visionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#172943]/85 leading-relaxed">
              {t.about.visionBody}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#B8C2D0]/50 p-8 sm:p-12">
          <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-3">
            {t.about.valuesKicker}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-8">
            {t.about.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#B8C2D0]/40">
            {t.about.valuesList.map((val) => (
              <div key={val.title}>
                <h3 className="font-serif text-xl font-semibold text-[#101D35] mb-2">{val.title}</h3>
                <p className="text-sm text-[#172943]/80 leading-relaxed">{val.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 min-h-[300px] bg-[#172943]">
            <ImageWithFallback
              src={IMG_EXP_ARRIVAL}
              alt={t.about.approachImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 bg-white border border-[#B8C2D0]/50 p-8 sm:p-10 space-y-6">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-2">
                {t.about.approachKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101D35] mb-3">
                {t.about.approachTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#172943]/85 leading-relaxed">
                {t.about.approachBody}
              </p>
            </div>
            <div className="pt-6 border-t border-[#B8C2D0]/40">
              <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-2">
                {t.about.commitmentKicker}
              </p>
              <p className="text-sm sm:text-base text-[#172943]/85 leading-relaxed mb-6">
                {t.about.commitmentBody}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3 bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors"
                >
                  {t.nav.contact}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/partners')}
                  className="px-6 py-3 border border-[#101D35] text-[#101D35] text-sm font-medium hover:bg-[#101D35] hover:text-white transition-colors"
                >
                  {t.nav.partners}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
