import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { getLocalizedHotel } from '../data/localizedCatalog';
import { createBookingRequest } from '../services/firestoreService';
import { convertFromUsdIndicative, formatCurrencyAmount } from '../lib/currency';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BookingRecord } from '../types/velliona';

export const HotelDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const {
    hotels,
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

  const rawHotel = useMemo(() => hotels.find((h) => h.slug === slug), [hotels, slug]);

  const initialParams = useMemo(() => new URLSearchParams(currentSearch), [currentSearch]);

  const prefilledNameRef = useRef(false);
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const [guestName, setGuestName] = useState(profile?.displayName || user?.displayName || '');
  const [checkInDate, setCheckInDate] = useState(
    () => initialParams.get('checkIn') || '2026-12-18'
  );
  const [checkOutDate, setCheckOutDate] = useState(
    () => initialParams.get('checkOut') || '2026-12-21'
  );
  const [guestsCount, setGuestsCount] = useState(() =>
    Math.max(1, Number(initialParams.get('guests')) || 2)
  );
  const [roomsCount, setRoomsCount] = useState(() =>
    Math.max(1, Number(initialParams.get('rooms')) || 1)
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

  const nights = useMemo(() => {
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkInDate, checkOutDate]);

  if (!rawHotel) {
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
            onClick={() => navigate('/hotels')}
            className="px-5 py-2.5 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B]"
          >
            {t.labels.backToList}
          </button>
        </div>
      </div>
    );
  }

  const hotel = getLocalizedHotel(rawHotel, language);
  const selectedRoom = hotel.roomTypesLocalized[selectedRoomIdx] || hotel.roomTypesLocalized[0];

  const estimatedUsd =
    (selectedRoom ? selectedRoom.nightlyRateUsd : hotel.basePriceUsd) * nights * roomsCount;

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
    if (new Date(checkOutDate).getTime() <= new Date(checkInDate).getTime()) {
      setErrorMsg(t.errors.invalidDateRange);
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBookingRequest({
        guestName: guestName.trim(),
        bookingType: 'hotel',
        itemId: hotel.id,
        itemTitle: hotel.name,
        city: `${rawHotel.city}, ${rawHotel.country}`,
        checkInDate,
        checkOutDate,
        guestsCount,
        roomsCount,
        selectedOption: selectedRoom?.name || 'Standard Suite',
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
          onClick={() => navigate('/hotels')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#25466B] hover:text-[#101D35] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.labels.backToList}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 cols: Property Editorial & Room Types */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#B8C2D0]/50 overflow-hidden">
              <div className="aspect-[16/10] bg-[#172943]">
                <ImageWithFallback
                  src={hotel.imageUrl}
                  alt={hotel.imageAlt}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div className="p-8">
                <p className="text-xs text-[#25466B] mb-2">
                  {hotel.cityLabel}, {hotel.countryLabel} · {hotel.categoryLabel} ·{' '}
                  {t.labels.sampleHotelBadge}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101D35] mb-3">
                  {hotel.name}
                </h1>
                <p className="text-xs text-[#25466B] mb-5">{hotel.locationNote}</p>
                <p className="text-base text-[#172943]/85 leading-relaxed mb-6">
                  {hotel.description}
                </p>

                <div className="pt-6 border-t border-[#B8C2D0]/40">
                  <h2 className="font-serif text-xl font-semibold text-[#101D35] mb-3">
                    {t.labels.amenities}
                  </h2>
                  <p className="text-sm text-[#172943]/85">
                    {hotel.amenitiesLocalized.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Room Categories */}
            <div className="bg-white border border-[#B8C2D0]/50 p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-4">
                {t.labels.roomType} ({t.hotelsPage.sampleCategoriesTitle})
              </h2>
              <div className="space-y-4">
                {hotel.roomTypesLocalized.map((room, idx) => (
                  <button
                    key={room.name}
                    type="button"
                    onClick={() => setSelectedRoomIdx(idx)}
                    className={`w-full text-start p-5 border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      selectedRoomIdx === idx
                        ? 'border-[#101D35] bg-[#F5F5F2]'
                        : 'border-[#B8C2D0]/60 hover:border-[#25466B]'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#101D35]">
                        {room.displayName}
                      </p>
                      <p className="text-xs text-[#25466B] mt-1 tabular-nums">
                        {room.sizeSqm} {t.hotelsPage.sqmUnit} · {t.hotelsPage.maxGuestsPrefix}{' '}
                        {room.maxGuests} {t.hotelsPage.maxGuestsSuffix} · {room.displayBedding}
                      </p>
                    </div>
                    <div className="text-end">
                      <p className="text-base font-semibold text-[#101D35] tabular-nums">
                        {formatCurrencyAmount(room.nightlyRateUsd, currency, language)}
                      </p>
                      <p className="text-[11px] text-[#25466B]">{t.labels.perNight}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stay Policies & Booking Conditions */}
            <div className="bg-white border border-[#B8C2D0]/50 p-8 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
                {t.hotelsPage.policiesTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#B8C2D0]/40 text-xs">
                <div>
                  <p className="font-semibold text-[#25466B] mb-1">
                    {t.hotelsPage.checkInOutLabel}
                  </p>
                  <p className="text-[#172943]/85 leading-relaxed">{t.hotelsPage.checkInOutValue}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#25466B] mb-1">
                    {t.hotelsPage.cancellationLabel}
                  </p>
                  <p className="text-[#172943]/85 leading-relaxed">
                    {t.hotelsPage.cancellationValue}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#25466B] mb-1">
                    {t.hotelsPage.bookingTermsLabel}
                  </p>
                  <p className="text-[#172943]/85 leading-relaxed">
                    {t.hotelsPage.bookingTermsValue}
                  </p>
                </div>
              </div>
            </div>

            {/* Demonstration Guest Reviews */}
            <div className="bg-white border border-[#B8C2D0]/50 p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
                  {t.hotelsPage.guestImpressionsTitle}
                </h2>
                <span className="text-xs text-[#25466B] tabular-nums">
                  {hotel.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <p className="text-xs text-[#25466B] mb-5">{t.hotelsPage.guestImpressionsNotice}</p>
              <div className="border-t border-[#B8C2D0]/40 pt-4 text-sm text-[#172943]/85">
                {t.hotelsPage.sampleReviewQuote}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Sticky Booking Request Form */}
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
                <div className="text-xs space-y-1.5 pt-2 border-t border-[#B8C2D0]/40">
                  <p>
                    <span className="text-[#25466B]">{t.labels.orderReference}:</span>{' '}
                    <span className="font-mono font-medium">{createdBooking.orderRef}</span>
                  </p>
                  <p>
                    <span className="text-[#25466B]">{t.labels.status}:</span>{' '}
                    <span>{t.statuses[createdBooking.status]}</span>
                  </p>
                </div>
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
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm text-[#101D35]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.checkIn}
                    </label>
                    <input
                      type="date"
                      required
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.labels.checkOut}
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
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
                      {t.labels.rooms}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm tabular-nums"
                    />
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
                    placeholder={t.hotelsPage.specialRequestsPlaceholder}
                    className="w-full p-3 border border-[#B8C2D0] text-sm"
                  />
                </div>

                <div className="bg-[#F5F5F2] p-4 border border-[#B8C2D0]/50 space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#172943]">
                      {t.hotelsPage.indicativeEstimateNights} ({nights} {t.hotelsPage.nightsWord} ×{' '}
                      {roomsCount} {t.hotelsPage.roomWord})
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
