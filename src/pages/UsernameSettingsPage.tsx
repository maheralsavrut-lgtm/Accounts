import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { UsernamePicker } from '../components/UsernamePicker';
import {
  buildPublicProfileUrl,
  generateUsernameSuggestions,
  normalizeUsername,
} from '../services/validation';
import { SettingsLayout } from './SettingsLayout';

export function UsernameSettingsPage() {
  const { user, profile, updateUsername, mapAuthError } = useAuth();
  const { t } = useI18n();

  const [newUsername, setNewUsername] = useState('');
  const [usernameReady, setUsernameReady] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const suggestions = useMemo(
    () =>
      generateUsernameSuggestions(profile?.email, profile?.displayName).filter(
        (s) => s !== profile?.username
      ),
    [profile?.email, profile?.displayName, profile?.username]
  );

  if (!user || !profile) return null;

  const currentUrl = buildPublicProfileUrl(profile.username);
  const normalizedTarget = normalizeUsername(newUsername);
  const previewNextUrl = normalizedTarget ? buildPublicProfileUrl(normalizedTarget) : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    } finally {
      window.setTimeout(() => setCopyState('idle'), 2500);
    }
  };

  const handleConfirmUpdate = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setUpdating(true);
    try {
      await updateUsername(normalizedTarget);
      setConfirmOpen(false);
      setNewUsername('');
      setSuccessMsg(t.settings.username.updatedSuccess);
    } catch (err) {
      setConfirmOpen(false);
      setErrorMsg(mapAuthError(err));
    } finally {
      setUpdating(false);
    }
  };

  return (
    <SettingsLayout>
      <div className="rounded-2xl bb-surface-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.settings.username.sectionTitle}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.settings.username.sectionDesc}
          </p>
        </div>

        {/* Active Username & Copy Control */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0D12] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.settings.username.currentUsernameLabel}
              </p>
              <p dir="ltr" className="text-sm font-mono-tabular font-semibold text-slate-900 dark:text-white">
                @{profile.username}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.settings.username.currentUrlLabel}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span dir="ltr" className="text-xs font-mono-tabular text-[#1D4ED8] dark:text-[#60A5FA] break-all">
                  {currentUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#2563EB] cursor-pointer"
                >
                  {copyState === 'copied' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>{t.username.copiedUrl}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{copyState === 'failed' ? t.username.copyFailed : t.username.copyUrl}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {successMsg && (
          <div className="flex items-center gap-2 p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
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

        <div className="max-w-lg space-y-4">
          <UsernamePicker
            value={newUsername}
            onChange={setNewUsername}
            currentUid={user.uid}
            currentUsername={profile.username}
            suggestions={suggestions}
            label={t.settings.username.newUsernameLabel}
            onValidityChange={(ready) => setUsernameReady(ready)}
          />

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.username.reservationPolicyNote}
          </p>

          <button
            type="button"
            disabled={!usernameReady || updating}
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <span>{t.settings.username.updateUsernameButton}</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-md rounded-2xl bb-surface-card p-6 space-y-5 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.username.confirmTitle}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.username.confirmMessage}
            </p>
            <div dir="ltr" className="p-3 rounded-lg bg-slate-100 dark:bg-[#0B0D12] border border-slate-200 dark:border-slate-800 text-xs font-mono-tabular text-[#1D4ED8] dark:text-[#60A5FA] break-all">
              {previewNextUrl}
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={updating}
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {t.username.cancelButton}
              </button>
              <button
                type="button"
                disabled={updating}
                onClick={handleConfirmUpdate}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {updating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{updating ? t.settings.username.updating : t.username.confirmButton}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </SettingsLayout>
  );
}
