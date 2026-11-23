/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { ContactSection } from './components/ContactSection';
import { EducationAndCertsSection } from './components/EducationAndCertsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  applyThemeToDocument,
  getNextTheme,
  readStoredTheme,
  writeStoredTheme,
  type ThemeMode,
} from './utils/theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme());

  useEffect(() => {
    applyThemeToDocument(theme);
    writeStoredTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] bg-editorial-paper text-[var(--text-primary)] overflow-x-clip">
      <AmbientBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationAndCertsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
