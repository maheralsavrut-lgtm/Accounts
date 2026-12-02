import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark } from '../components/BrandMark';
import { buildPublicProfileUrl } from '../services/validation';

function formatCreatedAt(raw: unknown, locale: string): string {
  if (!raw) return '—';
  try {
    const date =
      typeof raw === 'object' && raw !== null && 'toDate' in raw
        ? (raw as { toDate: () => Date }).toDate()
        : new Date(String(raw));
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return '—';
  }
}

export function DashboardPage() {
  const { user, profile } = useAuth();
  const { t, locale } = useI18n();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  if (!user || !profile) {
    return null;
  }

  const publicUrl = buildPublicProfileUrl(profile.username);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    } finally {
      window.setTimeout(() => setCopyState('idle'), 2500);
    }
  };

  const providerLabels = profile.authProviders
    .map((id) => {
      if (id === 'password') return t.settings.security.providerPassword;
      if (id === 'google.com') return t.settings.security.providerGoogle;
      if (id === 'facebook.com') return t.settings.security.providerFacebook;
      if (id === 'github.com') return t.settings.security.providerGithub;
      return id;
    })
    .join(' · ');

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
        <div className="flex items-center gap-4">
          <AccountsIdentityMark className="w-12 h-12" />
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.dashboard.welcomePrefix} {profile.displayName}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.dashboard.subtitle}
            </p>
          </div>
        </div>

        <Link
          to={`/${profile.username}`}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#2563EB] hover:text-[#1D4ED8] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>{t.dashboard.openPublicProfile}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Identity Overview Card */}
      <section className="rounded-2xl bb-surface-card p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {t.dashboard.identityCardTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.publicUsernameLabel}
            </p>
            <p dir="ltr" className="text-base font-mono-tabular font-semibold text-slate-900 dark:text-white">
              @{profile.username}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.accountIdLabel}
            </p>
            <p dir="ltr" className="text-base font-mono-tabular font-medium text-slate-800 dark:text-slate-200">
              {profile.generatedAccountId}
            </p>
          </div>

          <div className="space-y-1 md:col-span-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.publicProfileUrlLabel}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/${profile.username}`}
                dir="ltr"
                className="text-sm font-mono-tabular text-[#1D4ED8] dark:text-[#60A5FA] hover:underline break-all"
              >
                {publicUrl}
              </Link>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t.username.copiedUrl}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copyState === 'failed' ? t.username.copyFailed : t.username.copyUrl}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.emailStatusLabel}
            </p>
            <p className="text-sm text-slate-800 dark:text-slate-200">
              <span dir="ltr">{profile.email || '—'}</span>
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              <span
                className={
                  user.emailVerified
                    ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                    : 'text-amber-600 dark:text-amber-400 font-medium'
                }
              >
                {user.emailVerified ? t.dashboard.verifiedBadge : t.dashboard.unverifiedBadge}
              </span>
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.providersLabel}
            </p>
            <p className="text-sm text-slate-800 dark:text-slate-200">{providerLabels}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.firebaseUidLabel}
            </p>
            <p dir="ltr" className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400 break-all">
              {profile.uid}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.createdAtLabel}
            </p>
            <p className="text-sm font-mono-tabular text-slate-800 dark:text-slate-200">
              {formatCreatedAt(profile.createdAt, locale)}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {t.dashboard.quickActionsTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            to="/settings/profile"
            className="group rounded-xl bb-surface-card p-6 hover:border-[#2563EB] transition-colors space-y-3"
          >
            <UserIcon className="w-5 h-5 text-[#2563EB]" />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#2563EB] transition-colors">
                {t.dashboard.manageProfile}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.dashboard.manageProfileDesc}
              </p>
            </div>
          </Link>

          <Link
            to="/settings/username"
            className="group rounded-xl bb-surface-card p-6 hover:border-[#2563EB] transition-colors space-y-3"
          >
            <AtSign className="w-5 h-5 text-[#2563EB]" />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#2563EB] transition-colors">
                {t.dashboard.manageUsername}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.dashboard.manageUsernameDesc}
              </p>
            </div>
          </Link>

          <Link
            to="/settings/security"
            className="group rounded-xl bb-surface-card p-6 hover:border-[#2563EB] transition-colors space-y-3"
          >
            <Shield className="w-5 h-5 text-[#2563EB]" />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#2563EB] transition-colors">
                {t.dashboard.manageSecurity}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.dashboard.manageSecurityDesc}
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
