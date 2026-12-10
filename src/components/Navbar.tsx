import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../utils/portfolioData';
import {
  NAVIGATE_SECTION_EVENT,
  calculateScrollProgress,
  prefersReducedMotion,
  readScrollMetrics,
  resolveActiveSectionId,
  scrollToSectionById,
  subscribeViewportScroll,
} from '../utils/scrollHelpers';
import type { ThemeMode } from '../utils/theme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const intersectingIdsRef = useRef<Set<string>>(new Set());
  const navLockRef = useRef<{ targetId: string; timeoutId: number } | null>(null);

  const clearNavLock = () => {
    if (navLockRef.current !== null) {
      window.clearTimeout(navLockRef.current.timeoutId);
      navLockRef.current = null;
    }
  };

  const lockActiveDuringSmoothScroll = (targetId: string) => {
    clearNavLock();
    setActiveSection(targetId);

    if (prefersReducedMotion()) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      navLockRef.current = null;
    }, 1300);
    navLockRef.current = { targetId, timeoutId };
  };

  const scrollToTarget = (targetId: string) => {
    lockActiveDuringSmoothScroll(targetId);
    scrollToSectionById(targetId);
  };

  useEffect(() => {
    const intersectingIds = intersectingIdsRef.current;
    let observerRafId: number | null = null;
    let hashRafId: number | null = null;
    let cachedHeaderHeight = headerRef.current?.getBoundingClientRect().height || 76;

    const refreshHeaderHeight = () => {
      const measured = headerRef.current?.getBoundingClientRect().height;
      if (measured && measured > 0) {
        cachedHeaderHeight = measured;
      }
    };

    const evaluateScrollAndActiveSection = (metrics = readScrollMetrics()) => {
      const { scrollY, scrollHeight, clientHeight } = metrics;
      const progress = calculateScrollProgress(scrollY, scrollHeight, clientHeight);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextScrolled = scrollY > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const headerHeight = cachedHeaderHeight;
      const sections = NAV_ITEMS.flatMap((item) => {
        const el = document.getElementById(item.id);
        if (!el) return [];
        const rect = el.getBoundingClientRect();
        return [
          {
            id: item.id,
            top: rect.top,
            bottom: rect.bottom,
            isIntersecting: intersectingIds.has(item.id),
          },
        ];
      });

      const resolved = resolveActiveSectionId(sections, {
        scrollY,
        scrollHeight,
        clientHeight,
        headerHeight,
      });

      const lock = navLockRef.current;
      if (lock) {
        if (resolved === lock.targetId) {
          clearNavLock();
          setActiveSection((prev) => (prev === resolved ? prev : resolved));
        }
        return;
      }

      setActiveSection((prev) => (prev === resolved ? prev : resolved));
    };

    const scheduleObserverEval = () => {
      if (observerRafId !== null) return;
      observerRafId = window.requestAnimationFrame(() => {
        observerRafId = null;
        evaluateScrollAndActiveSection();
      });
    };

    const unsubscribeScroll = subscribeViewportScroll(evaluateScrollAndActiveSection, {
      observeDocumentResize: true,
    });

    let sectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.id;
            if (!id) continue;
            if (entry.isIntersecting) {
              intersectingIds.add(id);
            } else {
              intersectingIds.delete(id);
            }
          }
          scheduleObserverEval();
        },
        {
          rootMargin: '-76px 0px -50% 0px',
          threshold: [0, 0.1, 0.25, 0.5],
        }
      );

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          sectionObserver.observe(el);
        }
      }
    }

    const handleUserInterrupt = () => {
      if (navLockRef.current) {
        clearNavLock();
        scheduleObserverEval();
      }
    };

    const handleScrollEnd = () => {
      if (navLockRef.current) {
        clearNavLock();
        evaluateScrollAndActiveSection();
      }
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && NAV_ITEMS.some((item) => item.id === hashId)) {
        lockActiveDuringSmoothScroll(hashId);
      }
      if (hashRafId !== null) {
        window.cancelAnimationFrame(hashRafId);
      }
      hashRafId = window.requestAnimationFrame(() => {
        hashRafId = null;
        evaluateScrollAndActiveSection();
      });
    };

    if (window.location.hash) {
      hashRafId = window.requestAnimationFrame(() => {
        hashRafId = null;
        evaluateScrollAndActiveSection();
      });
    }

    const handleNavigateSectionEvent = (event: Event) => {
      const targetId = (event as CustomEvent<{ targetId?: string }>).detail?.targetId;
      if (targetId && NAV_ITEMS.some((item) => item.id === targetId)) {
        lockActiveDuringSmoothScroll(targetId);
      }
    };

    let headerResizeObserver: ResizeObserver | null = null;
    if (headerRef.current && typeof ResizeObserver !== 'undefined') {
      headerResizeObserver = new ResizeObserver((entries) => {
        const entryHeight = entries[0]?.contentRect.height;
        if (entryHeight && entryHeight > 0) {
          cachedHeaderHeight = entryHeight;
        } else {
          refreshHeaderHeight();
        }
      });
      headerResizeObserver.observe(headerRef.current);
    }

    window.addEventListener('resize', refreshHeaderHeight, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener(NAVIGATE_SECTION_EVENT, handleNavigateSectionEvent);
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    window.addEventListener('wheel', handleUserInterrupt, { passive: true });
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });

    return () => {
      unsubscribeScroll();
      headerResizeObserver?.disconnect();
      sectionObserver?.disconnect();
      intersectingIds.clear();
      clearNavLock();
      window.removeEventListener('resize', refreshHeaderHeight);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener(NAVIGATE_SECTION_EVENT, handleNavigateSectionEvent);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('wheel', handleUserInterrupt);
      window.removeEventListener('touchstart', handleUserInterrupt);
      if (observerRafId !== null) {
        window.cancelAnimationFrame(observerRafId);
      }
      if (hashRafId !== null) {
        window.cancelAnimationFrame(hashRafId);
      }
    };
  }, []);

  useEffect(() => {
    if (mobileOpen || !pendingTarget) return;

    const targetId = pendingTarget;
    setPendingTarget(null);

    const frameId = window.requestAnimationFrame(() => {
      scrollToTarget(targetId);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [mobileOpen, pendingTarget]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.querySelector('[role="dialog"][aria-modal="true"]') !== null) {
          return;
        }
        e.preventDefault();
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;

      if (
        mobileMenuRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }

      setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) {
      setMobileOpen(false);
      return;
    }
    e.preventDefault();

    if (mobileOpen) {
      setPendingTarget(targetId);
      setMobileOpen(false);
      return;
    }

    scrollToTarget(targetId);
  };

  const isDark = theme === 'dark';

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full transition-colors duration-200 motion-reduce:transition-none ${
        scrolled
          ? 'bg-[var(--bg-header-scrolled)] border-b border-[var(--border-medium)] shadow-[var(--shadow-header)]'
          : 'bg-[var(--bg-header)] border-b border-[var(--border-subtle)]'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Left: Editorial Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] rounded px-1"
        >
          <span>VIGNESH N</span>
        </a>

        {/* Right: Single-Line Navigation Links + Compact Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] rounded ${
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#F36B3B] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isActive
                        ? 'scale-x-100 opacity-100'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-85'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            data-testid="theme-toggle-button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-medium)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-strong)] hover:border-[#F36B3B]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] text-[#F36B3B]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[var(--border-medium)] bg-[var(--bg-surface)] p-2.5 text-[var(--text-primary)] hover:bg-[var(--bg-surface-strong)] transition-colors min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          data-testid="scroll-progress-bar"
          className="h-full w-full origin-left bg-[var(--accent-primary)]/80 will-change-transform transition-transform duration-100 ease-out motion-reduce:transition-none"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Responsive Mobile Navigation Drawer (layered cleanly below sticky header without altering header height) */}
      {mobileOpen && (
        <nav
          ref={mobileMenuRef}
          id="mobile-navigation-menu"
          aria-label="Mobile Navigation"
          className="lg:hidden absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-77px)] overflow-y-auto border-t border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-8 shadow-[0_18px_38px_-20px_rgba(0,0,0,0.28)]"
        >
          <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between py-3 text-base font-medium transition-colors motion-reduce:transition-none min-h-[44px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] ${
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#F36B3B]"
                    />
                  )}
                </a>
              );
            })}
          </div>
          <p className="mt-3 pt-3 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)]">
            {PERSONAL_INFO.location}
          </p>
        </nav>
      )}
    </header>
  );
};
