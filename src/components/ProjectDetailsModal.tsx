import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Check,
  Compass,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Radio,
  UserCheck,
  X,
} from 'lucide-react';
import { PROJECTMATE_MODULE_GROUPS } from '../utils/portfolioData';
import {
  getProjectMateModuleGroup,
  getProjectModalData,
  type ProjectModalId,
} from '../utils/portfolioHelpers';
import { AndroidArchitectureDiagram } from './AndroidArchitectureDiagram';
import { InteractiveButton } from './InteractiveButton';
import { ProjectMateArchitectureDiagram } from './ProjectMateArchitectureDiagram';
import { TechIcon } from './TechIcon';

interface ProjectDetailsModalProps {
  projectId: ProjectModalId | null;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  projectId,
  onClose,
  returnFocusRef,
}) => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!projectId) return;

    setActiveGroupId('all');
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const rootEl = document.getElementById('root');
    const prevRootAriaHidden = rootEl?.getAttribute('aria-hidden') ?? null;
    const prevRootInert = rootEl?.hasAttribute('inert') ?? false;

    if (rootEl) {
      rootEl.setAttribute('aria-hidden', 'true');
      rootEl.setAttribute('inert', '');
    }

    // Prevent background scroll without layout shift
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;

      if (rootEl) {
        if (prevRootAriaHidden === null) {
          rootEl.removeAttribute('aria-hidden');
        } else {
          rootEl.setAttribute('aria-hidden', prevRootAriaHidden);
        }
        if (!prevRootInert) {
          rootEl.removeAttribute('inert');
        }
      }

      const restoreTarget = returnFocusRef?.current ?? previousFocusRef.current;
      restoreTarget?.focus?.();
    };
  }, [projectId, onClose, returnFocusRef]);

  if (!projectId || typeof document === 'undefined') {
    return null;
  }

  const resolved = getProjectModalData(projectId);
  const activeGroup = getProjectMateModuleGroup(activeGroupId);

  const overviewParagraphs =
    resolved.kind === 'featured'
      ? resolved.project.description
      : [resolved.project.overview, resolved.project.explorationContext];

  const problemStatement =
    resolved.kind === 'featured' ? resolved.project.problemSolved : resolved.project.objective;

  return createPortal(
    <div
      data-testid="project-modal-backdrop"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-backdrop)] p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-testid="project-details-modal"
        className="animate-modal-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8 sm:py-6">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-accent)]">
              {resolved.kind === 'featured'
                ? `Featured Project · ${resolved.project.category}`
                : `${resolved.project.category} · Concept & Simulation`}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              {resolved.project.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              {resolved.project.caseStudyBadge}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            data-testid="project-modal-close"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Editorial Case Study Body */}
        <div
          ref={bodyRef}
          data-testid="project-modal-body"
          className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-8"
        >
          {/* 1. Project Overview */}
          <section aria-labelledby="modal-case-overview">
            <h4
              id="modal-case-overview"
              className="font-display text-lg font-bold text-[var(--text-primary)] mb-3"
            >
              Project Overview
            </h4>
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-[1.75]">
              {overviewParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* 2. Problem Statement & Proposed Solution */}
          <section aria-label="Problem Statement and Proposed Solution">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-5">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Lightbulb className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
                  <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Problem Statement
                  </h4>
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-[1.7]">
                  {problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] p-5">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Compass className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
                  <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Proposed Solution
                  </h4>
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-[1.7]">
                  {resolved.project.proposedSolution}
                </p>
              </div>
            </div>
          </section>

          {/* 3. Role & Contributions */}
          <section aria-labelledby="modal-case-role">
            <div className="flex items-center gap-2.5 mb-1.5">
              <UserCheck className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
              <h4
                id="modal-case-role"
                className="font-display text-lg font-bold text-[var(--text-primary)]"
              >
                Role &amp; Contributions
              </h4>
            </div>
            <p className="text-xs sm:text-sm font-mono text-[var(--text-secondary)] mb-3.5">
              {resolved.project.roleTitle}
            </p>
            <ul className="space-y-2.5">
              {resolved.project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] px-4 py-3 text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed"
                >
                  <Check
                    className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. System Architecture */}
          <section aria-labelledby="modal-case-architecture">
            <div className="flex items-center gap-2.5 mb-3.5">
              <Cpu className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
              <h4
                id="modal-case-architecture"
                className="font-display text-lg font-bold text-[var(--text-primary)]"
              >
                System Architecture
              </h4>
            </div>

            {resolved.kind === 'featured' ? (
              <ProjectMateArchitectureDiagram
                architectureLayers={resolved.project.architectureLayers}
              />
            ) : (
              <>
                <AndroidArchitectureDiagram
                  architectureLayers={resolved.project.architectureLayers}
                />
                <div className="mt-3.5 flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] p-4 text-sm sm:text-[15px] text-[var(--text-primary)] leading-[1.7]">
                  <Radio className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0" aria-hidden="true" />
                  <p>{resolved.project.howItWorks}</p>
                </div>
              </>
            )}
          </section>

          {/* 5. Key Features */}
          {resolved.kind === 'featured' ? (
            <section aria-labelledby="modal-case-features">
              <div className="flex flex-col gap-3 mb-3.5">
                <h4
                  id="modal-case-features"
                  className="font-display text-lg font-bold text-[var(--text-primary)]"
                >
                  Key Implemented Features
                </h4>
                <div
                  role="group"
                  aria-label="Filter ProjectMate case study features by module"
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
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] ${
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

              <p className="text-sm text-[var(--text-secondary)] mb-3.5 leading-relaxed">
                {activeGroup.summary}
              </p>

              <ul
                data-testid="modal-projectmate-features-list"
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[var(--border-hairline)] pt-4"
              >
                {activeGroup.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--text-primary)]"
                  >
                    <Check
                      className="w-4 h-4 text-[#F36B3B] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section aria-labelledby="modal-case-features">
              <h4
                id="modal-case-features"
                className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
              >
                Key Capabilities &amp; Simulation Concepts
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-4">
                {resolved.project.features.map((feature) => (
                  <li
                    key={feature.title}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--text-primary)]"
                  >
                    <Check
                      className="w-4 h-4 text-[#F36B3B] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {feature.title}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {' '}
                        — {feature.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {resolved.project.keyConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* 6. Technologies Used */}
          <section aria-labelledby="modal-case-stack">
            <h4
              id="modal-case-stack"
              className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
            >
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {resolved.project.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)]"
                >
                  <TechIcon iconKey={tech.iconKey} className="w-4 h-4 shrink-0" />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Learning Outcomes */}
          <section aria-labelledby="modal-case-outcomes">
            <div className="flex items-center gap-2.5 mb-3">
              <BookOpen className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
              <h4
                id="modal-case-outcomes"
                className="font-display text-lg font-bold text-[var(--text-primary)]"
              >
                Learning Outcomes
              </h4>
            </div>
            <ul className="space-y-2.5">
              {resolved.project.learningOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] px-4 py-3 text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed"
                >
                  <Layers
                    className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div
          className={`flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] px-6 py-4 sm:px-8 ${
            resolved.kind === 'featured' && resolved.project.githubUrl
              ? 'justify-between'
              : 'justify-end'
          }`}
        >
          {resolved.kind === 'featured' && resolved.project.githubUrl && (
            <InteractiveButton
              href={resolved.project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              magneticStrength={4}
              data-testid="project-modal-source-link"
              className="group gap-2 rounded-full px-5 py-2.5 text-sm whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <Github className="w-4 h-4 text-[var(--text-primary)] shrink-0" aria-hidden="true" />
              <span>View Source Code</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </InteractiveButton>
          )}

          <button
            type="button"
            onClick={onClose}
            data-testid="project-modal-footer-close"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--text-primary)] hover:bg-[var(--bg-surface-strong)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] min-h-[42px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
