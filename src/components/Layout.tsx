import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Menu,
  Send,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { CURRENCY_LIST } from '../lib/currency';
import { BRAND_NAME, OFFICIAL_SLOGAN, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { SupportedCurrency, SupportedLanguage } from '../types/velliona';

export const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <Send className={className} strokeWidth={1.75} aria-hidden="true" />
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    currentPath,
    navigate,
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    user,
    isAdmin,
    authError,
    clearAuthError,
    signInWithGoogle,
    platformConfig,
  } = useVelliona();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const telegramUrl = platformConfig.telegramBotUrl;

  const isActive = (path: string) =>
    path === '/' ? currentPath === '/' : currentPath.startsWith(path);

  const go = (path: string) => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F2] text-[#101D35]">
      {/* Strict 3-Zone Header: Brand Wordmark | Single-Line Nav | Primary Utility Action */}
      <header className="sticky top-0 z-40 h-16 bg-[#101D35]/95 backdrop-blur-md border-b border-[#B8C2D0]/20 text-[#F5F5F2]">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#F5F5F2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8C2D0]"
          >
            {BRAND_NAME}
          </a>

          {/* Zone 2: Concise Single-Line Desktop Nav Links */}
          <nav
            aria-label={t.nav.primaryNavAria}
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#B8C2D0]"
          >
            {[
              { path: '/hotels', label: t.nav.hotels },
              { path: '/restaurants', label: t.nav.restaurants },
              { path: '/destinations', label: t.nav.destinations },
              { path: '/experiences', label: t.nav.experiences },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive(item.path)
                    ? 'text-white border-[#B8C2D0]'
                    : 'border-transparent hover:text-white hover:border-[#B8C2D0]/50'
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Secondary Pages & Telegram Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className="flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-[#B8C2D0] hover:text-white transition-colors"
              >
                <span>{t.nav.more}</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {moreOpen && (
                <div
                  onMouseLeave={() => setMoreOpen(false)}
                  className="absolute start-0 top-full mt-2 w-60 bg-[#172943] border border-[#B8C2D0]/25 shadow-xl py-2 z-50"
                >
                  {[
                    { path: '/about', label: t.nav.about },
                    { path: '/why-velliona', label: t.nav.whyVelliona },
                    { path: '/partners', label: t.nav.partners },
                    { path: '/contact', label: t.nav.contact },
                    { path: '/faq', label: t.nav.faq },
                  ].map((sub) => (
                    <a
                      key={sub.path}
                      href={sub.path}
                      onClick={(e) => {
                        e.preventDefault();
                        go(sub.path);
                      }}
                      className="block px-4 py-2.5 text-sm text-[#F5F5F2] hover:bg-[#25466B] transition-colors whitespace-nowrap"
                    >
                      {sub.label}
                    </a>
                  ))}
                  <div className="my-1 border-t border-[#B8C2D0]/15" />
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#B8C2D0] hover:text-white hover:bg-[#25466B] transition-colors whitespace-nowrap"
                  >
                    <TelegramIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.nav.telegramCta}</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language / Currency Selector + Primary Account Action */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Desktop Language & Currency Selector */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label={t.nav.languageCurrencyAria}
                className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#B8C2D0] hover:text-white border border-[#B8C2D0]/25 hover:border-[#B8C2D0]/50 transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="uppercase">{language}</span>
                <span aria-hidden="true">·</span>
                <span>{currency}</span>
              </button>

              {langMenuOpen && (
                <div
                  onMouseLeave={() => setLangMenuOpen(false)}
                  className="absolute end-0 top-full mt-2 w-72 bg-[#172943] border border-[#B8C2D0]/25 shadow-xl p-4 z-50 text-[#F5F5F2]"
                >
                  <label
                    htmlFor="header-lang-select"
                    className="block text-xs text-[#B8C2D0] mb-1.5"
                  >
                    {t.nav.languageLabel}
                  </label>
                  <select
                    id="header-lang-select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
                    className="w-full bg-[#101D35] border border-[#B8C2D0]/30 px-3 py-2 text-sm text-white mb-4"
                  >
                    {SUPPORTED_LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.nativeName}
                      </option>
                    ))}
                  </select>

                  <label
                    htmlFor="header-curr-select"
                    className="block text-xs text-[#B8C2D0] mb-1.5"
                  >
                    {t.nav.currencyLabel}
                  </label>
                  <select
                    id="header-curr-select"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                    className="w-full bg-[#101D35] border border-[#B8C2D0]/30 px-3 py-2 text-sm text-white mb-2"
                  >
                    {CURRENCY_LIST.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {t.currencies[c.code]}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#B8C2D0]/80 leading-snug">
                    {t.labels.indicativeRateNote}
                  </p>
                </div>
              )}
            </div>

            {/* Verified Admin Shortcut (hidden from ordinary users) */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => go('/admin')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#25466B] text-white hover:bg-[#2f5682] transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.nav.admin}</span>
              </button>
            )}

            {/* Primary Action: Sign In / Account */}
            {user ? (
              <button
                type="button"
                onClick={() => go('/account')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F5F5F2] text-[#101D35] hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <UserIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.nav.account}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F5F5F2] text-[#101D35] hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.nav.signIn}</span>
              </button>
            )}

            {/* Mobile Drawer Trigger (>=44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.openMenuAria}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F5F2] hover:bg-[#172943] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-First Full Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#101D35] text-[#F5F5F2] flex flex-col overflow-y-auto">
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-[#B8C2D0]/20 shrink-0">
            <span className="font-serif text-xl font-semibold tracking-[0.18em]">
              {BRAND_NAME}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={t.nav.closeMenuAria}
              className="w-11 h-11 inline-flex items-center justify-center text-[#F5F5F2]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 px-6 py-6 flex flex-col gap-6">
            <nav className="flex flex-col divide-y divide-[#B8C2D0]/15">
              {[
                { path: '/', label: t.nav.home },
                { path: '/hotels', label: t.nav.hotels },
                { path: '/restaurants', label: t.nav.restaurants },
                { path: '/destinations', label: t.nav.destinations },
                { path: '/experiences', label: t.nav.experiences },
                { path: '/about', label: t.nav.about },
                { path: '/why-velliona', label: t.nav.whyVelliona },
                { path: '/partners', label: t.nav.partners },
                { path: '/contact', label: t.nav.contact },
                { path: '/faq', label: t.nav.faq },
                ...(user ? [{ path: '/account', label: t.nav.account }] : []),
                ...(isAdmin ? [{ path: '/admin', label: t.nav.admin }] : []),
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.path);
                  }}
                  className="py-3.5 text-lg font-serif tracking-wide text-[#F5F5F2] hover:text-[#B8C2D0] min-h-[44px] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#B8C2D0]/20">
              <div>
                <label className="block text-xs text-[#B8C2D0] mb-1.5">
                  {t.nav.languageLabel}
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
                  className="w-full min-h-[44px] bg-[#172943] border border-[#B8C2D0]/30 px-3 text-sm text-white"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#B8C2D0] mb-1.5">
                  {t.nav.currencyLabel}
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                  className="w-full min-h-[44px] bg-[#172943] border border-[#B8C2D0]/30 px-3 text-sm text-white"
                >
                  {CURRENCY_LIST.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {t.currencies[c.code]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-3 bg-[#25466B] text-white flex items-center justify-center gap-2 text-sm font-medium"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>{t.nav.telegramCta}</span>
            </a>
          </div>
        </div>
      )}

      {/* Dismissible Auth Error Alert */}
      {authError && (
        <div
          role="alert"
          className="bg-red-50 border-b border-red-200 text-red-800 px-4 py-2.5 text-xs"
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              className="underline font-medium shrink-0"
            >
              {t.adminPage.dismissBtn}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#101D35] text-[#F5F5F2] border-t border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#B8C2D0]/15">
            <div>
              <div className="font-serif text-2xl font-semibold tracking-[0.18em] mb-2">
                {BRAND_NAME}
              </div>
              <p className="font-serif italic text-base text-[#B8C2D0] mb-4">
                {OFFICIAL_SLOGAN}
              </p>
              <p className="text-sm text-[#B8C2D0]/85 leading-relaxed max-w-xs">
                {t.footer.description}
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.16em] uppercase text-[#B8C2D0] mb-4">
                {t.footer.platformHeading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { path: '/hotels', label: t.nav.hotels },
                  { path: '/restaurants', label: t.nav.restaurants },
                  { path: '/destinations', label: t.nav.destinations },
                  { path: '/experiences', label: t.nav.experiences },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.path);
                      }}
                      className="text-[#F5F5F2]/85 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.16em] uppercase text-[#B8C2D0] mb-4">
                {t.footer.companyHeading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { path: '/about', label: t.nav.about },
                  { path: '/why-velliona', label: t.nav.whyVelliona },
                  { path: '/partners', label: t.nav.partners },
                  { path: '/contact', label: t.nav.contact },
                  { path: '/faq', label: t.nav.faq },
                  { path: '/admin', label: t.nav.admin },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.path);
                      }}
                      className="text-[#F5F5F2]/85 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.16em] uppercase text-[#B8C2D0] mb-4">
                {t.footer.conciergeHeading}
              </h3>
              <div className="space-y-3 text-sm text-[#B8C2D0]/90">
                <p>{platformConfig.businessEmail}</p>
                <p>{platformConfig.supportEmail}</p>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#172943] border border-[#B8C2D0]/30 text-[#F5F5F2] hover:bg-[#25466B] transition-colors mt-1"
                >
                  <TelegramIcon className="w-4 h-4" />
                  <span>{t.nav.telegramCta}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C2D0]/80">
            <p>
              © {new Date().getFullYear()} {t.footer.rightsNote}
            </p>
            <p>{t.footer.developmentNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
