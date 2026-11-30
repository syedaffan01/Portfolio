import {
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';
import { Reveal } from './Reveal';

interface RecruiterBriefProps {
  locale: Locale;
}

export function RecruiterBrief({ locale }: RecruiterBriefProps) {
  const t = UI_TEXT[locale];

  return (
    <section
      id="overview"
      aria-labelledby="recruiter-overview-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t.recruiter.badge}
            </span>
            <h2
              id="recruiter-overview-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
            >
              {t.recruiter.heading}
            </h2>
          </div>
          <a
            href={PROFILE.resumePath}
            download="Syed_Shah_Rafi_Uddin_Hussaini_Resume.pdf"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/25 dark:text-emerald-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.hero.downloadResume}</span>
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <article className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm md:col-span-6 lg:col-span-5 dark:border-white/10 dark:bg-obsidian-900/85">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t.recruiter.whoTitle}</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
              {PROFILE.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {PROFILE.description[locale]}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['IAM / PAM', 'React & RN', 'Explainable AI', 'Linux'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm md:col-span-6 lg:col-span-4 dark:border-white/10 dark:bg-obsidian-900/85">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>{t.recruiter.eduTitle}</span>
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-950 dark:text-white">
              {PROFILE.education.degree[locale]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {PROFILE.education.focus[locale]}
            </p>
          </article>

          <article className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm md:col-span-5 lg:col-span-3 dark:border-white/10 dark:bg-obsidian-900/85">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{t.recruiter.eligibilityTitle}</span>
            </div>
            <p className="mt-3 text-base font-bold text-slate-950 dark:text-white">
              {PROFILE.location[locale]}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {PROFILE.availability[locale]}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE.iqamaNote[locale]}
            </p>
          </article>

          <article className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm md:col-span-7 lg:col-span-7 dark:border-white/10 dark:bg-obsidian-900/85">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>{t.recruiter.rolesTitle}</span>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PROFILE.targetRoles[locale].map((role) => (
                <div
                  key={role}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm md:col-span-12 lg:col-span-5 dark:border-white/10 dark:bg-obsidian-900/85">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.recruiter.quickContactTitle}</span>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200 dark:hover:text-emerald-300"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </span>
              </a>
              <a
                href={PROFILE.contact.phoneHref}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200 dark:hover:text-emerald-300"
              >
                <span className="flex items-center gap-2" dir="ltr">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{PROFILE.contact.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
