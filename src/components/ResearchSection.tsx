import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Info
} from 'lucide-react';
import { RESEARCH_PIPELINE } from '../data/research';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ResearchSectionProps {
  locale: Locale;
}

export function ResearchSection({ locale }: ResearchSectionProps) {
  const [activeStageId, setActiveStageId] = useState(RESEARCH_PIPELINE[0].id);
  const t = UI_TEXT[locale];

  const activeStage =
    RESEARCH_PIPELINE.find((stage) => stage.id === activeStageId) ?? RESEARCH_PIPELINE[0];

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Reveal>
        <div className="rounded-3xl border border-slate-300/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10 dark:border-white/10 dark:bg-obsidian-900/90">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                {t.research.eyebrow}
              </p>
              <h2
                id="research-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
              >
                {t.research.heading}
              </h2>
              <p className="mt-3 text-base text-slate-700 dark:text-slate-300">
                {t.research.subheading}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Research pipeline stages"
            className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6"
          >
            {RESEARCH_PIPELINE.map((stage, index) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`relative flex flex-col items-start rounded-xl border p-3.5 text-start transition-all ${
                    isSelected
                      ? 'border-emerald-500/70 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200/90 bg-slate-50/80 text-slate-800 hover:border-emerald-500/40 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isSelected ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {stage.stepNumber}
                    </span>
                    {index < RESEARCH_PIPELINE.length - 1 && (
                      <ArrowRight
                        className={`hidden h-3.5 w-3.5 lg:block ${
                          isSelected ? 'text-emerald-100' : 'text-slate-400'
                        } ${locale === 'ar' ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="mt-2 text-xs font-bold leading-snug sm:text-[13px]">
                    {stage.shortLabel[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeStage.title[locale]}
            className="mt-6 grid gap-6 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 sm:p-6 lg:grid-cols-12 dark:border-white/10 dark:bg-obsidian-850/90"
          >
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <Activity className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t.research.stageLabel} {activeStage.stepNumber}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                {activeStage.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeStage.summary[locale]}
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeStage.details[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4 dark:border-white/10 dark:bg-obsidian-900">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.research.toolsLabel}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-400">
                <div className="flex items-start gap-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{t.research.disclaimer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
