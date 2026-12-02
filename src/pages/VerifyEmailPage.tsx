import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, MailCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';

export function VerifyEmailPage() {
  const { user, sendVerification, refreshVerification, logout, mapAuthError } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [checking, setChecking] = useState(false);
  const [resending, setResending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCheck = async () => {
    setErrorMsg(null);
    setNotice(null);
    setChecking(true);
    try {
      const ok = await refreshVerification();
      if (ok) {
        setNotice(t.auth.verifiedSuccessRedirect);
        navigate('/dashboard', { replace: true });
      } else {
        setErrorMsg(t.auth.verifyEmailInstructions);
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setChecking(false);
    }
  };

  const handleResend = async () => {
    setErrorMsg(null);
    setNotice(null);
    setResending(true);
    try {
      await sendVerification();
      setNotice(t.auth.verifyEmailSentNotice);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setResending(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bb-surface-card p-6 sm:p-8 shadow-2xl shadow-black/10 dark:shadow-black/50 space-y-6">
        <div className="space-y-3 text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 flex items-center justify-center text-[#2563EB]">
            <MailCheck className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t.auth.verifyEmailTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.auth.verifyEmailSubtitle}
          </p>
          {user?.email && (
            <p dir="ltr" className="text-xs font-mono-tabular text-slate-700 dark:text-slate-300">
              {user.email}
            </p>
          )}
        </div>

        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 text-center">
          {t.auth.verifyEmailInstructions}
        </p>

        {notice && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-xs"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            disabled={checking}
            onClick={handleCheck}
            className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {checking ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.auth.checkingStatus}</span>
              </>
            ) : (
              <span>{t.auth.checkVerificationStatus}</span>
            )}
          </button>

          <button
            type="button"
            disabled={resending}
            onClick={handleResend}
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#2563EB] text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {resending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.resendingVerification}</span>
              </>
            ) : (
              <span>{t.auth.resendVerification}</span>
            )}
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            {t.nav.signOut}
          </button>
        </div>
      </div>
    </div>
  );
}
