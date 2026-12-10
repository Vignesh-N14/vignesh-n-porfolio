import React, { useEffect, useRef, useState } from 'react';
import { observeElementOnce } from '../utils/observerPool';
import { usePrefersReducedMotion } from '../utils/usePointerEffects';

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const SECTION_OBSERVER_OPTIONS = {
  threshold: 0.01,
  rootMargin: '0px 0px -36px 0px',
};

const ITEM_OBSERVER_OPTIONS = {
  threshold: 0.06,
  rootMargin: '0px 0px -24px 0px',
};

/**
 * Animates a section into view once using a pooled IntersectionObserver
 * (fade + subtle upward slide). Immediately visible when prefers-reduced-motion is enabled.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hasIntersected, setHasIntersected] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  const isVisible = reducedMotion || hasIntersected;

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) {
      setHasIntersected(true);
      return;
    }

    return observeElementOnce(node, SECTION_OBSERVER_OPTIONS, () => {
      setHasIntersected(true);
    });
  }, [isVisible]);

  return (
    <div
      ref={ref}
      data-revealed={isVisible ? 'true' : 'false'}
      style={{ transitionDelay: reducedMotion ? '0ms' : `${Math.round(delay * 1000)}ms` }}
      className={`transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

interface RevealItemProps {
  children: React.ReactNode;
  index?: number;
  staggerMs?: number;
  className?: string;
}

/**
 * Staggered once-only reveal wrapper for grid cards (skills, projects, education, certs).
 */
export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  index = 0,
  staggerMs = 90,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hasIntersected, setHasIntersected] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  const isVisible = reducedMotion || hasIntersected;

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) {
      setHasIntersected(true);
      return;
    }

    return observeElementOnce(node, ITEM_OBSERVER_OPTIONS, () => {
      setHasIntersected(true);
    });
  }, [isVisible]);

  const delayMs = reducedMotion ? 0 : Math.min(index * staggerMs, 360);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};
