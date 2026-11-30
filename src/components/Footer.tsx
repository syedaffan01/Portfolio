import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = UI_TEXT[locale];

  return (
    <footer className="relative z-10 border-t border-slate-300/70 bg-white/60 py-8 backdrop-blur-sm dark:border-white/10 dark:bg-obsidian-950/70">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-slate-400">
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-200">{t.footer.rights}</p>
          <p className="mt-1">{t.footer.builtWith}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="hover:text-emerald-700 dark:hover:text-emerald-300"
          >
            {PROFILE.contact.email}
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 dark:hover:text-emerald-300"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 dark:hover:text-emerald-300"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
