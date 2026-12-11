import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { SupportedLanguage } from '../types/velliona';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function getBoundaryCopy() {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem('velliona_lang') as SupportedLanguage | null;
    if (saved && saved in TRANSLATIONS) {
      return TRANSLATIONS[saved].errors;
    }
  }
  return TRANSLATIONS.en.errors;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || '',
    };
  }

  componentDidCatch(error: Error) {
    console.error('VELLIONA ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      const copy = getBoundaryCopy();
      const savedLang =
        typeof window !== 'undefined' ? window.localStorage.getItem('velliona_lang') : null;
      const dir = savedLang === 'ar' ? 'rtl' : 'ltr';
      return (
        <div
          dir={dir}
          className="min-h-screen bg-[#F5F5F2] text-[#101D35] flex items-center justify-center p-6"
        >
          <div className="max-w-lg w-full bg-white border border-[#B8C2D0]/60 p-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#25466B] mb-3">VELLIONA</p>
            <h1 className="font-serif text-3xl font-semibold mb-3">{copy.boundaryTitle}</h1>
            <p className="text-sm text-[#172943]/80 mb-6">{copy.boundaryBody}</p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-5 py-2.5 bg-[#101D35] text-white text-sm font-medium hover:bg-[#25466B] transition-colors"
            >
              {copy.returnHome}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
