import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Layers,
  X
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { UI_TEXT } from '../data/translations';
import type { Locale, ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectIllustration } from './ProjectIllustration';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  locale: Locale;
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const t = UI_TEXT[locale];

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              {t.projects.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t.projects.heading}
            </h2>
            <p className="mt-3 text-base text-slate-700 dark:text-slate-300">
              {t.projects.subheading}
            </p>
          </div>

          <div role="tablist" aria-label="Filter projects by domain" className="flex flex-wrap gap-2">
            {(['all', 'cybersecurity', 'ai', 'software'] as ProjectCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  filter === cat
                    ? 'border-emerald-500/60 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white/80 text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-obsidian-900 dark:text-slate-300'
                }`}
              >
                {t.projects.filters[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isOngoing = project.status === 'in-progress';
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-300/80 bg-white/90 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/45 dark:border-white/10 dark:bg-obsidian-900/90"
              >
                <div>
                  <ProjectIllustration
                    visualType={project.visualType}
                    badgeLabel={project.visualLabel[locale]}
                  />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isOngoing
                          ? 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/25 dark:text-amber-300'
                          : 'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300'
                      }`}
                    >
                      {isOngoing ? (
                        <Clock3 className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      {t.projects.status[project.status]}
                    </span>

                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-950 dark:text-white">
                    {project.title[locale]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.subtitle[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-400">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <span>{t.projects.inspectCaseStudy}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                        locale === 'ar' ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={project.githubUrl ?? PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title[locale]} GitHub`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-emerald-500/25 bg-white p-6 shadow-2xl sm:p-8 dark:bg-obsidian-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-white/10">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    selectedProject.status === 'in-progress'
                      ? 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/25 dark:text-amber-300'
                      : 'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-300'
                  }`}
                >
                  {t.projects.status[selectedProject.status]}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-white"
                >
                  {selectedProject.title[locale]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.close}
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/15 dark:text-slate-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectIllustration
                visualType={selectedProject.visualType}
                badgeLabel={selectedProject.visualLabel[locale]}
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {selectedProject.overview[locale]}
            </p>

            <div className="mt-6 rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-obsidian-850">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{t.projects.architecture}</span>
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-4">
                {selectedProject.architectureNodes.map((node, index) => (
                  <div
                    key={node.id}
                    className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-obsidian-900"
                  >
                    <div className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      0{index + 1}
                    </div>
                    <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                      {node.label}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {node.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t.projects.problem}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedProject.problemStatement[locale]}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t.projects.implementation}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedProject.implementation[locale]}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {t.projects.features}
              </h4>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {selectedProject.keyFeatures[locale].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {t.projects.stack}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-800 dark:border-white/10 dark:bg-obsidian-850 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {selectedProject.repoNote[locale]}
              </p>
              <a
                href={selectedProject.githubUrl ?? PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <span>{t.projects.githubProfile}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
