import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Send
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';
import type { Locale } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  locale: Locale;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const t = UI_TEXT[locale];
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) nextErrors.name = t.contact.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contact.errors.email;
    }
    if (subject.trim().length < 2) nextErrors.subject = t.contact.errors.subject;
    if (message.trim().length < 15) nextErrors.message = t.contact.errors.message;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedBody = () =>
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${subject.trim()}\n\n${message.trim()}`;

  const handleEmailSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      setStatusMessage(null);
      return;
    }
    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject.trim()}`
    )}&body=${encodeURIComponent(buildFormattedBody())}`;
    setStatusMessage(t.contact.preparedNotice);
    window.location.href = mailtoUrl;
  };

  const handleWhatsAppSend = () => {
    if (!validate()) {
      setStatusMessage(null);
      return;
    }
    const waUrl = `${PROFILE.contact.whatsapp}?text=${encodeURIComponent(buildFormattedBody())}`;
    setStatusMessage(t.contact.preparedNotice);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyFormatted = async () => {
    if (!validate()) {
      setStatusMessage(null);
      return;
    }
    await handleCopy('formatted-message', buildFormattedBody());
    setStatusMessage(t.contact.preparedNotice);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              {t.contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t.contact.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {t.contact.subheading}
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-300/80 bg-white/85 p-3.5 dark:border-white/10 dark:bg-obsidian-900/85">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-900 hover:text-emerald-700 dark:text-slate-100 dark:hover:text-emerald-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.contact.email)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-[11px] text-slate-600 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:text-slate-300"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      <span>{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{t.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-300/80 bg-white/85 p-3.5 dark:border-white/10 dark:bg-obsidian-900/85">
                <a
                  href={PROFILE.contact.phoneHref}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-900 hover:text-emerald-700 dark:text-slate-100 dark:hover:text-emerald-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span dir="ltr">{PROFILE.contact.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.contact.phoneDisplay)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-[11px] text-slate-600 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:text-slate-300"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                      <span>{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{t.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PROFILE.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-3 py-3 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-900/85 dark:text-slate-200 dark:hover:text-emerald-300"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-3 py-3 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-900/85 dark:text-slate-200 dark:hover:text-emerald-300"
                >
                  <Linkedin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-3 py-3 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-obsidian-900/85 dark:text-slate-200 dark:hover:text-emerald-300"
                >
                  <Github className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-300/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-7 dark:border-white/10 dark:bg-obsidian-900/90">
            <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.contact.formTitle}
            </h3>
            <p className="mt-2 flex items-start gap-2 rounded-xl border border-emerald-600/20 bg-emerald-500/[0.06] p-3 text-xs leading-relaxed text-slate-700 dark:border-emerald-400/20 dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t.contact.formNote}</span>
            </p>

            <form onSubmit={handleEmailSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-obsidian-850 dark:text-white"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-obsidian-850 dark:text-white"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  {t.contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-obsidian-850 dark:text-white"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-obsidian-850 dark:text-white"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
                >
                  {statusMessage}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 sm:text-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendEmail}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/20 sm:text-sm dark:border-emerald-400/25 dark:text-emerald-300"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendWhatsApp}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyFormatted}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-500/40 sm:text-sm dark:border-white/15 dark:bg-obsidian-850 dark:text-slate-200"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {copiedKey === 'formatted-message' ? t.contact.copied : t.contact.copyMessage}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
