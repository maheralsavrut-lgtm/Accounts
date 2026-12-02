import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import type { SupportedLocale } from '../i18n/types';
import { FlagIcon } from './FlagIcon';

export function LanguageSelector() {
  const { locale, locales, t } = useI18n();
  const { syncLanguagePreference } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleSelect = (code: SupportedLocale) => {
    setOpen(false);
    void syncLanguagePreference(code);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t.nav.languageLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        title={t.nav.languageLabel}
        className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-300/60 dark:border-slate-700/80 bg-white/80 dark:bg-[#10131B] hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors cursor-pointer"
      >
        <FlagIcon locale={locale} className="w-6 h-6" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute end-0 mt-2 w-60 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] shadow-xl py-1.5 z-50"
        >
          {locales.map((item) => {
            const active = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(item.code)}
                className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB]/10 text-[#1D4ED8] dark:text-[#60A5FA] font-medium'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <FlagIcon locale={item.code} className="w-5 h-5" />
                  <span className="truncate">{item.nativeName}</span>
                </span>
                {active && <Check className="w-4 h-4 shrink-0 text-[#2563EB]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
