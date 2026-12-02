import React from 'react';
import { Mail } from 'lucide-react';
import { useI18n } from '../context/I18nContext';

export function SupportPage() {
  const { t } = useI18n();

  const topics = [
    { title: t.support.topic1Title, desc: t.support.topic1Desc },
    { title: t.support.topic2Title, desc: t.support.topic2Desc },
    { title: t.support.topic3Title, desc: t.support.topic3Desc },
    { title: t.support.topic4Title, desc: t.support.topic4Desc },
  ];

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          {t.support.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.support.subtitle}</p>
      </div>

      <section className="rounded-2xl bb-surface-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.support.directContactTitle}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">
            {t.support.directContactDesc}
          </p>
        </div>
        <a
          href={`mailto:${t.support.emailAddress}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>{t.support.emailAddress}</span>
        </a>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {t.support.commonTopicsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topics.map((item) => (
            <div key={item.title} className="rounded-xl bb-surface-card p-6 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
