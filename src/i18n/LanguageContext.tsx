import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../data/gameData';
import { TRANSLATIONS, type TranslationDict } from './translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: TranslationDict;
}

const STORAGE_KEY = 'pactkeeper_lang';

function detectSystemLang(): Lang {
  if (typeof navigator === 'undefined') return 'en';

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];

  for (const locale of candidates) {
    const normalized = locale.toLowerCase();
    if (normalized.startsWith('vi')) return 'vi';
    if (normalized.startsWith('en')) return 'en';
  }

  try {
    const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale?.toLowerCase() ?? '';
    if (intlLocale.startsWith('vi')) return 'vi';
  } catch {
    // Ignore Intl errors in restricted environments
  }

  return 'en';
}

function readManualLang(): Lang | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readManualLang() ?? detectSystemLang());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onLanguageChange = () => {
      if (!readManualLang()) {
        setLangState(detectSystemLang());
      }
    };
    window.addEventListener('languagechange', onLanguageChange);
    return () => window.removeEventListener('languagechange', onLanguageChange);
  }, []);

  const persistManualLang = (next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
    setLangState(next);
  };

  const setLang = (next: Lang) => persistManualLang(next);
  const toggleLang = () => persistManualLang(lang === 'en' ? 'vi' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
