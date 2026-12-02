import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth, type SocialProviderId } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark, OfficialBlackBoxLogo } from '../components/BrandMark';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { UsernamePicker } from '../components/UsernamePicker';
import {
  generateUsernameSuggestions,
  isValidDisplayName,
  isValidEmailFormat,
} from '../services/validation';

export function RegisterPage() {
  const { registerWithEmail, signInWithSocial, authBusy, mapAuthError } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [customizeUsername, setCustomizeUsername] = useState(false);
  const [customUsername, setCustomUsername] = useState('');
  const [usernameReady, setUsernameReady] = useState(false);

  const [activeSocial, setActiveSocial] = useState<SocialProviderId | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const suggestions = useMemo(
    () => generateUsernameSuggestions(email, displayName),
    [email, displayName]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidDisplayName(displayName)) {
      setErrorMsg(t.errors.displayNameRequired);
      return;
    }
    if (!isValidEmailFormat(email)) {
      setErrorMsg(t.errors.invalidEmail);
      return;
    }
    if (password.length < 8) {
      setErrorMsg(t.errors.passwordTooShort);
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(t.errors.passwordsMismatch);
      return;
    }

    const chosenUsername =
      customizeUsername && customUsername.trim().length > 0 && usernameReady
        ? customUsername.trim().toLowerCase()
        : undefined;

    try {
      await registerWithEmail({
        displayName,
        email,
        password,
        optionalUsername: chosenUsername,
      });
      navigate('/verify-email', { replace: true });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    }
  };

  const handleSocial = async (provider: SocialProviderId) => {
    setErrorMsg(null);
    setActiveSocial(provider);
    const chosenUsername =
      customizeUsername && customUsername.trim().length > 0 && usernameReady
        ? customUsername.trim().toLowerCase()
        : undefined;
    try {
      await signInWithSocial(provider, chosenUsername);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setActiveSocial(null);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl bb-surface-card p-6 sm:p-8 shadow-2xl shadow-black/10 dark:shadow-black/50 space-y-6">
        <div className="space-y-3 text-center">
          <div className="flex items-center justify-center gap-3">
            <OfficialBlackBoxLogo className="h-11 w-auto" />
            <AccountsIdentityMark className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.auth.registerTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.auth.registerSubtitle}
          </p>
        </div>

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
              htmlFor="register-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.auth.displayNameLabel}
            </label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={t.auth.displayNamePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-email"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {t.auth.emailLabel}
            </label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              dir="ltr"
              maxLength={254}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.auth.emailPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="register-password"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {t.auth.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  className="w-full ps-3.5 pe-10 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                  className="absolute inset-y-0 end-0 px-3 flex items-center text-slate-500 hover:text-slate-700 dark:text-slate-400 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="register-confirm"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                {t.auth.confirmPasswordLabel}
              </label>
              <input
                id="register-confirm"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.auth.confirmPasswordPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>
          </div>

          {/* Optional Username Selection */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {t.auth.optionalUsernameHeading}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.auth.optionalUsernameHelp}
                </p>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={!customizeUsername}
                onChange={(e) => setCustomizeUsername(!e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span>{t.auth.keepAutoIdOption}</span>
            </label>

            {customizeUsername && (
              <UsernamePicker
                value={customUsername}
                onChange={setCustomUsername}
                suggestions={suggestions}
                label={t.auth.customUsernameLabel}
                onValidityChange={(ready) => setUsernameReady(ready)}
              />
            )}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {t.auth.termsConsentPrefix}{' '}
            <Link to="/terms-of-use" className="text-[#1D4ED8] dark:text-[#60A5FA] hover:underline">
              {t.nav.termsOfUse}
            </Link>{' '}
            {t.auth.andWord}{' '}
            <Link to="/privacy-policy" className="text-[#1D4ED8] dark:text-[#60A5FA] hover:underline">
              {t.nav.privacyPolicy}
            </Link>
            .
          </p>

          <button
            type="submit"
            disabled={authBusy}
            className="w-full h-11 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {authBusy && !activeSocial ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.auth.creatingAccount}</span>
              </>
            ) : (
              <span>{t.auth.createAccountButton}</span>
            )}
          </button>
        </form>

        <SocialAuthButtons
          busy={authBusy}
          activeProvider={activeSocial}
          onSelect={handleSocial}
        />

        <p className="text-center text-xs text-slate-600 dark:text-slate-400 pt-1">
          {t.auth.hasAccountPrompt}{' '}
          <Link to="/" className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline">
            {t.nav.signIn}
          </Link>
        </p>
      </div>
    </div>
  );
}
