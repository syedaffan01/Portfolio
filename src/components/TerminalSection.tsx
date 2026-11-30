import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { CornerDownLeft, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';
import { Reveal } from './Reveal';

interface TerminalSectionProps {
  locale: Locale;
}

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
  link?: { label: string; href: string; download?: boolean };
}

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'research',
  'education',
  'contact',
  'github',
  'linkedin',
  'resume',
  'clear'
] as const;

type SupportedCommand = (typeof AVAILABLE_COMMANDS)[number];

export function TerminalSection({ locale }: TerminalSectionProps) {
  const t = UI_TEXT[locale];
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [typingLines, setTypingLines] = useState<string[] | null>(null);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      lines: [
        'Syed Shah Rafi Uddin Hussaini — Interactive Portfolio Shell',
        'Type "help" to list available commands, or click a quick command below.'
      ]
    }
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(2);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, typingLines]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const buildCommandOutput = (
    rawCommand: string
  ): { lines: string[]; link?: { label: string; href: string; download?: boolean } } => {
    const cmd = rawCommand.trim().toLowerCase() as SupportedCommand | string;

    switch (cmd) {
      case 'help':
        return {
          lines: [
            'Available commands:',
            '  help       Show this command reference',
            '  whoami     Display name, base location, and availability',
            '  about      Professional summary and target domains',
            '  skills     List capabilities across 4 technical domains',
            '  projects   List projects and ongoing cybersecurity labs',
            '  research   Show CHD Explainable AI pipeline stages',
            '  education  Show Computer Science Engineering background',
            '  contact    Display Email, Phone, and WhatsApp details',
            '  github     Display GitHub profile link',
            '  linkedin   Display LinkedIn profile link',
            '  resume     Provide direct Resume PDF download link',
            '  clear      Clear terminal output'
          ]
        };

      case 'whoami':
        return {
          lines: [
            `Name:         ${PROFILE.name}`,
            `Role:         ${PROFILE.roleTitle.en}`,
            `Location:     ${PROFILE.location.en}`,
            `Availability: ${PROFILE.availability.en}`,
            `Work Status:  ${PROFILE.iqamaNote.en}`
          ]
        };

      case 'about':
        return {
          lines: [
            PROFILE.description.en,
            'Target roles: Cybersecurity (IAM/PAM), Software Engineering, AI/ML, and Cloud/Linux.'
          ]
        };

      case 'skills':
        return {
          lines: SKILL_CATEGORIES.map(
            (cat) => `${cat.title.en}: ${cat.skills.map((s) => s.name).join(', ')}`
          )
        };

      case 'projects':
        return {
          lines: PROJECTS.map(
            (p, i) =>
              `${i + 1}. ${p.title.en} [${p.status === 'in-progress' ? 'Ongoing Lab' : 'Completed'}]`
          )
        };

      case 'research':
        return {
          lines: [
            'Explainable AI for Coronary Heart Disease Risk Prediction',
            'Pipeline: Framingham Dataset -> Data Preprocessing -> Feature Engineering -> Model Training -> Evaluation -> SHAP Explainability',
            'Stack: Python, Scikit-learn, LightGBM, XGBoost, SHAP, Pandas, NumPy, PCA',
            'Scope: Academic ML interpretability project on Framingham data.'
          ]
        };

      case 'education':
        return {
          lines: [
            PROFILE.education.degree.en,
            PROFILE.education.focus.en
          ]
        };

      case 'contact':
        return {
          lines: [
            `Email:    ${PROFILE.contact.email}`,
            `Phone:    ${PROFILE.contact.phoneDisplay}`,
            `WhatsApp: ${PROFILE.contact.whatsapp}`
          ]
        };

      case 'github':
        return {
          lines: [`GitHub Profile: ${PROFILE.contact.github}`],
          link: { label: 'Open GitHub Profile', href: PROFILE.contact.github }
        };

      case 'linkedin':
        return {
          lines: [`LinkedIn Profile: ${PROFILE.contact.linkedin}`],
          link: { label: 'Open LinkedIn Profile', href: PROFILE.contact.linkedin }
        };

      case 'resume':
        return {
          lines: ['Prepared downloadable PDF resume: /resume.pdf'],
          link: {
            label: 'Download Resume PDF',
            href: PROFILE.resumePath,
            download: true
          }
        };

      default:
        return {
          lines: [
            `Command not recognized: "${rawCommand}". Type "help" to view supported commands.`
          ]
        };
    }
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
      setTypingLines(null);
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);
    setInput('');

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
      return;
    }

    const result = buildCommandOutput(trimmed);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = nextIdRef.current;
    nextIdRef.current += 1;

    if (prefersReduced || result.lines.length <= 2) {
      setEntries((prev) => [
        ...prev,
        { id, command: trimmed, lines: result.lines, link: result.link }
      ]);
      return;
    }

    // Smooth incremental line reveal effect
    setEntries((prev) => [...prev, { id, command: trimmed, lines: [] }]);
    let currentLine = 0;

    const revealNext = () => {
      currentLine += 1;
      const slice = result.lines.slice(0, currentLine);
      if (currentLine < result.lines.length) {
        setTypingLines(slice);
        timerRef.current = window.setTimeout(revealNext, 42);
      } else {
        setTypingLines(null);
        setEntries((prev) =>
          prev.map((entry) =>
            entry.id === id ? { ...entry, lines: result.lines, link: result.link } : entry
          )
        );
      }
    };

    timerRef.current = window.setTimeout(revealNext, 25);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (event.key === 'Tab') {
      const candidate = input.trim().toLowerCase();
      if (!candidate) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(candidate));
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    }
  };

  const suggestionMatches = input.trim()
    ? AVAILABLE_COMMANDS.filter((c) => c.startsWith(input.trim().toLowerCase()))
    : AVAILABLE_COMMANDS;

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            {t.terminal.eyebrow}
          </p>
          <h2
            id="terminal-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
          >
            {t.terminal.heading}
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-300">
            {t.terminal.subheading}
          </p>
        </div>

        <div
          dir="ltr"
          className="mt-8 overflow-hidden rounded-2xl border border-emerald-500/25 bg-[#060A09] text-slate-100 shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B120F] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                rafi@riyadh:~/portfolio
              </span>
            </div>
            <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              {t.terminal.shellBadge}
            </span>
          </div>

          <div
            ref={scrollRef}
            aria-live="polite"
            className="h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
          >
            {entries.map((entry, idx) => {
              const isStreamingTarget =
                typingLines !== null && idx === entries.length - 1;
              const linesToRender = isStreamingTarget ? typingLines : entry.lines;

              return (
                <div key={entry.id} className="mb-3.5 last:mb-0">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="select-none">$</span>
                      <span className="font-semibold text-white">{entry.command}</span>
                    </div>
                  )}
                  <div className="mt-1 space-y-0.5 text-slate-300">
                    {linesToRender.map((line, lineIdx) => (
                      <div key={`${entry.id}-${lineIdx}`} className="whitespace-pre-wrap break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                  {entry.link && (
                    <div className="mt-2">
                      <a
                        href={entry.link.href}
                        target={entry.link.download ? undefined : '_blank'}
                        rel={entry.link.download ? undefined : 'noopener noreferrer'}
                        download={
                          entry.link.download
                            ? 'Syed_Shah_Rafi_Uddin_Hussaini_Resume.pdf'
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 rounded border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
                      >
                        {entry.link.label}
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/10 bg-[#090F0D] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] text-slate-400">
                {t.terminal.suggestionsLabel}
              </span>
              {suggestionMatches.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-emerald-300 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/15"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#070C0A] px-4 py-3 font-mono text-xs sm:text-sm"
          >
            <label htmlFor="portfolio-terminal-input" className="sr-only">
              Simulated terminal command input
            </label>
            <span className="select-none font-bold text-emerald-400">$</span>
            <input
              id="portfolio-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.terminal.placeholder}
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
            >
              <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Run</span>
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
