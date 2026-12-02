import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import type { SupportedLocale } from '../i18n/types';
import { isValidDisplayName } from '../services/validation';
import { SettingsLayout } from './SettingsLayout';

export function ProfileSettingsPage() {
  const { profile, saveProfile, mapAuthError } = useAuth();
  const { t, locale, locales, theme, setTheme } = useI18n();

  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLocale>(
    profile?.preferredLanguage || locale
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setPreferredLanguage(profile.preferredLanguage || locale);
    }
  }, [profile, locale]);

  if (!profile) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSaved(false);

    if (!isValidDisplayName(displayName)) {
      setErrorMsg(t.errors.displayNameRequired);
      return;
    }

    setSaving(true);
    try {
      await saveProfile(displayName, preferredLanguage);
      setSaved(true);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsLayout>
      <div className="rounded-2xl bb-surface-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.settings.profile.sectionTitle}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.settings.profile.sectionDesc}
          </p>
        </div>

        {saved && (
          <div className="flex items-center gap-2 p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.settings.profile.savedSuccess}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-center gap-2 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-xs"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
          <div className="space-y-1.5">
            <label
              htmlFor="settings-display-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.settings.profile.displayNameLabel}
            </label>
            <input
              id="settings-display-name"
              type="text"
              maxLength={80}
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="settings-email"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.settings.profile.emailLabel}
            </label>
            <input
              id="settings-email"
              type="email"
              dir="ltr"
              readOnly
              value={profile.email || '—'}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#090B10] text-sm text-slate-600 dark:text-slate-400 cursor-not-allowed"
            />
            <p className="text-xs text-slate-500 dark:text-slate-500">
              {t.settings.profile.emailReadOnlyNote}
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="settings-language"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.settings.profile.languageLabel}
            </label>
            <select
              id="settings-language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as SupportedLocale)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            >
              {locales.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName} — {item.englishName}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              {t.settings.profile.themeLabel}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-start transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1D4ED8] dark:text-white'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.settings.profile.themeDark}
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-start transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1D4ED8] dark:text-white'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.settings.profile.themeLight}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.settings.profile.saving}</span>
              </>
            ) : (
              <span>{t.settings.profile.saveChanges}</span>
            )}
          </button>
        </form>
      </div>
    </SettingsLayout>
  );
}
