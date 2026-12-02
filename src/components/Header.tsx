import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { OfficialBlackBoxLogo } from './BrandMark';
import { LanguageSelector } from './LanguageSelector';

export function Header() {
  const { user, requiresVerification, logout } = useAuth();
  const { t, theme, toggleTheme } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthenticatedActive = Boolean(user && !requiresVerification);

  const navItems = isAuthenticatedActive
    ? [
        { to: '/dashboard', label: t.nav.dashboard },
        { to: '/settings/profile', label: t.nav.settings },
        { to: '/support', label: t.nav.support },
      ]
    : [
        { to: '/', label: t.nav.signIn },
        { to: '/register', label: t.nav.createAccount },
        { to: '/support', label: t.nav.support },
      ];

  const handleSignOut = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#06070A]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand identity */}
        <Link
          to={isAuthenticatedActive ? '/dashboard' : '/'}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg py-1"
        >
          <OfficialBlackBoxLogo className="h-9 w-auto" />
          <span className="font-display text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            BLACK BOX <span className="text-slate-500 dark:text-slate-400 font-medium">{t.brand.accountsLabel}</span>
          </span>
        </Link>

        {/* Zone 2: Compact Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active =
              item.to === '/settings/profile'
                ? location.pathname.startsWith('/settings')
                : location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'border-[#2563EB] text-slate-900 dark:text-white'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language selector, theme toggle & primary account action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToggleLight : t.nav.themeToggleDark}
            title={theme === 'dark' ? t.nav.themeToggleLight : t.nav.themeToggleDark}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-300/60 dark:border-slate-700/80 bg-white/80 dark:bg-[#10131B] text-slate-700 dark:text-slate-300 hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <LanguageSelector />

          {user ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#2563EB] hover:text-[#1D4ED8] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.signOut}
            </button>
          ) : (
            location.pathname !== '/register' && (
              <Link
                to="/register"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.createAccount}
              </Link>
            )
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-slate-300/60 dark:border-slate-700/80 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090B10] px-4 py-3 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#2563EB]"
            >
              {item.label}
            </Link>
          ))}
          {user && (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full text-start py-2 text-sm font-medium text-red-600 dark:text-red-400"
            >
              {t.nav.signOut}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
