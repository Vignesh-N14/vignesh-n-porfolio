import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Loader2, RefreshCw, X } from 'lucide-react';

interface OverlayBehaviorOptions {
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
  panelRef: React.RefObject<HTMLDivElement | null>;
  initialFocusRef: React.RefObject<HTMLElement | null>;
  focusImmediately?: boolean;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useModalOverlayBehavior({
  onClose,
  returnFocusRef,
  panelRef,
  initialFocusRef,
  focusImmediately = true,
}: OverlayBehaviorOptions): void {
  useEffect(() => {
    const rootEl = document.getElementById('root');
    const prevRootAriaHidden = rootEl?.getAttribute('aria-hidden') ?? null;
    const prevRootInert = rootEl?.hasAttribute('inert') ?? false;

    if (rootEl) {
      rootEl.setAttribute('aria-hidden', 'true');
      rootEl.setAttribute('inert', '');
    }

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    let focusTimer: number | null = null;
    if (focusImmediately) {
      focusTimer = window.setTimeout(() => {
        initialFocusRef.current?.focus();
      }, 10);
    }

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
      if (focusTimer !== null) {
        window.clearTimeout(focusTimer);
      }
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

      returnFocusRef.current?.focus?.();
    };
  }, [onClose, returnFocusRef, panelRef, initialFocusRef, focusImmediately]);
}

interface ProjectModalLoadingFallbackProps {
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
  ariaLabel?: string;
  title?: string;
  description?: string;
  cancelLabel?: string;
  testIdPrefix?: string;
}

export const ProjectModalLoadingFallback: React.FC<ProjectModalLoadingFallbackProps> = ({
  onClose,
  returnFocusRef,
  ariaLabel = 'Loading project case study',
  title = 'Loading case study',
  description = 'Preparing project architecture and details…',
  cancelLabel = 'Cancel loading project details',
  testIdPrefix = 'project-modal',
}) => {
  const [showCard, setShowCard] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowCard(true);
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showCard) return;
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [showCard]);

  useModalOverlayBehavior({
    onClose,
    returnFocusRef,
    panelRef,
    initialFocusRef: closeButtonRef,
    focusImmediately: false,
  });

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      data-testid={`${testIdPrefix}-loading-backdrop`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-backdrop)] p-4 sm:p-6"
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
        aria-busy="true"
        aria-label={ariaLabel}
        data-testid={`${testIdPrefix}-loading`}
        className={`relative w-full max-w-md rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)] shadow-2xl transition-opacity duration-150 ${
          showCard ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div role="status" aria-live="polite" className="flex items-center gap-3 min-w-0">
            <Loader2
              className="w-5 h-5 shrink-0 animate-spin motion-reduce:animate-none text-[#F36B3B]"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-base font-bold text-[var(--text-primary)]">
                {title}
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {description}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={cancelLabel}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

interface ProjectModalErrorDialogProps {
  onReload: () => void;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
  errorTitle?: string;
  errorDescription?: string;
  testIdPrefix?: string;
}

const ProjectModalErrorDialog: React.FC<ProjectModalErrorDialogProps> = ({
  onReload,
  onClose,
  returnFocusRef,
  errorTitle = 'Unable to load project details',
  errorDescription = 'The case study view could not be loaded. Check your connection, close this dialog, or reload the page.',
  testIdPrefix = 'project-modal',
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalOverlayBehavior({
    onClose,
    returnFocusRef,
    panelRef,
    initialFocusRef: closeButtonRef,
    focusImmediately: true,
  });

  if (typeof document === 'undefined') {
    return null;
  }

  const titleId = `${testIdPrefix}-error-title`;

  return createPortal(
    <div
      data-testid={`${testIdPrefix}-error-backdrop`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-backdrop)] p-4 sm:p-6"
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
        aria-labelledby={titleId}
        data-testid={`${testIdPrefix}-error`}
        className="relative w-full max-w-md rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-[#F36B3B]" aria-hidden="true" />
            <div>
              <h3
                id={titleId}
                className="font-display text-lg font-bold text-[var(--text-primary)]"
              >
                {errorTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {errorDescription}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close error dialog"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--text-primary)] hover:bg-[var(--bg-surface-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] min-h-[42px]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onReload}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F36B3B] px-5 py-2.5 text-sm font-semibold text-[#22211F] transition-colors duration-150 hover:bg-[#e45d2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-primary)] min-h-[42px]"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Reload Page</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

interface ProjectModalErrorBoundaryProps {
  resetKey: string;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
  errorTitle?: string;
  errorDescription?: string;
  testIdPrefix?: string;
  children: React.ReactNode;
}

interface ProjectModalErrorBoundaryState {
  hasError: boolean;
}

export class ProjectModalErrorBoundary extends React.Component<
  ProjectModalErrorBoundaryProps,
  ProjectModalErrorBoundaryState
> {
  state: ProjectModalErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ProjectModalErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ProjectModalErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <ProjectModalErrorDialog
          onReload={this.handleReload}
          onClose={this.props.onClose}
          returnFocusRef={this.props.returnFocusRef}
          errorTitle={this.props.errorTitle}
          errorDescription={this.props.errorDescription}
          testIdPrefix={this.props.testIdPrefix}
        />
      );
    }

    return this.props.children;
  }
}
