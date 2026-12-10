export const BACK_TO_TOP_THRESHOLD = 500;

/**
 * Returns true once the user has scrolled past the vertical threshold.
 */
export function shouldShowBackToTop(
  scrollY: number,
  threshold: number = BACK_TO_TOP_THRESHOLD
): boolean {
  if (!Number.isFinite(scrollY) || !Number.isFinite(threshold)) {
    return false;
  }
  return scrollY >= threshold;
}

/**
 * Computes normalized vertical scroll progress in [0, 1].
 * Returns 0 for non-scrollable pages or non-finite inputs.
 */
export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  if (
    !Number.isFinite(scrollY) ||
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight)
  ) {
    return 0;
  }

  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) {
    return 0;
  }

  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

/**
 * Selects native scroll behavior while respecting prefers-reduced-motion.
 */
export function getBackToTopScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'instant' : 'smooth';
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export const NAVIGATE_SECTION_EVENT = 'portfolio:navigate-section';

export function scrollToTopWithFocus(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  window.dispatchEvent(
    new CustomEvent(NAVIGATE_SECTION_EVENT, { detail: { targetId: 'home' } })
  );
  window.scrollTo({
    top: 0,
    behavior: getBackToTopScrollBehavior(prefersReducedMotion()),
  });

  const topLandmark =
    document.getElementById('top') ?? document.getElementById('main-content');
  topLandmark?.focus({ preventScroll: true });
}

export function scrollToSectionById(
  targetId: string,
  options: { moveFocus?: boolean } = {}
): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  const el = document.getElementById(targetId);
  if (!el) {
    return false;
  }
  window.dispatchEvent(
    new CustomEvent(NAVIGATE_SECTION_EVENT, { detail: { targetId } })
  );
  el.scrollIntoView({
    behavior: getBackToTopScrollBehavior(prefersReducedMotion()),
    block: 'start',
  });
  if (options.moveFocus && el instanceof HTMLElement) {
    el.focus({ preventScroll: true });
  }
  window.history.replaceState(null, '', `#${targetId}`);
  return true;
}

export interface ScrollMetrics {
  scrollY: number;
  scrollHeight: number;
  clientHeight: number;
}

export function readScrollMetrics(): ScrollMetrics {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { scrollY: 0, scrollHeight: 0, clientHeight: 0 };
  }

  const docEl = document.documentElement;
  return {
    scrollY: window.scrollY,
    scrollHeight: docEl.scrollHeight,
    clientHeight: docEl.clientHeight || window.innerHeight,
  };
}

export function subscribeViewportScroll(
  onUpdate: (metrics: ScrollMetrics) => void,
  options: { observeDocumentResize?: boolean } = {}
): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let rafId: number | null = null;

  const runUpdate = () => {
    onUpdate(readScrollMetrics());
  };

  const scheduleUpdate = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      runUpdate();
    });
  };

  runUpdate();

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  let resizeObserver: ResizeObserver | null = null;
  if (options.observeDocumentResize && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);
    if (document.body) {
      resizeObserver.observe(document.body);
    }
  }

  return () => {
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', scheduleUpdate);
    resizeObserver?.disconnect();
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}

export interface SectionPosition {
  id: string;
  top: number;
  bottom: number;
  isIntersecting?: boolean;
}

export interface ActiveSectionOptions {
  scrollY: number;
  scrollHeight: number;
  clientHeight: number;
  headerHeight?: number;
  bottomThreshold?: number;
  topThreshold?: number;
}

/**
 * Resolves the active navigation section ID accounting for sticky header height,
 * varying section heights, top-of-page Hero state, and bottom-of-page Contact state.
 */
export function resolveActiveSectionId(
  sections: ReadonlyArray<SectionPosition>,
  options: ActiveSectionOptions
): string {
  if (sections.length === 0) {
    return 'home';
  }

  const {
    scrollY,
    scrollHeight,
    clientHeight,
    headerHeight = 76,
    bottomThreshold = 24,
    topThreshold = 24,
  } = options;

  const firstId = sections[0].id;
  const lastId = sections[sections.length - 1].id;

  if (!Number.isFinite(scrollY) || scrollY <= topThreshold) {
    return firstId;
  }

  if (
    Number.isFinite(scrollHeight) &&
    Number.isFinite(clientHeight) &&
    scrollHeight > clientHeight &&
    scrollY + clientHeight >= scrollHeight - bottomThreshold
  ) {
    return lastId;
  }

  const activationLine = headerHeight + 64;

  for (const section of sections) {
    if (section.top <= activationLine && section.bottom > activationLine) {
      return section.id;
    }
  }

  let latestPassed: string | null = null;
  for (const section of sections) {
    if (section.top <= activationLine) {
      latestPassed = section.id;
    }
  }
  if (latestPassed !== null) {
    return latestPassed;
  }

  const intersecting = sections.find((section) => section.isIntersecting);
  if (intersecting) {
    return intersecting.id;
  }

  return firstId;
}
