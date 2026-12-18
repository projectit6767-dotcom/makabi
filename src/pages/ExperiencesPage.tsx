import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { getLocalizedExperience } from '../data/localizedCatalog';
import { convertFromUsdIndicative, formatCurrencyAmount } from '../lib/currency';
import { createBookingRequest, submitCustomerInquiry } from '../services/firestoreService';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const ExperiencesPage: React.FC = () => {
  const { experiences, catalogLoading, t, currency, language, user, profile } = useVelliona();

  const localizedExperiences = useMemo(
    () => experiences.map((exp) => getLocalizedExperience(exp, language)),
    [experiences, language]
  );

  const formRef = useRef<HTMLDivElement | null>(null);
  const prefilledUserRef = useRef(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [name, setName] = useState(profile?.displayName || user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [destinationCity, setDestinationCity] = useState('');
  const [travelDate, setTravelDate] = useState('2026-12-22');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (
      localizedExperiences.length > 0 &&
      !localizedExperiences.some((s) => s.id === selectedServiceId)
    ) {
      setSelectedServiceId(localizedExperiences[0].id);
    }
  }, [localizedExperiences, selectedServiceId]);

  useEffect(() => {
    const resolvedName = profile?.displayName || user?.displayName;
    if ((resolvedName || user?.email) && !prefilledUserRef.current) {
      prefilledUserRef.current = true;
      if (resolvedName) setName((prev) => prev || resolvedName);
      if (user?.email) setEmail((prev) => prev || user.email || '');
    }
  }, [profile?.displayName, user?.displayName, user?.email]);

  const selectedServiceObj =
    localizedExperiences.find((s) => s.id === selectedServiceId) || localizedExperiences[0];

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setErrorMsg(t.experiencesPage.validationError);
      return;
    }
    const effectiveService = selectedServiceObj || {
      id: 'general-concierge',
      title: t.experiencesPage.generalConciergeOption,
      category: 'Bespoke Concierge',
      startingEstimateUsd: 0,
    };
    setSubmitting(true);
    try {
      const ref = await submitCustomerInquiry({
        category: 'Bespoke Experience',
        name: name.trim(),
        email: email.trim(),
        subject: `${effectiveService.title}${destinationCity ? ` — ${destinationCity.trim()}` : ''}`,
        message: `${t.experiencesPage.targetDateLabel}: ${travelDate}\n${t.experiencesPage.destinationCityLabel}: ${destinationCity || '-'}\n\n${message.trim()}`,
      });
      if (user) {
        await createBookingRequest({
          guestName: name.trim(),
          bookingType: 'experience',
          itemId: effectiveService.id,
          itemTitle: effectiveService.title,
          city: destinationCity.trim() || 'Global Concierge',
          checkInDate: travelDate,
          guestsCount: 1,
          selectedOption: effectiveService.category,
          specialRequests: message.trim() || undefined,
          displayCurrency: currency,
          displayEstimatedAmount: convertFromUsdIndicative(
            effectiveService.startingEstimateUsd,
            currency
          ),
          settlementCurrency: 'USD',
          settlementEstimatedAmount: effectiveService.startingEstimateUsd,
        });
      }
      setReferenceCode(ref);
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.experiencesPage.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-14 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.experiencesTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.experiencesSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Travel & Lifestyle Services */}
          <div className="lg:col-span-7 space-y-6">
            {catalogLoading && localizedExperiences.length === 0 ? (
              <div className="bg-white border border-[#B8C2D0]/50 p-10 text-center text-sm text-[#25466B]">
                {t.adminPage.syncingText}
              </div>
            ) : localizedExperiences.length === 0 ? (
              <div className="bg-white border border-[#B8C2D0]/50 p-10 text-center text-sm text-[#25466B]">
                {t.experiencesPage.catalogEmptyNotice}
              </div>
            ) : (
              localizedExperiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="bg-white border border-[#B8C2D0]/50 grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
                >
                  <div className="sm:col-span-4 aspect-[4/3] sm:aspect-auto bg-[#172943]">
                    <ImageWithFallback
                      src={exp.imageUrl}
                      alt={exp.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-8 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#25466B] mb-1.5">
                        0{idx + 1}. {exp.category}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
                        {exp.title}
                      </h2>
                      <p className="text-sm text-[#172943]/85 leading-relaxed mb-3">
                        {exp.description}
                      </p>
                      <p className="text-xs text-[#25466B] mb-4">{exp.highlights.join(' · ')}</p>
                    </div>
                    <div className="pt-3 border-t border-[#B8C2D0]/40 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#101D35] tabular-nums">
                        {t.experiencesPage.indicativeFrom}{' '}
                        <strong>
                          {formatCurrencyAmount(exp.startingEstimateUsd, currency, language)}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedServiceId(exp.id);
                          setReferenceCode(null);
                          formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="px-4 py-2 bg-[#101D35] text-white text-xs font-medium hover:bg-[#25466B] transition-colors"
                      >
                        {t.experiencesPage.inquireBtn}
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Experience Inquiry Form */}
          <div
            ref={formRef}
            className="lg:col-span-5 bg-white border border-[#B8C2D0]/60 p-8 lg:sticky lg:top-24"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-2">
              {t.experiencesPage.formTitle}
            </h2>
            <p className="text-xs text-[#25466B] mb-6">{t.experiencesPage.formSubtitle}</p>

            {referenceCode ? (
              <div className="bg-[#F5F5F2] border border-[#25466B]/40 p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#25466B]" />
                  <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                    {t.experiencesPage.successTitle}
                  </h3>
                </div>
                <p className="text-sm text-[#172943]/85">
                  {t.experiencesPage.referenceCodeLabel}{' '}
                  <span className="font-mono font-semibold">{referenceCode}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setReferenceCode(null)}
                  className="px-4 py-2 border border-[#101D35] text-xs font-medium"
                >
                  {t.experiencesPage.submitAnotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.experiencesPage.serviceCategoryLabel}
                  </label>
                  <select
                    value={selectedServiceId || 'general-concierge'}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm"
                  >
                    {localizedExperiences.length === 0 ? (
                      <option value="general-concierge">
                        {t.experiencesPage.generalConciergeOption}
                      </option>
                    ) : (
                      localizedExperiences.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.experiencesPage.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.experiencesPage.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={200}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.experiencesPage.destinationCityLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={destinationCity}
                      onChange={(e) => setDestinationCity(e.target.value)}
                      placeholder={t.experiencesPage.destinationPlaceholder}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#25466B] mb-1">
                      {t.experiencesPage.targetDateLabel}
                    </label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.experiencesPage.itineraryDetailsLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.experiencesPage.itineraryPlaceholder}
                    className="w-full p-3 border border-[#B8C2D0] text-sm"
                  />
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
                  {submitting ? t.labels.submitting : t.experiencesPage.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
