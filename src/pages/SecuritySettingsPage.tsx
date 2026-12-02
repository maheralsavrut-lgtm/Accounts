import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { SettingsLayout } from './SettingsLayout';

export function SecuritySettingsPage() {
  const {
    user,
    profile,
    requestPasswordReset,
    logout,
    deleteAccount,
    mapAuthError,
  } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [resetSent, setResetSent] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmWord, setConfirmWord] = useState('');
  const [reauthPassword, setReauthPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!user || !profile) return null;

  const hasPasswordProvider = profile.authProviders.includes('password');

  const providerLabel = (id: string) => {
    if (id === 'password') return t.settings.security.providerPassword;
    if (id === 'google.com') return t.settings.security.providerGoogle;
    if (id === 'facebook.com') return t.settings.security.providerFacebook;
    if (id === 'github.com') return t.settings.security.providerGithub;
    return id;
  };

  const handlePasswordReset = async () => {
    if (!user.email) return;
    setErrorMsg(null);
    setResetBusy(true);
    try {
      await requestPasswordReset(user.email);
      setResetSent(true);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setResetBusy(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (confirmWord.trim() !== t.settings.security.deleteConfirmWord) {
      setErrorMsg(t.errors.deleteConfirmMismatch);
      return;
    }

    setDeleting(true);
    try {
      await deleteAccount(hasPasswordProvider ? reauthPassword : undefined);
      navigate('/', { replace: true });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <SettingsLayout>
      <div className="space-y-6">
        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-xs"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Providers & Verification */}
        <section className="rounded-2xl bb-surface-card p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {t.settings.security.sectionTitle}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.settings.security.sectionDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.settings.security.connectedProvidersTitle}
              </p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {profile.authProviders.map(providerLabel).join(' · ')}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.settings.security.emailVerificationTitle}
              </p>
              <p
                className={`text-sm font-medium ${
                  user.emailVerified
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {user.emailVerified ? t.dashboard.verifiedBadge : t.dashboard.unverifiedBadge}
              </p>
            </div>
          </div>

          {hasPasswordProvider && user.email && (
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.settings.security.passwordResetTitle}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t.settings.security.passwordResetDesc}
                </p>
              </div>
              {resetSent && (
                <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t.settings.security.passwordResetSent}</span>
                </div>
              )}
              <button
                type="button"
                disabled={resetBusy}
                onClick={handlePasswordReset}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-[#2563EB] cursor-pointer disabled:opacity-60"
              >
                {resetBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{t.settings.security.sendPasswordResetButton}</span>
              </button>
            </div>
          )}

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.settings.security.signOutTitle}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.settings.security.signOutDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-[#2563EB] cursor-pointer self-start sm:self-auto"
            >
              {t.settings.security.signOutButton}
            </button>
          </div>
        </section>

        {/* Account Deletion Zone */}
        <section className="rounded-2xl border border-red-500/30 bg-white dark:bg-[#0C0E14] p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-red-600 dark:text-red-400">
              {t.settings.security.deleteAccountTitle}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t.settings.security.deleteAccountDesc}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setConfirmWord('');
              setReauthPassword('');
              setDeleteOpen(true);
            }}
            className="px-4 py-2 rounded-lg border border-red-500/50 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 dark:text-red-400 text-xs font-semibold transition-colors cursor-pointer"
          >
            {t.settings.security.openDeleteModal}
          </button>
        </section>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <form
            onSubmit={handleDelete}
            className="w-full max-w-md rounded-2xl bb-surface-card p-6 space-y-5 shadow-2xl"
          >
            <h3 className="font-display text-lg font-bold text-red-600 dark:text-red-400">
              {t.settings.security.deleteAccountTitle}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.settings.security.deleteAccountWarning}
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 text-xs"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="delete-confirm-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                {t.settings.security.deleteConfirmWordLabel}
              </label>
              <input
                id="delete-confirm-input"
                type="text"
                dir="ltr"
                required
                value={confirmWord}
                onChange={(e) => setConfirmWord(e.target.value)}
                placeholder="DELETE"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0D12] text-sm font-mono-tabular text-slate-900 dark:text-white focus:outline-none focus:border-red-500"
              />
            </div>

            {hasPasswordProvider ? (
              <div className="space-y-1.5">
                <label
                  htmlFor="delete-reauth-password"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  {t.settings.security.reauthPasswordLabel}
                </label>
                <input
                  id="delete-reauth-password"
                  type="password"
                  required
                  value={reauthPassword}
                  onChange={(e) => setReauthPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-red-500"
                />
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.settings.security.reauthSocialNote}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {t.settings.security.cancelDelete}
              </button>
              <button
                type="submit"
                disabled={deleting}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>
                  {deleting
                    ? t.settings.security.deletingAccount
                    : t.settings.security.deleteAccountButton}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </SettingsLayout>
  );
}
