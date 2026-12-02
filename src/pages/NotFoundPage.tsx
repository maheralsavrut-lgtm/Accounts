import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { AccountsIdentityMark } from '../components/BrandMark';

export function NotFoundPage({ isProfileNotFound = false }: { isProfileNotFound?: boolean }) {
  const { t } = useI18n();

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-16">
      <div className="w-full max-w-md rounded-2xl bb-surface-card p-8 text-center space-y-5">
        <div className="flex justify-center">
          <AccountsIdentityMark className="w-11 h-11 opacity-80" />
        </div>
        <div className="space-y-2">
          <p className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
            404
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {t.publicProfile.notFoundTitle}
          </h1>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {isProfileNotFound
              ? t.publicProfile.notFoundDescription
              : t.publicProfile.notFoundDescription}
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
        >
          {t.publicProfile.returnHome}
        </Link>
      </div>
    </div>
  );
}
