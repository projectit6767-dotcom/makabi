import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { submitPartnerInquiry } from '../services/firestoreService';
import { PartnerInquiryRecord } from '../types/velliona';

export const PartnersPage: React.FC = () => {
  const { t, platformConfig } = useVelliona();

  const [organizationName, setOrganizationName] = useState('');
  const [businessType, setBusinessType] =
    useState<PartnerInquiryRecord['businessType']>('Hotel');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (
      !organizationName.trim() ||
      !contactName.trim() ||
      !email.includes('@') ||
      country.trim().length < 2 ||
      city.trim().length < 2 ||
      message.trim().length < 10
    ) {
      setErrorMsg(t.partnersPage.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitPartnerInquiry({
        organizationName: organizationName.trim(),
        businessType,
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        country: country.trim(),
        city: city.trim(),
        website: website.trim() || undefined,
        message: message.trim(),
      });
      setSubmittedId(id);
      setOrganizationName('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.partnersPage.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const businessTypes: PartnerInquiryRecord['businessType'][] = [
    'Hotel',
    'Restaurant',
    'Travel Agency',
    'Tourism Provider',
    'Hospitality Group',
  ];

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-16 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.partnersTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.partnersSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-[#B8C2D0]/50 p-8">
            <p className="text-xs tracking-[0.18em] uppercase text-[#25466B] mb-2">
              {t.partnersPage.kicker}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#101D35] mb-4">
              {t.partnersPage.heading}
            </h2>
            <ul className="space-y-3 text-sm text-[#172943]/85">
              {t.partnersPage.partnerTypes.map((item) => (
                <li key={item} className="pb-2.5 border-b border-[#B8C2D0]/30 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#172943] text-[#F5F5F2] p-8 space-y-3">
            <h3 className="font-serif text-xl font-semibold text-white">
              {t.partnersPage.deskTitle}
            </h3>
            <p className="text-sm text-[#B8C2D0]">{t.partnersPage.deskDesc}</p>
            <p className="font-mono text-sm text-white">{platformConfig.partnersEmail}</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#B8C2D0]/60 p-8 sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-2">
            {t.partnersPage.formTitle}
          </h2>
          <p className="text-sm text-[#172943]/80 mb-8">{t.partnersPage.formSubtitle}</p>

          {submittedId ? (
            <div className="bg-[#F5F5F2] border border-[#25466B]/40 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#25466B]" />
                <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                  {t.partnersPage.successTitle}
                </h3>
              </div>
              <p className="text-sm text-[#172943]/85">
                {t.partnersPage.successBodyPrefix}{' '}
                <span className="font-mono font-semibold">{submittedId}</span>.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="px-4 py-2 border border-[#101D35] text-xs font-medium"
              >
                {t.partnersPage.submitAnotherBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.orgNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.businessTypeLabel}
                  </label>
                  <select
                    value={businessType}
                    onChange={(e) =>
                      setBusinessType(e.target.value as PartnerInquiryRecord['businessType'])
                    }
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm"
                  >
                    {businessTypes.map((bt) => (
                      <option key={bt} value={bt}>
                        {t.partnersPage.businessTypes[bt]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.contactPersonLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.businessEmailLabel}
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.countryLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.cityLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.partnersPage.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    maxLength={40}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.partnersPage.websiteLabel}
                </label>
                <input
                  type="url"
                  maxLength={240}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://"
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.partnersPage.proposalLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.partnersPage.proposalPlaceholder}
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
                className="min-h-[46px] px-8 py-3 bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors disabled:opacity-60"
              >
                {submitting ? t.labels.submitting : t.home.partnerCta}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
