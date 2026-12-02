import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth, type SocialProviderId } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark, OfficialBlackBoxLogo } from '../components/BrandMark';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { isValidEmailFormat } from '../services/validation';

export function SignInPage() {
  const { signInWithEmail, signInWithSocial, authBusy, mapAuthError } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [activeSocial, setActiveSocial] = useState<SocialProviderId | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const intendedPath = (location.state as { from?: string } | null)?.from || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidEmailFormat(email)) {
      setErrorMsg(t.errors.invalidEmail);
      return;
    }
    if (password.length < 1) {
      setErrorMsg(t.errors.userNotFoundOrWrongPassword);
      return;
    }

    try {
      await signInWithEmail(email, password, rememberMe);
      navigate(intendedPath, { replace: true });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    }
  };

  const handleSocial = async (provider: SocialProviderId) => {
    setErrorMsg(null);
    setActiveSocial(provider);
    try {
      await signInWithSocial(provider);
      navigate(intendedPath, { replace: true });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setActiveSocial(null);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 lg:py-16">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Brand Identity Panel */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-start">
          <div className="inline-flex items-center gap-3.5 justify-center lg:justify-start">
            <OfficialBlackBoxLogo className="h-16 sm:h-20 w-auto" />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
              <AccountsIdentityMark className="w-5 h-5" />
              <span>{t.brand.productName}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight bb-metallic-text leading-tight">
              {t.auth.signInTitle}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto lg:mx-0 leading-relaxed">
              {t.auth.signInSubtitle}
            </p>
          </div>

          <div className="hidden lg:block pt-4 border-t border-slate-200/80 dark:border-slate-800/80 max-w-md space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-mono-tabular">https://accounts.bbtech.cloud</p>
            <p>{t.brand.tagline}</p>
          </div>
        </div>

        {/* Right Sign In Card */}
        <div className="lg:col-span-6">
          <div className="w-full max-w-md mx-auto rounded-2xl bb-surface-card p-6 sm:p-8 shadow-2xl shadow-black/10 dark:shadow-black/50 space-y-6">
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300 text-xs leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="signin-email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {t.auth.emailLabel}
                </label>
                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    {t.auth.passwordLabel}
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    {t.auth.forgotPasswordLink}
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full ps-3.5 pe-10 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>{t.auth.rememberMe}</span>
              </label>

              <button
                type="submit"
                disabled={authBusy}
                className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                {authBusy && !activeSocial ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.auth.signingIn}</span>
                  </>
                ) : (
                  <span>{t.auth.signInButton}</span>
                )}
              </button>
            </form>

            <SocialAuthButtons
              busy={authBusy}
              activeProvider={activeSocial}
              onSelect={handleSocial}
            />

            <p className="text-center text-xs text-slate-600 dark:text-slate-400 pt-1">
              {t.auth.noAccountPrompt}{' '}
              <Link
                to="/register"
                className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
              >
                {t.nav.createAccount}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
