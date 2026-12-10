import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Keyboard, X } from 'lucide-react';
import { SHORTCUT_ITEMS } from '../utils/keyboardShortcuts';

interface KeyboardShortcutsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  shortcutsEnabled: boolean;
  onToggleShortcutsEnabled: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const KeyboardShortcutsDialog: React.FC<KeyboardShortcutsDialogProps> = ({
  isOpen,
  onClose,
  shortcutsEnabled,
  onToggleShortcutsEnabled,
  returnFocusRef,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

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
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      data-testid="keyboard-shortcuts-backdrop"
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
        aria-labelledby="shortcuts-dialog-title"
        aria-describedby="shortcuts-dialog-description"
        data-testid="keyboard-shortcuts-dialog"
        className="animate-modal-panel relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-7">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-accent)] flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5 text-[#F36B3B]" aria-hidden="true" />
              <span>Navigation & Controls</span>
            </p>
            <h2
              id="shortcuts-dialog-title"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              Keyboard Shortcuts
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close keyboard shortcuts dialog"
            data-testid="shortcuts-dialog-close"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 sm:px-7 space-y-5">
          {/* Opt-in Toggle Row */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] px-4 py-3.5">
            <div className="min-w-0">
              <p
                id="shortcuts-toggle-label"
                className="text-sm sm:text-[15px] font-semibold text-[var(--text-primary)]"
              >
                Enable character shortcuts
              </p>
              <p
                id="shortcuts-dialog-description"
                className="mt-0.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed"
              >
                Off by default to prevent accidental triggers. Preference is saved in this browser.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span
                aria-live="polite"
                className="font-mono text-xs font-medium text-[var(--text-secondary)] min-w-[26px] text-right"
              >
                {shortcutsEnabled ? 'On' : 'Off'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={shortcutsEnabled}
                aria-labelledby="shortcuts-toggle-label"
                data-testid="shortcuts-toggle-switch"
                onClick={onToggleShortcutsEnabled}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)] motion-reduce:transition-none ${
                  shortcutsEnabled
                    ? 'border-[#F36B3B] bg-[#F36B3B]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-200 motion-reduce:transition-none ${
                    shortcutsEnabled
                      ? 'translate-x-[22px] bg-[#22211F]'
                      : 'translate-x-[3px] bg-[var(--text-primary)]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Shortcut Keycap List */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-secondary)]">
                Available Keys
              </h3>
              {!shortcutsEnabled && (
                <span className="text-xs text-[var(--text-secondary)]">
                  Character keys currently paused
                </span>
              )}
            </div>

            <ul className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)]">
              {SHORTCUT_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <span className="text-sm text-[var(--text-primary)]">
                    {item.description}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.keys.map((keyLabel, index) => (
                      <React.Fragment key={`${item.id}-${keyLabel}`}>
                        {index > 0 && (
                          <span
                            aria-hidden="true"
                            className="text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            then
                          </span>
                        )}
                        <kbd
                          className={`inline-flex min-w-[28px] h-7 items-center justify-center rounded-lg border px-2 font-mono text-xs font-semibold shadow-[0_1px_0_var(--border-subtle)] ${
                            item.alwaysAvailable || shortcutsEnabled
                              ? 'border-[var(--border-medium)] border-b-2 bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                              : 'border-[var(--border-hairline)] border-b-2 bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {keyLabel}
                        </kbd>
                      </React.Fragment>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-6 py-4 sm:px-7">
          <p className="text-xs text-[var(--text-secondary)]">
            Ignored while typing in form inputs.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] min-h-[42px] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
