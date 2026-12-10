import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  BACK_TO_TOP_THRESHOLD,
  scrollToTopWithFocus,
  shouldShowBackToTop,
  subscribeViewportScroll,
} from '../utils/scrollHelpers';

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return subscribeViewportScroll(
      ({ scrollY }) => {
        const nextVisible = shouldShowBackToTop(scrollY, BACK_TO_TOP_THRESHOLD);
        setVisible((prev) => (prev === nextVisible ? prev : nextVisible));
      },
      { observeDocumentResize: true }
    );
  }, []);

  const handleBackToTop = () => {
    scrollToTopWithFocus();
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-testid="back-to-top-button"
      data-visible={visible ? 'true' : 'false'}
      onClick={handleBackToTop}
      className={`group fixed z-30 right-[calc(1.25rem+env(safe-area-inset-right,0px))] bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:right-[calc(2rem+env(safe-area-inset-right,0px))] sm:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))] inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-[opacity,transform,visibility,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F36B3B] hover:bg-[var(--bg-surface-strong)] hover:text-[#F36B3B] hover:shadow-[0_12px_28px_-12px_rgba(243,107,59,0.45)] active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${
        visible
          ? 'visible opacity-100 translate-y-0 pointer-events-auto cursor-pointer'
          : 'invisible opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp
        className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        aria-hidden="true"
      />
    </button>
  );
};
