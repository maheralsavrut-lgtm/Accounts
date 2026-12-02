import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

export function SettingsLayout({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const location = useLocation();

  const tabs = [
    { to: '/settings/profile', label: t.settings.tabs.profile },
    { to: '/settings/username', label: t.settings.tabs.username },
    { to: '/settings/security', label: t.settings.tabs.security },
  ];

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.settings.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.settings.subtitle}</p>
      </div>

      {/* Sub-navigation Tabs */}
      <nav
        aria-label={t.settings.title}
        className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const active = location.pathname === tab.to;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'border-[#2563EB] text-[#1D4ED8] dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div>{children}</div>
    </div>
  );
}
