import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { OfficialBlackBoxLogo } from './BrandMark';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#06070A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand & Attribution */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <OfficialBlackBoxLogo className="h-9 w-auto" />
              <div>
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.brand.parentName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.brand.productName}
                </p>
              </div>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1 pt-1">
              <p>{t.footer.builtBy}</p>
              <p>{t.footer.poweredBy}</p>
            </div>
          </div>

          {/* Official Establishment Notice */}
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-slate-800 dark:text-slate-200">
              {t.footer.establishmentStatusTitle}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              {t.footer.establishmentStatusText}
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${t.footer.contactEmail}`}
                className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
              >
                {t.footer.contactEmail}
              </a>
            </p>
          </div>

          {/* Legal & Support Links */}
          <div className="flex flex-col md:items-end gap-2.5 text-xs font-medium">
            <Link
              to="/privacy-policy"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.nav.privacyPolicy}
            </Link>
            <Link
              to="/terms-of-use"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.nav.termsOfUse}
            </Link>
            <Link
              to="/support"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.nav.support}
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-500">
          <span>{t.footer.rightsText}</span>
          <span className="font-mono-tabular">accounts.bbtech.cloud</span>
        </div>
      </div>
    </footer>
  );
}
