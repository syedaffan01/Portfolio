import { useState } from 'react';
import { Download, Globe, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';
import type { Locale, Theme } from '../types/portfolio';

interface NavbarProps {
  theme: Theme;
  locale: Locale;
  onToggleTheme: () => void;
  onToggleLocale: () => void;
}

export function Navbar({ theme, locale, onToggleTheme, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TEXT[locale];

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#research', label: t.nav.research },
    { href: '#terminal', label: t.nav.terminal },
    { href: '#contact', label: t.nav.contact }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-[#F6F8F7]/85 backdrop-blur-md dark:border-emerald-500/15 dark:bg-[#050807]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-600/25 bg-emerald-500/10 text-emerald-700 transition-colors group-hover:border-emerald-500/50 dark:border-emerald-400/25 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight">
              {PROFILE.shortName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              CSE · Sec · AI
            </span>
          </span>
        </a>

        <nav
          aria-label={locale === 'en' ? 'Primary navigation' : 'التنقل الرئيسي'}
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={
              locale === 'en'
                ? 'Switch language to Arabic'
                : 'التبديل إلى اللغة الإنجليزية'
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/80 px-2.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              locale === 'en'
                ? theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
                : theme === 'dark'
                  ? 'التبديل إلى الوضع الفاتح'
                  : 'التبديل إلى الوضع الداكن'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            download="Syed_Shah_Rafi_Uddin_Hussaini_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.resume}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              locale === 'en'
                ? mobileOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
                : mobileOpen
                  ? 'إغلاق قائمة التنقل'
                  : 'فتح قائمة التنقل'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 lg:hidden dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200/80 bg-[#F6F8F7] px-4 py-4 lg:hidden dark:border-white/10 dark:bg-obsidian-900"
        >
          <nav
            aria-label={locale === 'en' ? 'Mobile navigation' : 'قائمة الجوال'}
            className="flex flex-col gap-1.5"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              download="Syed_Shah_Rafi_Uddin_Hussaini_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.downloadResume}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
