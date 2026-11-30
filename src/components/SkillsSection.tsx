import { useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Server,
  Shield,
  Sparkles,
  Wrench,
  BookOpen
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { UI_TEXT } from '../data/translations';
import type { Locale, SkillCategoryId, SkillProficiencyTier } from '../types/portfolio';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  locale: Locale;
}

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Shield> = {
  cybersecurity: Shield,
  software: Code2,
  ai: BrainCircuit,
  cloud: Server
};

const TIER_STYLES: Record<SkillProficiencyTier, string> = {
  practical:
    'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300',
  foundational:
    'border-sky-600/30 bg-sky-500/10 text-sky-800 dark:border-sky-400/25 dark:text-sky-300',
  learning:
    'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/25 dark:text-amber-300'
};

export function SkillsSection({ locale }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId | 'all'>('all');
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);
  const t = UI_TEXT[locale];

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              {t.skills.eyebrow}
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t.skills.heading}
            </h2>
            <p className="mt-3 text-base text-slate-700 dark:text-slate-300">
              {t.skills.subheading}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TIER_STYLES.practical}`}>
              <Wrench className="h-3 w-3" aria-hidden="true" />
              {t.skills.tiers.practical}
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TIER_STYLES.foundational}`}>
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              {t.skills.tiers.foundational}
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TIER_STYLES.learning}`}>
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {t.skills.tiers.learning}
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Technical expertise categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              selectedCategory === 'all'
                ? 'border-emerald-500/60 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white/80 text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-obsidian-900 dark:text-slate-300'
            }`}
          >
            {t.skills.allCategories}
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-emerald-500/60 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white/80 text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-obsidian-900 dark:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{category.title[locale]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {visibleCategories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id];
            return (
              <section
                key={category.id}
                className="rounded-2xl border border-slate-300/80 bg-white/85 p-6 backdrop-blur-sm transition-colors hover:border-emerald-500/35 dark:border-white/10 dark:bg-obsidian-900/85"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {category.title[locale]}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {category.subtitle[locale]}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => {
                    const isExpanded = activeSkillName === `${category.id}-${skill.name}`;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setActiveSkillName(
                            isExpanded ? null : `${category.id}-${skill.name}`
                          )
                        }
                        aria-expanded={isExpanded}
                        className={`group rounded-xl border p-3 text-start transition-all ${
                          isExpanded
                            ? 'border-emerald-500/50 bg-emerald-500/[0.07]'
                            : 'border-slate-200/90 bg-slate-50/70 hover:border-emerald-500/35 dark:border-white/10 dark:bg-obsidian-850/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${TIER_STYLES[skill.tier]}`}
                          >
                            {skill.tier === 'practical'
                              ? locale === 'en'
                                ? 'Practical'
                                : 'عملي'
                              : skill.tier === 'foundational'
                                ? locale === 'en'
                                  ? 'Foundation'
                                  : 'تأسيسي'
                                : locale === 'en'
                                  ? 'Learning'
                                  : 'تطوير'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {skill.context[locale]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
