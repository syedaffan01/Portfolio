import { useState } from 'react';
import {
  ArrowRight,
  Download,
  FileCheck2,
  Github,
  Linkedin,
  MapPin,
  Shield
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const t = UI_TEXT[locale];

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability[locale]}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-obsidian-850/90 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              {PROFILE.location[locale]}
            </span>
          </div>

          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            {PROFILE.name}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] dark:text-white">
            <span className="block">{PROFILE.headlineLine1[locale]}</span>
            <span className="mt-1 block text-emerald-700 dark:text-emerald-400">
              {PROFILE.headlineLine2[locale]}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
            {PROFILE.description[locale]}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-300/80 bg-white/80 p-3.5 backdrop-blur-sm sm:items-center dark:border-white/10 dark:bg-obsidian-850/85">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {t.hero.iqamaLabel}:{' '}
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {PROFILE.iqamaNote[locale]}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={PROFILE.resumePath}
              download="Syed_Shah_Rafi_Uddin_Hussaini_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.downloadResume}</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/15 dark:bg-obsidian-850 dark:text-slate-100 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
            >
              <span>{t.hero.exploreProjects}</span>
              <ArrowRight
                className={`h-4 w-4 ${locale === 'ar' ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </a>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/90 text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/15 dark:bg-obsidian-850 dark:text-slate-300 dark:hover:text-emerald-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/90 text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/15 dark:bg-obsidian-850 dark:text-slate-300 dark:hover:text-emerald-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm lg:max-w-md">
            <div
              className="pointer-events-none absolute -inset-2.5 rounded-2xl border border-emerald-500/20"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 border-l-2 border-t-2 border-emerald-500/70 rounded-tl-md"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 border-r-2 border-t-2 border-emerald-500/70 rounded-tr-md"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b-2 border-l-2 border-emerald-500/70 rounded-bl-md"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b-2 border-r-2 border-emerald-500/70 rounded-br-md"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-xl dark:border-white/10 dark:bg-obsidian-900">
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>IDENTITY_CARD</span>
                </span>
                <span className="text-emerald-700 dark:text-emerald-400">RIYADH // KSA</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-obsidian-850 to-obsidian-950">
                {!photoError && (
                  <>
                    <img
                      src={PROFILE.profileImagePath}
                      alt={PROFILE.name}
                      loading="eager"
                      onLoad={() => setPhotoLoaded(true)}
                      onError={() => setPhotoError(true)}
                      className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                        photoLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {photoLoaded && (
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050807]/65 via-[#050807]/20 to-transparent"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}

                {(!photoLoaded || photoError) && (
                  <div className="absolute inset-0 flex flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] text-emerald-400/70">
                      <span>CS_ENGINEER</span>
                      <span>IAM · AI · DEV</span>
                    </div>

                    <div className="relative flex flex-col items-center">
                      <svg
                        viewBox="0 0 220 220"
                        className="h-44 w-44 sm:h-48 sm:w-48"
                        role="img"
                        aria-label="Portrait monogram for Syed Shah Rafi Uddin Hussaini"
                      >
                        <defs>
                          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.65" />
                            <stop offset="100%" stopColor="#047857" stopOpacity="0.15" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="110"
                          cy="110"
                          r="96"
                          fill="none"
                          stroke="url(#ringGrad)"
                          strokeWidth="1.2"
                          strokeDasharray="6 6"
                        />
                        <circle
                          cx="110"
                          cy="110"
                          r="78"
                          fill="#0D1411"
                          stroke="#10B981"
                          strokeOpacity="0.28"
                          strokeWidth="1.2"
                        />
                        <circle cx="110" cy="88" r="24" fill="#1A2822" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.5" />
                        <path
                          d="M62 162C68 134 86 122 110 122C134 122 152 134 158 162"
                          fill="#1A2822"
                          stroke="#34D399"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                        <text
                          x="110"
                          y="95"
                          textAnchor="middle"
                          fill="#34D399"
                          fontSize="16"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          SR
                        </text>
                      </svg>
                      <p className="mt-2 font-mono text-[11px] text-slate-300">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                        {t.hero.portraitFallbackNote}
                      </p>
                    </div>

                    <div className="w-full border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
                      {t.hero.portraitCaption}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-slate-50/90 text-xs dark:divide-white/10 dark:border-white/10 dark:bg-obsidian-850">
                <div className="px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.hero.locationLabel}
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                    {PROFILE.location[locale]}
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Focus
                  </div>
                  <div className="mt-0.5 font-semibold text-emerald-700 dark:text-emerald-400">
                    IAM · Software · AI
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
