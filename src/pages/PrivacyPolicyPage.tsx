import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { privacyPolicyAr } from '../i18n/legal/ar';
import { privacyPolicyEn } from '../i18n/legal/en';
import type { LegalDocumentContent } from '../i18n/types';

export function LegalDocumentView({
  docEn,
  docAr,
}: {
  docEn: LegalDocumentContent;
  docAr: LegalDocumentContent;
}) {
  const { locale } = useI18n();
  const content = locale === 'ar-EG' ? docAr : docEn;

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          {content.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{content.subtitle}</p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span>
            {content.effectiveDateLabel}: <strong className="text-slate-700 dark:text-slate-200">{content.effectiveDateValue}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {content.lastUpdatedLabel}: <strong className="text-slate-700 dark:text-slate-200">{content.lastUpdatedValue}</strong>
          </span>
        </div>
      </header>

      <aside className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {content.legalReviewNoticeTitle}
          </h2>
          <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300/90">
            {content.legalReviewNoticeBody}
          </p>
        </div>
      </aside>

      <div className="rounded-2xl bb-surface-card p-6 sm:p-10 space-y-8">
        {content.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {para}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc ps-5 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return <LegalDocumentView docEn={privacyPolicyEn} docAr={privacyPolicyAr} />;
}
