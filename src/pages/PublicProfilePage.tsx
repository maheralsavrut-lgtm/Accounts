import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Copy, Loader2 } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark, OfficialBlackBoxLogo } from '../components/BrandMark';
import { getPublicProfile, type PublicProfileData } from '../services/usernameService';
import { buildPublicProfileUrl, validateUsername } from '../services/validation';
import { NotFoundPage } from './NotFoundPage';

export function PublicProfilePage() {
  const { username = '' } = useParams<{ username: string }>();
  const { t } = useI18n();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<PublicProfileData | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');

  useEffect(() => {
    let cancelled = false;
    const validation = validateUsername(username);
    if (!validation.valid) {
      setProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    getPublicProfile(validation.normalized)
      .then((data) => {
        if (!cancelled) setProfile(data);
      })
      .catch(() => {
        if (!cancelled) setProfile(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 py-24">
        <Loader2 className="w-6 h-6 animate-spin text-[#2563EB]" />
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.publicProfile.loading}</p>
      </div>
    );
  }

  if (!profile) {
    return <NotFoundPage isProfileNotFound />;
  }

  const profileUrl = buildPublicProfileUrl(profile.username);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-16">
      <article className="w-full max-w-md rounded-2xl bb-surface-card p-8 shadow-2xl shadow-black/10 dark:shadow-black/50 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <OfficialBlackBoxLogo className="h-10 w-auto" />
          <AccountsIdentityMark className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            {t.publicProfile.badgeLabel}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {profile.displayName}
          </h1>
          <p dir="ltr" className="text-sm font-mono-tabular text-slate-600 dark:text-slate-300">
            @{profile.username}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.publicProfile.memberOfEcosystem}
          </p>
          <p dir="ltr" className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400 break-all">
            {profileUrl}
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-[#2563EB] transition-colors cursor-pointer"
          >
            {copyState === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.publicProfile.linkCopied}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{t.publicProfile.shareProfile}</span>
              </>
            )}
          </button>
        </div>
      </article>
    </div>
  );
}
