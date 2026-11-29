import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import en from './en.json';
import hi from './hi.json';
import mr from './mr.json';
import ta from './ta.json';
import te from './te.json';
import bn from './bn.json';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLang: string;
  recallWords: [string, string, string];
}

export const LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    speechLang: 'en-IN',
    recallWords: ['Apple', 'Table', 'Penny'],
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    speechLang: 'hi-IN',
    recallWords: ['सेब', 'मेज़', 'सिक्का'],
  },
  {
    code: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    speechLang: 'mr-IN',
    recallWords: ['सफरचंद', 'टेबल', 'नाणे'],
  },
  {
    code: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    speechLang: 'ta-IN',
    recallWords: ['ஆப்பிள்', 'மேசை', 'நாணயம்'],
  },
  {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    speechLang: 'te-IN',
    recallWords: ['ఆపిల్', 'బల్ల', 'నాణెం'],
  },
  {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    speechLang: 'bn-IN',
    recallWords: ['আপেল', 'টেবিল', 'পয়সা'],
  },
];

type TranslationDict = typeof en;

const BUNDLES: Record<LanguageCode, TranslationDict> = {
  en,
  hi,
  mr,
  ta,
  te,
  bn,
};

const LANG_KEY = 'cogniguard_lang_v1';

export function getStoredLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && saved in BUNDLES) return saved as LanguageCode;
  } catch {
    // ignore
  }
  return 'en';
}

function getByPath(obj: unknown, path: string): unknown {
  const parts = path.split('.');
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur && typeof cur === 'object' && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return cur;
}

export function translate(
  lang: LanguageCode,
  key: string,
  params?: Record<string, string | number>
): string {
  const raw = getByPath(BUNDLES[lang], key) ?? getByPath(BUNDLES.en, key);
  let text = typeof raw === 'string' ? raw : key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

export function translateArray(lang: LanguageCode, key: string): string[] {
  const raw = getByPath(BUNDLES[lang], key) ?? getByPath(BUNDLES.en, key);
  return Array.isArray(raw) ? raw.map(String) : [];
}

interface I18nContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  meta: LanguageMeta;
  t: (key: string, params?: Record<string, string | number>) => string;
  tArray: (key: string) => string[];
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => {},
  meta: LANGUAGES[0],
  t: (key, params) => translate('en', key, params),
  tArray: (key) => translateArray('en', key),
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(getStoredLanguage);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => translate(lang, key, params),
    [lang]
  );

  const tArray = useCallback((key: string) => translateArray(lang, key), [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, meta, t, tArray }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextValue => useContext(I18nContext);
