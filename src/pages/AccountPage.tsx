import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, LogOut, ShieldCheck } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { CURRENCY_LIST, formatExactAmount, formatLocalizedDate } from '../lib/currency';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';
import {
  cancelPendingBooking,
  fetchUserBookings,
  updateUserProfile,
} from '../services/firestoreService';
import { BookingRecord, SupportedCurrency, SupportedLanguage } from '../types/velliona';

export const AccountPage: React.FC = () => {
  const {
    user,
    profile,
    authReady,
    isAdmin,
    signInWithGoogle,
    signOutUser,
    refreshProfile,
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    navigate,
  } = useVelliona();

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [prefLang, setPrefLang] = useState<SupportedLanguage>(language);
  const [prefCurr, setPrefCurr] = useState<SupportedCurrency>(currency);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setCountry(profile.country || '');
      const validLang = SUPPORTED_LANGUAGES.some((l) => l.code === profile.preferredLanguage)
        ? profile.preferredLanguage
        : language;
      setPrefLang(validLang);
      setPrefCurr(profile.preferredCurrency || currency);
    }
  }, [profile, language, currency]);

  const loadBookings = useCallback(async () => {
    if (!user) return;
    setLoadingBookings(true);
    try {
      const list = await fetchUserBookings(user.uid);
      setBookings(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.adminPage.loadErrorText);
    } finally {
      setLoadingBookings(false);
    }
  }, [user, t.adminPage.loadErrorText]);

  useEffect(() => {
    if (user) {
      void loadBookings();
    }
  }, [user, loadBookings]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!displayName.trim() || displayName.trim().length < 2) {
      setErrorMsg(t.hotelsPage.guestNameError);
      return;
    }
    setSaving(true);
    setSavedNotice(false);
    setErrorMsg(null);
    try {
      await updateUserProfile(user.uid, {
        displayName: displayName.trim(),
        phone: phone.trim(),
        country: country.trim(),
        preferredLanguage: prefLang,
        preferredCurrency: prefCurr,
      });
      setLanguage(prefLang);
      setCurrency(prefCurr);
      await refreshProfile();
      setSavedNotice(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    setCancellingId(bookingId);
    setErrorMsg(null);
    try {
      await cancelPendingBooking(bookingId);
      await loadBookings();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errors.saveFailed);
    } finally {
      setCancellingId(null);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F5F5F2] text-sm text-[#25466B]">
        {t.accountPage.loadingText}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-[#F5F5F2] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-[#B8C2D0]/60 p-8 sm:p-10 text-center">
          <h1 className="font-serif text-3xl font-semibold text-[#101D35] mb-3">
            {t.pages.accountTitle}
          </h1>
          <p className="text-sm text-[#172943]/80 leading-relaxed mb-8">
            {t.accountPage.signInPrompt}
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full min-h-[46px] bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors"
          >
            {t.labels.signInToBook}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-12 lg:py-16 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-1">
              {t.pages.accountTitle}
            </h1>
            <p className="text-sm text-[#B8C2D0]">{user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="min-h-[42px] px-4 py-2 bg-[#25466B] text-white text-xs font-medium inline-flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.accountPage.openAdminBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="min-h-[42px] px-4 py-2 border border-[#B8C2D0]/40 text-white text-xs font-medium inline-flex items-center gap-2 hover:bg-[#172943]"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.nav.signOut}</span>
            </button>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
          <div className="bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 flex items-center justify-between gap-4">
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="underline font-medium shrink-0"
            >
              {t.adminPage.dismissBtn}
            </button>
          </div>
        </div>
      )}

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Profile Settings */}
        <div className="lg:col-span-4 bg-white border border-[#B8C2D0]/60 p-7">
          <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-5">
            {t.accountPage.profileTitle}
          </h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1">
                {t.accountPage.displayNameLabel}
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full min-h-[42px] px-3 border border-[#B8C2D0] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1">
                {t.accountPage.phoneLabel}
              </label>
              <input
                type="tel"
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[42px] px-3 border border-[#B8C2D0] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1">
                {t.accountPage.countryLabel}
              </label>
              <input
                type="text"
                maxLength={80}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full min-h-[42px] px-3 border border-[#B8C2D0] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1">
                {t.accountPage.preferredLangLabel}
              </label>
              <select
                value={prefLang}
                onChange={(e) => setPrefLang(e.target.value as SupportedLanguage)}
                className="w-full min-h-[42px] px-3 border border-[#B8C2D0] bg-white text-sm"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#25466B] mb-1">
                {t.accountPage.preferredCurrLabel}
              </label>
              <select
                value={prefCurr}
                onChange={(e) => setPrefCurr(e.target.value as SupportedCurrency)}
                className="w-full min-h-[42px] px-3 border border-[#B8C2D0] bg-white text-sm"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {t.currencies[c.code]}
                  </option>
                ))}
              </select>
            </div>

            {savedNotice && (
              <p className="text-xs text-[#25466B] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.accountPage.savedNotice}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[44px] bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors"
            >
              {saving ? t.accountPage.savingBtn : t.accountPage.saveBtn}
            </button>
          </form>
        </div>

        {/* Booking History */}
        <div className="lg:col-span-8 bg-white border border-[#B8C2D0]/60 p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#B8C2D0]/40 mb-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
                {t.accountPage.historyTitle}
              </h2>
              <p className="text-xs text-[#25466B] mt-1">{t.labels.requestOnlyNotice}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/hotels')}
              className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium self-start sm:self-auto whitespace-nowrap"
            >
              {t.accountPage.newRequestBtn}
            </button>
          </div>

          {loadingBookings ? (
            <p className="text-sm text-[#25466B] py-8">{t.accountPage.loadingBookings}</p>
          ) : bookings.length === 0 ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-sm text-[#172943]/80">{t.accountPage.emptyBookings}</p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/hotels')}
                  className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium"
                >
                  {t.accountPage.browseHotelsBtn}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/restaurants')}
                  className="px-4 py-2 border border-[#101D35] text-xs font-medium"
                >
                  {t.accountPage.browseRestaurantsBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#B8C2D0]/40">
              {bookings.map((bk) => (
                <div key={bk.id} className="py-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#25466B] font-mono">
                        {bk.orderRef} · {t.accountPage.bookingTypeLabels[bk.bookingType]}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                        {bk.itemTitle}
                      </h3>
                      <p className="text-xs text-[#172943]/80">
                        {bk.city} · {formatLocalizedDate(bk.checkInDate, language)}
                        {bk.checkOutDate
                          ? ` – ${formatLocalizedDate(bk.checkOutDate, language)}`
                          : ''}
                        {bk.reservationTime ? ` · ${bk.reservationTime}` : ''} · {bk.guestsCount}{' '}
                        {t.accountPage.guestsSuffix}
                      </p>
                    </div>
                    <div className="text-start sm:text-end">
                      <p className="text-sm font-semibold text-[#101D35] tabular-nums">
                        {formatExactAmount(
                          bk.displayEstimatedAmount,
                          bk.displayCurrency,
                          language
                        )}
                      </p>
                      <p className="text-xs text-[#25466B]">
                        {t.labels.status}: <strong>{t.statuses[bk.status]}</strong>
                      </p>
                    </div>
                  </div>

                  {bk.status === 'pending' && (
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        disabled={cancellingId === bk.id}
                        onClick={() => void handleCancel(bk.id)}
                        className="px-3 py-1.5 border border-red-700 text-red-700 text-xs font-medium hover:bg-red-50 transition-colors"
                      >
                        {cancellingId === bk.id
                          ? t.accountPage.cancellingBtn
                          : t.labels.cancelBooking}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
