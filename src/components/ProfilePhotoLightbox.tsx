import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ProfilePhotoLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProfilePhotoLightbox: React.FC<ProfilePhotoLightboxProps> = ({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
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
      data-testid="profile-photo-lightbox-backdrop"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-backdrop)] p-4 sm:p-8"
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
        aria-label="Full profile photograph of Vignesh N"
        data-testid="profile-photo-lightbox"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-panel relative flex max-h-full max-w-full flex-col rounded-2xl sm:rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-surface)] p-3 sm:p-4 text-[var(--text-primary)] shadow-[var(--shadow-card)]"
      >
        <div className="mb-2.5 flex items-center justify-end">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close full profile photo"
            data-testid="profile-photo-lightbox-close"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-white">
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1262}
            height={1280}
            loading="eager"
            decoding="async"
            draggable={false}
            data-testid="profile-photo-lightbox-image"
            className="block w-auto h-auto max-h-[calc(100dvh-9.5rem)] max-w-[calc(100vw-4rem)] sm:max-h-[min(78vh,760px)] sm:max-w-[min(86vw,760px)] object-contain select-none"
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
