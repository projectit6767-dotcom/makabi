import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { FAQ_ITEMS, FaqEntry } from '../data/catalog';
import { FAQ_CATEGORY_LABELS, getLocalizedFaq } from '../data/localizedCatalog';

const FAQ_CATEGORIES: ('All' | FaqEntry['category'])[] = [
  'All',
  'General Questions',
  'Hotel Reservations',
  'Restaurant Reservations',
  'Cancellations',
  'Account Management',
  'International Services',
  'Customer Support',
];

export const FaqPage: React.FC = () => {
  const { t, language } = useVelliona();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.map((entry) => getLocalizedFaq(entry, language)).filter((item) => {
      const catOk = selectedCategory === 'All' || item.categoryKey === selectedCategory;
      const textOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.categoryKey.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [searchQuery, selectedCategory, language]);

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-16 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.faqTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.faqSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="bg-white border border-[#B8C2D0]/60 p-6 mb-8 space-y-5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#25466B] absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.faqPage.searchPlaceholder}
              className="w-full min-h-[44px] ps-10 pe-4 border border-[#B8C2D0] text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#101D35] text-white'
                    : 'bg-[#F5F5F2] text-[#101D35] hover:bg-[#E8EBF0]'
                }`}
              >
                {cat === 'All' ? t.faqPage.allCategory : FAQ_CATEGORY_LABELS[cat][language]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#B8C2D0]/60 divide-y divide-[#B8C2D0]/40">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#172943]/80">
              {t.faqPage.emptyMessage}
            </div>
          ) : (
            filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full text-start px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F5F5F2]/50 transition-colors"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#25466B] mb-1">
                        {item.categoryLabel}
                      </p>
                      <h2 className="font-serif text-xl font-semibold text-[#101D35]">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#25466B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#172943]/85 leading-relaxed max-w-3xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
