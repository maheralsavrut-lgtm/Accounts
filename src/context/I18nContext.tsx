import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DICTIONARIES,
  detectBrowserLocale,
  getLocaleMeta,
  isSupportedLocale,
  SUPPORTED_LOCALES,
} from '../i18n';
import type { LocaleMeta, SupportedLocale, TranslationDictionary } from '../i18n/types';

export type ThemeMode = 'dark' | 'light';

interface I18nContextValue {
  locale: SupportedLocale;
  localeMeta: LocaleMeta;
  locales: LocaleMeta[];
  t: TranslationDictionary;
  setLocale: (next: SupportedLocale) => void;
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const LOCALE_STORAGE_KEY = 'bb_accounts_locale';
const THEME_STORAGE_KEY = 'bb_accounts_theme';

const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLocale(): SupportedLocale {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isSupportedLocale(saved)) return saved;
  }
  return detectBrowserLocale();
}

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  }
  return 'dark';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(getInitialLocale);
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  const localeMeta = useMemo(() => getLocaleMeta(locale), [locale]);
  const t = useMemo(() => DICTIONARIES[locale], [locale]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = localeMeta.dir;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  }, [locale, localeMeta.dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('bg-[#06070A]', 'text-[#E6E9EF]');
      document.body.classList.remove('bg-[#F4F6F9]', 'text-[#0B0E14]');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('bg-[#06070A]', 'text-[#E6E9EF]');
      document.body.classList.add('bg-[#F4F6F9]', 'text-[#0B0E14]');
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme]);

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      localeMeta,
      locales: SUPPORTED_LOCALES,
      t,
      setLocale,
      theme,
      setTheme,
      toggleTheme,
    }),
    [locale, localeMeta, t, setLocale, theme, setTheme, toggleTheme]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
