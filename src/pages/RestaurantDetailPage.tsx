import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { getLocalizedRestaurant } from '../data/localizedCatalog';
import { createBookingRequest } from '../services/firestoreService';
import { convertFromUsdIndicative, formatCurrencyAmount } from '../lib/currency';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BookingRecord } from '../types/velliona';

export const RestaurantDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const {
    restaurants,
    catalogLoading,
    currentSearch,
    t,
    currency,
    language,
    navigate,
    user,
    profile,
    signInWithGoogle,
  } = useVelliona();

  const rawRestaurant = useMemo(
    () => restaurants.find((r) => r.slug === slug),
    [restaurants, slug]
  );

  const initialParams = useMemo(() => new URLSearchParams(currentSearch), [currentSearch]);

  const prefilledNameRef = useRef(false);
  const [guestName, setGuestName] = useState(profile?.displayName || user?.displayName || '');
  const [date, setDate] = useState(() => initialParams.get('date') || '2026-12-19');
  const [reservationTime, setReservationTime] = useState(
    () => initialParams.get('time') || '20:00'
  );
  const [guestsCount, setGuestsCount] = useState(() =>
    Math.max(1, Number(initialParams.get('guests')) || 2)
  );
  const [seatingOption, setSeatingOption] = useState(
    rawRestaurant?.seatingOptions[0] || 'Main Dining Room'
  );
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    const resolved = profile?.displayName || user?.displayName;
    if (resolved && !prefilledNameRef.current) {
      prefilledNameRef.current = true;
      setGuestName((prev) => prev || resolved);
    }
  }, [profile?.displayName, user?.displayName]);

  useEffect(() => {
    if (rawRestaurant?.seatingOptions[0]) {
      setSeatingOption(rawRestaurant.seatingOptions[0]);
    }
  }, [rawRestaurant?.id]);

  if (!rawRestaurant) {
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
            onClick={() => navigate('/restaurants')}
            className="px-5 py-2.5 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B]"
          >
            {t.labels.backToList}
          </button>
        </div>
      </div>
    );
  }

  const restaurant = getLocalizedRestaurant(rawRestaurant, language);
  const estimatedUsd = restaurant.averagePriceUsd * guestsCount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user) {
      await signInWithGoogle();
      return;
    }
    if (!guestName.trim() || guestName.trim().length < 2) {
      setErrorMsg(t.hotelsPage.guestNameError);
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBookingRequest({
        guestName: guestName.trim(),
        bookingType: 'restaurant',
        itemId: restaurant.id,
        itemTitle: restaurant.name,
        city: `${rawRestaurant.city}, ${rawRestaurant.country}`,
        checkInDate: date,
        reservationTime,
        guestsCount,
        selectedOption: seatingOption,
        specialRequests: specialRequests.trim() || undefined,
        displayCurrency: currency,
        displayEstimatedAmount: convertFromUsdIndicative(estimatedUsd, currency),
        settlementCurrency: 'USD',
        settlementEstimatedAmount: estimatedUsd,
      });
      setCreatedBooking(booking);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.hotelsPage.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen py-10 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => navigate('/restaurants')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#25466B] hover:text-[#101D35] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.labels.backToList}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#B8C2D0]/50 overflow-hidden">
              <div className="aspect-[16/10] bg-[#172943]">
                <ImageWithFallback
                  src={restaurant.imageUrl}
                  alt={restaurant.imageAlt}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div className="p-8">
                <p className="text-xs text-[#25466B] mb-2">
                  {restaurant.cityLabel}, {restaurant.countryLabel} · {restaurant.cuisineLabel} ·{' '}
                  {restaurant.priceCategory} · {t.labels.sampleRestaurantBadge}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-4">
                  {restaurant.name}
                </h1>
                <p className="text-base text-[#172943]/85 leading-relaxed mb-6">
                  {restaurant.description}
                </p>
                <div className="pt-6 border-t border-[#B8C2D0]/40 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">
                      {t.restaurantsPage.atmosphereLabel}
                    </p>
                    <p className="text-sm text-[#101D35]">{restaurant.atmosphere}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">{t.labels.seatingOption}</p>
                    <p className="text-sm text-[#101D35]">
                      {restaurant.seatingOptionsLocalized.map((s) => s.label).join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">{t.restaurantsPage.hoursLabel}</p>
                    <p className="text-sm text-[#101D35]">{restaurant.openingHours}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#25466B] mb-1">
                      {t.restaurantsPage.menuHighlightsLabel}
                    </p>
                    <p className="text-sm text-[#101D35]">{restaurant.menuHighlights}</p>
                  </div>
                </div>
                {restaurant.policy && (
                  <div className="mt-5 pt-5 border-t border-[#B8C2D0]/40">
                    <p className="text-xs text-[#25466B] mb-1">{t.restaurantsPage.policiesLabel}</p>
                    <p className="text-sm text-[#172943]/85">{restaurant.policy}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#B8C2D0]/50 p-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
                  {t.restaurantsPage.sampleReviewsTitle}
                </h2>
                <span className="text-xs text-[#25466B] tabular-nums">
                  {restaurant.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <p className="text-xs text-[#25466B] mb-4">{t.restaurantsPage.sampleReviewsNotice}</p>
              <p className="text-sm text-[#172943]/85 border-t border-[#B8C2D0]/40 pt-4">
                {t.restaurantsPage.sampleReviewQuote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#B8C2D0]/60 p-8 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.labels.submitBookingRequest}
            </h2>
            <p className="text-xs text-[#25466B] mb-6 leading-relaxed">
              {t.labels.requestOnlyNotice}
            </p>

            {createdBooking ? (
              <div className="bg-[#F5F5F2] border border-[#25466B]/40 p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#101D35]">
                  <CheckCircle2 className="w-5 h-5 text-[#25466B]" />
                  <h3 className="font-serif text-xl font-semibold">
                    {t.labels.bookingSuccessTitle}
                  </h3>
                </div>
                <p className="text-sm text-[#172943]/85">{t.labels.bookingSuccessBody}</p>
                <p className="text-xs">
                  <span className="text-[#25466B]">{t.labels.orderReference}:</span>{' '}
                  <span className="font-mono font-medium">{createdBooking.orderRef}</span>
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/account')}
                    className="px-4 py-2.5 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B]"
                  >
                    {t.nav.account}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.labels.guestName}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t.hotelsPage.guestNamePlaceholder}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.date}
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.time}
                    </label>
                    <input
                      type="time"
                      required
                      value={reservationTime}
                      onChange={(e) => setReservationTime(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.guests}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.seatingOption}
                    </label>
                    <select
                      value={seatingOption}
                      onChange={(e) => setSeatingOption(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm"
                    >
                      {restaurant.seatingOptionsLocalized.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.labels.specialRequests}
                  </label>
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder={t.restaurantsPage.specialRequestsPlaceholder}
                    className="w-full p-3 border border-[#B8C2D0] text-sm"
                  />
                </div>

                <div className="bg-[#F5F5F2] p-4 border border-[#B8C2D0]/50 space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#172943]">
                      {t.restaurantsPage.indicativeEstimateGuests} ({guestsCount}{' '}
                      {t.restaurantsPage.guestsWord})
                    </span>
                    <span className="font-semibold text-[#101D35] tabular-nums">
                      {formatCurrencyAmount(estimatedUsd, currency, language)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#25466B]">
                    {t.hotelsPage.settlementLinePrefix} {estimatedUsd.toLocaleString('en-US')} ·{' '}
                    {t.labels.displayVsSettlementNotice}
                  </p>
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors disabled:opacity-60"
                >
                  {submitting
                    ? t.labels.submitting
                    : user
                    ? t.labels.submitBookingRequest
                    : t.labels.signInToBook}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
