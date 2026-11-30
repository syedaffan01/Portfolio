import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NetworkBackground } from './components/NetworkBackground';
import { ProjectsSection } from './components/ProjectsSection';
import { RecruiterBrief } from './components/RecruiterBrief';
import { ResearchSection } from './components/ResearchSection';
import { SkillsSection } from './components/SkillsSection';
import { TerminalSection } from './components/TerminalSection';
import { UI_TEXT } from './data/translations';
import type { Locale, Theme } from './types/portfolio';

export function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const t = UI_TEXT[locale];

  return (
    <div className="relative min-h-screen bg-[#F6F8F7] text-slate-900 transition-colors duration-300 dark:bg-[#050807] dark:text-[#ECF2EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <NetworkBackground theme={theme} />

      <Navbar
        theme={theme}
        locale={locale}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection locale={locale} />
        <RecruiterBrief locale={locale} />
        <SkillsSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ResearchSection locale={locale} />
        <TerminalSection locale={locale} />
        <ContactSection locale={locale} />
      </main>

      <Footer locale={locale} />
    </div>
  );
}

export default App;
