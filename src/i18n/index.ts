import type { LocaleMeta, SupportedLocale, TranslationDictionary } from './types';
import { arEG } from './locales/ar-EG';
import { enUS } from './locales/en-US';
import { frFR } from './locales/fr-FR';
import { itIT } from './locales/it-IT';
import { ruRU } from './locales/ru-RU';
import { zhCN } from './locales/zh-CN';
import { deDE } from './locales/de-DE';

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: 'ar-EG', nativeName: 'العربية (مصر)', englishName: 'Arabic (Egypt)', dir: 'rtl' },
  { code: 'en-US', nativeName: 'English (US)', englishName: 'English (United States)', dir: 'ltr' },
  { code: 'fr-FR', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'it-IT', nativeName: 'Italiano', englishName: 'Italian', dir: 'ltr' },
  { code: 'ru-RU', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr' },
  { code: 'zh-CN', nativeName: '简体中文', englishName: 'Simplified Chinese', dir: 'ltr' },
  { code: 'de-DE', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr' },
];

export const DICTIONARIES: Record<SupportedLocale, TranslationDictionary> = {
  'ar-EG': arEG,
  'en-US': enUS,
  'fr-FR': frFR,
  'it-IT': itIT,
  'ru-RU': ruRU,
  'zh-CN': zhCN,
  'de-DE': deDE,
};

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return typeof value === 'string' && value in DICTIONARIES;
}

export function detectBrowserLocale(): SupportedLocale {
  if (typeof navigator === 'undefined') return 'en-US';

  const candidates = [...(navigator.languages || []), navigator.language].filter(Boolean);
  for (const raw of candidates) {
    const normalized = raw.toLowerCase();
    if (normalized === 'ar-eg' || normalized.startsWith('ar')) return 'ar-EG';
    if (normalized === 'en-us' || normalized.startsWith('en')) return 'en-US';
    if (normalized === 'fr-fr' || normalized.startsWith('fr')) return 'fr-FR';
    if (normalized === 'it-it' || normalized.startsWith('it')) return 'it-IT';
    if (normalized === 'ru-ru' || normalized.startsWith('ru')) return 'ru-RU';
    if (normalized === 'zh-cn' || normalized.startsWith('zh')) return 'zh-CN';
    if (normalized === 'de-de' || normalized.startsWith('de')) return 'de-DE';
  }
  return 'en-US';
}

export function getLocaleMeta(locale: SupportedLocale): LocaleMeta {
  return SUPPORTED_LOCALES.find((item) => item.code === locale) || SUPPORTED_LOCALES[1];
}
