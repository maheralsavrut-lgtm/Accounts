import React from 'react';
import { Loader2 } from 'lucide-react';
import type { SocialProviderId } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';

interface SocialAuthButtonsProps {
  busy: boolean;
  activeProvider: SocialProviderId | null;
  onSelect: (provider: SocialProviderId) => void;
}

export function SocialAuthButtons({
  busy,
  activeProvider,
  onSelect,
}: SocialAuthButtonsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-3">
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-slate-200 dark:border-slate-800" />
        <span className="px-3 text-xs text-slate-500 dark:text-slate-400 bg-white dark:bg-[#0C0E14] whitespace-nowrap">
          {t.auth.orContinueWith}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Google */}
        <button
          type="button"
          disabled={busy}
          onClick={() => onSelect('google')}
          aria-label={t.auth.continueWithGoogle}
          title={t.auth.continueWithGoogle}
          className="h-11 rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-white dark:bg-[#12151F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          {activeProvider === 'google' ? (
            <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
          )}
        </button>

        {/* Facebook */}
        <button
          type="button"
          disabled={busy}
          onClick={() => onSelect('facebook')}
          aria-label={t.auth.continueWithFacebook}
          title={t.auth.continueWithFacebook}
          className="h-11 rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-white dark:bg-[#12151F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          {activeProvider === 'facebook' ? (
            <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <path
                fill="#1877F2"
                d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"
              />
            </svg>
          )}
        </button>

        {/* GitHub */}
        <button
          type="button"
          disabled={busy}
          onClick={() => onSelect('github')}
          aria-label={t.auth.continueWithGithub}
          title={t.auth.continueWithGithub}
          className="h-11 rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-white dark:bg-[#12151F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          {activeProvider === 'github' ? (
            <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-slate-900 dark:fill-slate-100"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
