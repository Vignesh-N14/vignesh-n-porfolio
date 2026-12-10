import React, { Suspense, useCallback, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bluetooth,
  Check,
  Cpu,
  ExternalLink,
  Github,
  MonitorSmartphone,
  Wifi,
} from 'lucide-react';
import {
  PROJECTMATE_DATA,
  PROJECTMATE_MODULE_GROUPS,
  SECONDARY_PROJECT_DATA,
} from '../utils/portfolioData';
import { getProjectMateModuleGroup, type ProjectModalId } from '../utils/portfolioHelpers';
import { InteractiveButton } from './InteractiveButton';
import {
  ProjectModalErrorBoundary,
  ProjectModalLoadingFallback,
} from './ProjectModalBoundary';
import { RevealItem, RevealSection } from './RevealSection';
import { TechIcon } from './TechIcon';
import { TiltCard } from './TiltCard';

const LazyProjectDetailsModal = React.lazy(() =>
  import('./ProjectDetailsModal').then((mod) => ({
    default: mod.ProjectDetailsModal,
  }))
);

export const ProjectsSection: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [openModalId, setOpenModalId] = useState<ProjectModalId | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleOpenModal = useCallback(
    (modalId: ProjectModalId, triggerElement: HTMLElement | null) => {
      triggerRef.current = triggerElement;
      setOpenModalId(modalId);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setOpenModalId(null);
  }, []);

  const activeGroup = getProjectMateModuleGroup(activeGroupId);

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28 focus:outline-none"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <RevealSection>
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Projects
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-[1.7]">
              A selection of projects demonstrating my skills in full-stack development, API integration, team collaboration, and Android-based communication systems.
            </p>
          </div>

          {/* PROJECT 1 — PROJECTMATE (Prominent Featured Software Showcase) */}
          <RevealItem index={0} staggerMs={110}>
            <article
              aria-labelledby="projectmate-title"
              className="mt-12 rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-surface-card)] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card)] transition-colors duration-300 hover:border-[var(--border-medium)]"
            >
              {/* Header Row */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--border-hairline)] pb-8">
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-[var(--text-accent)]">
                    Featured Project · {PROJECTMATE_DATA.category}
                  </p>
                  <h3
                    id="projectmate-title"
                    className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]"
                  >
                    {PROJECTMATE_DATA.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
                  <InteractiveButton
                    type="button"
                    variant="primary"
                    magneticStrength={5}
                    onClick={(e) => handleOpenModal('projectmate', e.currentTarget)}
                    className="group gap-2.5 rounded-full px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base whitespace-nowrap shrink-0 min-h-[50px]"
                  >
                    <span>Explore Project</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </InteractiveButton>

                  {PROJECTMATE_DATA.githubUrl && (
                    <InteractiveButton
                      href={PROJECTMATE_DATA.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      magneticStrength={5}
                      data-testid="projectmate-source-link"
                      className="group gap-2.5 rounded-full px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base whitespace-nowrap shrink-0 min-h-[50px]"
                    >
                      <Github className="w-4 h-4 text-[var(--text-primary)] shrink-0" aria-hidden="true" />
                      <span>View Source Code</span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </InteractiveButton>
                  )}
                </div>
              </div>

              {/* 12-Column Balanced Showcase */}
              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
                {/* Left Column (6 cols): Interactive Software Architecture Preview inside 3D TiltCard */}
                <div className="lg:col-span-6">
                  <TiltCard
                    testId="projectmate-tilt-card"
                    maxTiltDeg={3.5}
                    className="overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-surface-strong)] p-6 sm:p-8 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 text-xs font-mono font-medium text-[var(--text-secondary)]">
                      <span>PROJECTMATE PLATFORM ARCHITECTURE</span>
                      <span className="inline-flex items-center gap-2 text-[var(--text-primary)]">
                        <span className="h-2 w-2 rounded-full bg-[#F36B3B]" aria-hidden="true" />
                        <span>Click a module to filter features</span>
                      </span>
                    </div>

                    {/* Interactive Architecture Modules (synced with feature filter tabs) */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        aria-pressed={activeGroupId === 'identity'}
                        onClick={() =>
                          setActiveGroupId((prev) => (prev === 'identity' ? 'all' : 'identity'))
                        }
                        className={`text-left rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] ${
                          activeGroupId === 'identity'
                            ? 'border-[#F36B3B] bg-[var(--bg-canvas)] ring-1 ring-[#F36B3B]/45 shadow-md'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[#F36B3B]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                            Profiles &amp; Skills
                          </p>
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                              activeGroupId === 'identity' ? 'bg-[#F36B3B]' : 'bg-[var(--border-medium)]'
                            }`}
                          />
                        </div>
                        <p className="mt-2 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                          User authentication, developer profiles, skill verification, and availability management.
                        </p>
                      </button>

                      <button
                        type="button"
                        aria-pressed={activeGroupId === 'matching'}
                        onClick={() =>
                          setActiveGroupId((prev) => (prev === 'matching' ? 'all' : 'matching'))
                        }
                        className={`text-left rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] ${
                          activeGroupId === 'matching'
                            ? 'border-[#F36B3B] bg-[var(--bg-canvas)] ring-1 ring-[#F36B3B]/45 shadow-md'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[#F36B3B]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                            Skill-Based Matching
                          </p>
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                              activeGroupId === 'matching' ? 'bg-[#F36B3B]' : 'bg-[var(--border-medium)]'
                            }`}
                          />
                        </div>
                        <p className="mt-2 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                          Discovering projects based on required skills and managing team join requests.
                        </p>
                      </button>

                      <button
                        type="button"
                        aria-pressed={activeGroupId === 'workflow'}
                        onClick={() =>
                          setActiveGroupId((prev) => (prev === 'workflow' ? 'all' : 'workflow'))
                        }
                        className={`sm:col-span-2 text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] ${
                          activeGroupId === 'workflow'
                            ? 'border-[#F36B3B] bg-[var(--bg-module-dark)] text-[var(--text-module-dark)] ring-2 ring-[#F36B3B]/70 shadow-lg'
                            : 'border-[var(--border-medium)] bg-[var(--bg-module-dark)] text-[var(--text-module-dark)] hover:border-[#F36B3B]/70'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[var(--text-module-dark-muted)]">
                            Project Execution &amp; Collaboration
                          </span>
                          <span className="h-1.5 w-10 rounded-full bg-[#F36B3B]" aria-hidden="true" />
                        </div>
                        <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[var(--text-module-dark)]">
                          Team Collaboration, Task Tracking &amp; GitHub Integration
                        </p>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-[var(--text-module-dark-muted)] leading-relaxed">
                          Team formation, task management, activity notifications, and project contribution history.
                        </p>
                      </button>
                    </div>

                    {/* Full-Stack Architecture Layers Strip */}
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-panel)] p-4 text-xs sm:text-sm">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Frontend
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          React · Bootstrap
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Backend API
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          Django · DRF
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Database
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          SQLite
                        </p>
                      </div>
                    </div>

                    {/* Technology Stack Footer Strip */}
                    <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {PROJECTMATE_DATA.techStack.map((tech) => (
                          <span
                            key={tech.name}
                            className="skill-tag-editorial group/badge inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                          >
                            <TechIcon
                              iconKey={tech.iconKey}
                              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/badge:scale-110"
                            />
                            <span>{tech.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </div>

                {/* Right Column (6 cols): Narrative Description + Interactive Key Features Explorer */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="space-y-4 text-base sm:text-[18px] leading-[1.78] text-[var(--text-primary)]">
                    {PROJECTMATE_DATA.description.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {/* Interactive Module Filter */}
                  <div className="mt-8">
                    <div className="flex flex-col gap-3 mb-4">
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] whitespace-nowrap">
                        Key Features
                      </h4>
                      <div
                        role="group"
                        aria-label="Filter ProjectMate features by module"
                        className="inline-flex w-fit max-w-full flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-1"
                      >
                        {PROJECTMATE_MODULE_GROUPS.map((group) => {
                          const isActive = activeGroup.id === group.id;
                          return (
                            <button
                              key={group.id}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setActiveGroupId(group.id)}
                              className={`rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-primary)] ${
                                isActive
                                  ? 'bg-[#F36B3B] text-[#22211F] shadow-sm'
                                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {group.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-4 leading-relaxed">
                      {activeGroup.summary}
                    </p>

                    <ul
                      data-testid="projectmate-features-list"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[var(--border-hairline)] pt-4"
                    >
                      {activeGroup.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 py-1 text-[15px] sm:text-base text-[var(--text-primary)] leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </RevealItem>

          {/* PROJECT 2 — ANDROID BASED PC CONTROL SYSTEM (Balanced Editorial Showcase) */}
          <RevealItem index={1} staggerMs={120}>
            <article
              aria-labelledby="android-pc-title"
              data-testid="android-project-card"
              className="mt-12 rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-surface-card)] p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card)] transition-colors duration-300 hover:border-[var(--border-medium)]"
            >
              {/* Header Row */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-hairline)] pb-8">
                <div>
                  <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-[var(--text-accent)]">
                    {SECONDARY_PROJECT_DATA.categoryLabel}
                  </p>
                  <h3
                    id="android-pc-title"
                    className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight"
                  >
                    {SECONDARY_PROJECT_DATA.title}
                  </h3>
                </div>

                <InteractiveButton
                  type="button"
                  variant="primary"
                  magneticStrength={5}
                  onClick={(e) => handleOpenModal('android-pc-control', e.currentTarget)}
                  className="group gap-2.5 rounded-full px-8 py-4 text-sm sm:text-base whitespace-nowrap shrink-0 min-h-[50px] self-start sm:self-auto"
                >
                  <span>Explore Project</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </InteractiveButton>
              </div>

              {/* 12-Column Balanced Showcase */}
              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
                {/* Left Column (6 cols): Description & Simulation Highlights */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="space-y-4 text-base sm:text-[18px] leading-[1.78] text-[var(--text-primary)]">
                    {SECONDARY_PROJECT_DATA.descriptionParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === SECONDARY_PROJECT_DATA.descriptionParagraphs.length - 1
                            ? 'text-[15px] sm:text-base text-[var(--text-secondary)] leading-[1.75]'
                            : undefined
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4">
                      Project Highlights
                    </h4>
                    <ul className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
                      {SECONDARY_PROJECT_DATA.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 py-0.5 text-[15px] sm:text-base text-[var(--text-primary)] leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column (6 cols): Simulation & Communication Study Card inside TiltCard */}
                <div className="lg:col-span-6">
                  <TiltCard
                    testId="secondary-project-tilt-card"
                    maxTiltDeg={3.5}
                    className="overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-surface-strong)] p-6 sm:p-8 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                      <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
                        <MonitorSmartphone className="w-5 h-5 text-[#F36B3B]" aria-hidden="true" />
                        <span className="font-display text-base sm:text-lg font-bold">
                          Communication &amp; Simulation Architecture
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[var(--text-secondary)]">
                        <Cpu className="w-4 h-4 text-[#F36B3B]" aria-hidden="true" />
                        <span>Client–Server Architecture</span>
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36B3B]/60">
                        <div className="flex items-center justify-between gap-2">
                          <Wifi className="w-5 h-5 text-[#F36B3B]" aria-hidden="true" />
                          <span className="h-2 w-2 rounded-full bg-[#F36B3B]" aria-hidden="true" />
                        </div>
                        <p className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                          Wi-Fi Sockets
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">
                          Wi-Fi-based socket communication for simulating remote input commands.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36B3B]/60">
                        <div className="flex items-center justify-between gap-2">
                          <Bluetooth className="w-5 h-5 text-[var(--text-primary)]" aria-hidden="true" />
                          <span className="h-2 w-2 rounded-full bg-[var(--border-medium)]" aria-hidden="true" />
                        </div>
                        <p className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                          Bluetooth
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">
                          Bluetooth device pairing for simulated mouse and keyboard interactions.
                        </p>
                      </div>
                    </div>

                    {/* Conceptual Communication Layers Strip */}
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-panel)] p-4 text-xs sm:text-sm">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Android Client
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          Java · Android SDK
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Communication Layer
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          Wi-Fi · Bluetooth
                        </p>
                      </div>
                      <div className="sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                          Input Simulation
                        </p>
                        <p className="mt-0.5 font-semibold text-[var(--text-primary)]">
                          Mouse &amp; Keyboard
                        </p>
                      </div>
                    </div>

                    {/* Technology Stack Footer Strip */}
                    <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {SECONDARY_PROJECT_DATA.techStack.map((tech) => (
                          <span
                            key={tech.name}
                            className="skill-tag-editorial group/badge inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                          >
                            <TechIcon
                              iconKey={tech.iconKey}
                              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/badge:scale-110"
                            />
                            <span>{tech.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </article>
          </RevealItem>
        </RevealSection>
      </div>

      {openModalId !== null && (
        <ProjectModalErrorBoundary
          resetKey={openModalId}
          onClose={handleCloseModal}
          returnFocusRef={triggerRef}
        >
          <Suspense
            fallback={
              <ProjectModalLoadingFallback
                onClose={handleCloseModal}
                returnFocusRef={triggerRef}
              />
            }
          >
            <LazyProjectDetailsModal
              projectId={openModalId}
              onClose={handleCloseModal}
              returnFocusRef={triggerRef}
            />
          </Suspense>
        </ProjectModalErrorBoundary>
      )}
    </section>
  );
};
