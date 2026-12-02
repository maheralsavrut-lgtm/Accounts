import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark } from '../components/BrandMark';
import { isValidEmailFormat } from '../services/validation';

export function ForgotPasswordPage() {
  const { requestPasswordReset, mapAuthError } = useAuth();
  const { t } = useI18n();

  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isValidEmailFormat(email)) {
      setErrorMsg(t.errors.invalidEmail);
      return;
    }

    setSending(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bb-surface-card p-6 sm:p-8 shadow-2xl shadow-black/10 dark:shadow-black/50 space-y-6">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <AccountsIdentityMark className="w-10 h-10" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t.auth.forgotPasswordTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.auth.forgotPasswordSubtitle}
          </p>
        </div>

        {sent ? (
          <div className="space-y-5">
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 space-y-2 text-sm">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.auth.resetEmailSentTitle}</span>
              </div>
              <p className="text-xs leading-relaxed opacity-90">{t.auth.resetEmailSentBody}</p>
            </div>
            <Link
              to="/"
              className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center transition-colors"
            >
              {t.auth.backToSignIn}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-xs"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="reset-email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {t.auth.emailLabel}
              </label>
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.auth.sendingResetLink}</span>
                </>
              ) : (
                <span>{t.auth.sendResetLink}</span>
              )}
            </button>

            <div className="text-center pt-1">
              <Link
                to="/"
                className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                {t.auth.backToSignIn}
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
