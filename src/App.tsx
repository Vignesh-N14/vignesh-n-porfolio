/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTopButton } from './components/BackToTopButton';
import { ContactSection } from './components/ContactSection';
import { EducationAndCertsSection } from './components/EducationAndCertsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  ProjectModalErrorBoundary,
  ProjectModalLoadingFallback,
} from './components/ProjectModalBoundary';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  readStoredShortcutsEnabled,
  writeStoredShortcutsEnabled,
  type ShortcutNavTarget,
} from './utils/keyboardShortcuts';
import { scrollToSectionById, scrollToTopWithFocus } from './utils/scrollHelpers';
import {
  applyThemeToDocument,
  getNextTheme,
  readStoredTheme,
  writeStoredTheme,
  type ThemeMode,
} from './utils/theme';
import { useKeyboardShortcuts } from './utils/useKeyboardShortcuts';

const LazyKeyboardShortcutsDialog = React.lazy(() =>
  import('./components/KeyboardShortcutsDialog').then((mod) => ({
    default: mod.KeyboardShortcutsDialog,
  }))
);

const MemoAmbientBackground = React.memo(AmbientBackground);
const MemoHeroSection = React.memo(HeroSection);
const MemoAboutSection = React.memo(AboutSection);
const MemoSkillsSection = React.memo(SkillsSection);
const MemoProjectsSection = React.memo(ProjectsSection);
const MemoExperienceSection = React.memo(ExperienceSection);
const MemoEducationAndCertsSection = React.memo(EducationAndCertsSection);
const MemoContactSection = React.memo(ContactSection);
const MemoFooter = React.memo(Footer);
const MemoBackToTopButton = React.memo(BackToTopButton);

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme());
  const [shortcutsEnabled, setShortcutsEnabled] = useState<boolean>(() =>
    readStoredShortcutsEnabled()
  );
  const [shortcutsHelpOpen, setShortcutsHelpOpen] = useState(false);
  const shortcutsReturnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
    writeStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    writeStoredShortcutsEnabled(shortcutsEnabled);
  }, [shortcutsEnabled]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => getNextTheme(prev));
  }, []);

  const handleToggleShortcutsEnabled = useCallback(() => {
    setShortcutsEnabled((prev) => !prev);
  }, []);

  const handleOpenShortcutsHelp = useCallback(() => {
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    shortcutsReturnFocusRef.current =
      active instanceof HTMLElement &&
      active !== document.body &&
      active !== document.documentElement
        ? active
        : null;
    setShortcutsHelpOpen(true);
  }, []);

  const handleCloseShortcutsHelp = useCallback(() => {
    setShortcutsHelpOpen(false);
  }, []);

  const handleShortcutNavigate = useCallback((targetId: ShortcutNavTarget) => {
    scrollToSectionById(targetId, { moveFocus: true });
  }, []);

  useKeyboardShortcuts({
    shortcutsEnabled,
    isHelpOpen: shortcutsHelpOpen,
    onNavigateSection: handleShortcutNavigate,
    onScrollTop: scrollToTopWithFocus,
    onToggleTheme: handleToggleTheme,
    onOpenHelp: handleOpenShortcutsHelp,
  });

  return (
    <div
      id="top"
      tabIndex={-1}
      className="relative min-h-screen bg-[var(--bg-canvas)] bg-editorial-paper text-[var(--text-primary)] overflow-x-clip focus:outline-none"
    >
      <MemoAmbientBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:border focus:border-[#F36B3B] focus:bg-[#22211F] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F4F0E8] focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
        >
          Skip to main content
        </a>
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <MemoHeroSection />
          <MemoAboutSection />
          <MemoSkillsSection />
          <MemoProjectsSection />
          <MemoExperienceSection />
          <MemoEducationAndCertsSection />
          <MemoContactSection />
        </main>
        <MemoFooter onOpenShortcutsHelp={handleOpenShortcutsHelp} />
        <MemoBackToTopButton />
        {shortcutsHelpOpen && (
          <ProjectModalErrorBoundary
            resetKey="keyboard-shortcuts-dialog"
            onClose={handleCloseShortcutsHelp}
            returnFocusRef={shortcutsReturnFocusRef}
            testIdPrefix="keyboard-shortcuts"
            errorTitle="Unable to load keyboard shortcuts"
            errorDescription="The keyboard shortcuts dialog could not be loaded. Check your connection, close this message, or reload the page."
          >
            <Suspense
              fallback={
                <ProjectModalLoadingFallback
                  onClose={handleCloseShortcutsHelp}
                  returnFocusRef={shortcutsReturnFocusRef}
                  testIdPrefix="keyboard-shortcuts"
                  ariaLabel="Loading keyboard shortcuts help"
                  title="Loading shortcuts"
                  description="Preparing keyboard shortcuts guide…"
                  cancelLabel="Cancel loading keyboard shortcuts"
                />
              }
            >
              <LazyKeyboardShortcutsDialog
                isOpen={shortcutsHelpOpen}
                onClose={handleCloseShortcutsHelp}
                shortcutsEnabled={shortcutsEnabled}
                onToggleShortcutsEnabled={handleToggleShortcutsEnabled}
                returnFocusRef={shortcutsReturnFocusRef}
              />
            </Suspense>
          </ProjectModalErrorBoundary>
        )}
      </div>
    </div>
  );
}
