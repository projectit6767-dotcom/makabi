import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import { useVelliona } from '../context/VellionaContext';
import { submitCustomerInquiry } from '../services/firestoreService';
import { CustomerInquiryRecord } from '../types/velliona';
import { TelegramIcon } from '../components/Layout';

export const ContactPage: React.FC = () => {
  const { t, platformConfig, user, profile } = useVelliona();

  const prefilledUserRef = useRef(false);
  const [category, setCategory] =
    useState<CustomerInquiryRecord['category']>('General Support');
  const [name, setName] = useState(profile?.displayName || user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const resolvedName = profile?.displayName || user?.displayName;
    if ((resolvedName || user?.email) && !prefilledUserRef.current) {
      prefilledUserRef.current = true;
      if (resolvedName) setName((prev) => prev || resolvedName);
      if (user?.email) setEmail((prev) => prev || user.email || '');
    }
  }, [profile?.displayName, user?.displayName, user?.email]);

  const categories: CustomerInquiryRecord['category'][] = [
    'General Support',
    'Hotel Concierge',
    'Restaurant Reservation',
    'Bespoke Experience',
    'Account & Billing',
    'Partnership',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.includes('@') || !subject.trim() || message.trim().length < 10) {
      setErrorMsg(t.contactPage.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const code = await submitCustomerInquiry({
        category,
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setRefCode(code);
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.contactPage.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F5F2] min-h-screen">
      <section className="bg-[#101D35] text-[#F5F5F2] py-16 lg:py-20 border-b border-[#B8C2D0]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-3">
            {t.pages.contactTitle}
          </h1>
          <p className="text-base text-[#B8C2D0] max-w-2xl">{t.pages.contactSubtitle}</p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#B8C2D0]/50 p-8 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#101D35]">
              {t.contactPage.channelsTitle}
            </h2>
            <p className="text-xs text-[#25466B]">{t.contactPage.channelsNote}</p>
            <div className="space-y-4 pt-2 border-t border-[#B8C2D0]/40 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#25466B] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#25466B]">{t.contactPage.businessInquiriesLabel}</p>
                  <p className="font-mono text-[#101D35]">{platformConfig.businessEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#25466B] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#25466B]">{t.contactPage.supportDeskLabel}</p>
                  <p className="font-mono text-[#101D35]">{platformConfig.supportEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#25466B] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-[#25466B]">{t.contactPage.partnerInquiriesLabel}</p>
                  <p className="font-mono text-[#101D35]">{platformConfig.partnersEmail}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#172943] text-[#F5F5F2] p-8 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-white">
              {t.contactPage.telegramTitle}
            </h3>
            <p className="text-sm text-[#B8C2D0] leading-relaxed">{t.contactPage.telegramDesc}</p>
            <a
              href={platformConfig.telegramBotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-3 bg-[#25466B] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[#2f5682] transition-colors"
            >
              <TelegramIcon className="w-4 h-4" />
              <span>{t.nav.telegramCta}</span>
            </a>
          </div>

          <div className="bg-white border border-[#B8C2D0]/50 p-6 flex items-start gap-3">
            <MessageSquare className="w-4 h-4 text-[#25466B] mt-1 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#101D35] mb-1">
                {t.contactPage.liveChatTitle}
              </p>
              <p className="text-xs text-[#172943]/80 leading-relaxed">
                {t.contactPage.liveChatDesc}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#B8C2D0]/60 p-8 sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-[#101D35] mb-2">
            {t.contactPage.formTitle}
          </h2>
          <p className="text-sm text-[#172943]/80 mb-8">{t.contactPage.formSubtitle}</p>

          {refCode ? (
            <div className="bg-[#F5F5F2] border border-[#25466B]/40 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#25466B]" />
                <h3 className="font-serif text-xl font-semibold text-[#101D35]">
                  {t.contactPage.successTitle}
                </h3>
              </div>
              <p className="text-sm text-[#172943]/85">
                {t.contactPage.successBodyPrefix}{' '}
                <span className="font-mono font-semibold">{refCode}</span>.
              </p>
              <button
                type="button"
                onClick={() => setRefCode(null)}
                className="px-4 py-2 border border-[#101D35] text-xs font-medium"
              >
                {t.contactPage.sendAnotherBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.contactPage.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as CustomerInquiryRecord['category'])
                  }
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] bg-white text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {t.contactPage.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#25466B] mb-1">
                    {t.contactPage.nameLabel}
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
                    {t.contactPage.emailLabel}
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

              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.contactPage.subjectLabel}
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[44px] px-3 border border-[#B8C2D0] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#25466B] mb-1">
                  {t.contactPage.messageLabel}
                </label>
                <textarea
                  rows={5}
                  required
                  minLength={10}
                  maxLength={2500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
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
                {submitting ? t.labels.submitting : t.contactPage.submitBtn}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
