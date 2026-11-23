import React, { useEffect, useRef } from 'react';
import {
  Bluetooth,
  Check,
  Code2,
  Cpu,
  Layers,
  Lightbulb,
  MonitorSmartphone,
  Wifi,
  X,
} from 'lucide-react';
import { getProjectModalData, type ProjectModalId } from '../utils/portfolioHelpers';
import { TechIcon } from './TechIcon';

interface ProjectDetailsModalProps {
  projectId: ProjectModalId | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  projectId,
  onClose,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!projectId) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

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
      previousFocusRef.current?.focus?.();
    };
  }, [projectId, onClose]);

  if (!projectId) {
    return null;
  }

  const resolved = getProjectModalData(projectId);

  return (
    <div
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
          <div>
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
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-7">
          {resolved.kind === 'featured' ? (
            <>
              <section aria-labelledby="modal-pm-overview">
                <h4
                  id="modal-pm-overview"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3"
                >
                  Project Overview
                </h4>
                <div className="space-y-3 text-base text-[var(--text-secondary)] leading-[1.75]">
                  {resolved.project.description.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              <section
                aria-labelledby="modal-pm-problem"
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-5"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Lightbulb className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
                  <h4
                    id="modal-pm-problem"
                    className="font-display text-lg font-bold text-[var(--text-primary)]"
                  >
                    Problem It Solves
                  </h4>
                </div>
                <p className="text-base text-[var(--text-primary)] leading-[1.7]">
                  {resolved.project.problemSolved}
                </p>
              </section>

              <section aria-labelledby="modal-pm-features">
                <h4
                  id="modal-pm-features"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
                >
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                  {resolved.project.features.map((feature) => (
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

              <section aria-labelledby="modal-pm-stack">
                <h4
                  id="modal-pm-stack"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
                >
                  Technology Stack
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

              <section aria-labelledby="modal-pm-dev">
                <div className="flex items-center gap-2.5 mb-3">
                  <Code2 className="w-5 h-5 text-[#F36B3B] shrink-0" aria-hidden="true" />
                  <h4
                    id="modal-pm-dev"
                    className="font-display text-lg font-bold text-[var(--text-primary)]"
                  >
                    Development Details
                  </h4>
                </div>
                <ul className="space-y-3">
                  {resolved.project.developmentDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] px-4 py-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <Layers
                        className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <>
              <section aria-labelledby="modal-pc-overview">
                <h4
                  id="modal-pc-overview"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3"
                >
                  Project Overview
                </h4>
                <p className="text-base text-[var(--text-secondary)] leading-[1.75]">
                  {resolved.project.description}
                </p>
                <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-4 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {resolved.project.explorationContext}
                </div>
              </section>

              <section aria-labelledby="modal-pc-tech">
                <h4
                  id="modal-pc-tech"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
                >
                  Technologies &amp; Concepts Explored
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {resolved.project.protocols.map((protocol) => {
                    const icon =
                      protocol === 'Wi-Fi' ? (
                        <Wifi className="w-5 h-5 text-[#F36B3B]" aria-hidden="true" />
                      ) : protocol === 'Bluetooth' ? (
                        <Bluetooth className="w-5 h-5 text-[var(--text-primary)]" aria-hidden="true" />
                      ) : protocol === 'Socket Programming' ? (
                        <Cpu className="w-5 h-5 text-[#F36B3B]" aria-hidden="true" />
                      ) : (
                        <MonitorSmartphone
                          className="w-5 h-5 text-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                      );

                    return (
                      <div
                        key={protocol}
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-center"
                      >
                        {icon}
                        <span className="text-sm font-semibold text-[var(--text-primary)]">{protocol}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section aria-labelledby="modal-pc-highlights">
                <h4
                  id="modal-pc-highlights"
                  className="font-display text-lg font-bold text-[var(--text-primary)] mb-3.5"
                >
                  Main Research &amp; Simulation Highlights
                </h4>
                <ul className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                  {resolved.project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-[#F36B3B] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-[var(--border-hairline)] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-150 hover:border-[var(--text-primary)] hover:bg-[var(--bg-surface-strong)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] min-h-[42px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
