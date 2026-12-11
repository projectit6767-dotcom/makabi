import React from 'react';
import { useVelliona } from '../context/VellionaContext';
import { TelegramIcon } from '../components/Layout';

export const WhyVellionaPage: React.FC = () => {
  const { t, navigate, platformConfig } = useVelliona();

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-16 lg:py-24 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-4">
            {t.pages.whyTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#B8C2D0] max-w-2xl">{t.pages.whySubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#B8C2D0]/50 bg-white">
          {t.whyPage.pillars.map((p) => (
            <div key={p.num} className="p-8 sm:p-10 border-e border-b border-[#B8C2D0]/50">
              <p className="font-mono text-xs text-[#25466B] mb-4">{p.num}</p>
              <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-3">{p.title}</h2>
              <p className="text-sm text-[#172943]/85 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#172943] text-[#F5F5F2] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
              {t.whyPage.ctaTitle}
            </h2>
            <p className="text-sm text-[#B8C2D0] max-w-xl">{t.whyPage.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/hotels')}
              className="min-h-[44px] px-6 py-3 bg-[#F5F5F2] text-[#101D35] text-sm font-medium"
            >
              {t.whyPage.exploreHotels}
            </button>
            <a
              href={platformConfig.telegramBotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-6 py-3 border border-[#B8C2D0]/45 text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>{t.nav.telegramCta}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
