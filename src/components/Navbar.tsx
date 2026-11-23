import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../utils/portfolioData';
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
  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollToTarget = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${targetId}`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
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
                  className={`group relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] rounded ${
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#F36B3B] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
          className="h-full w-full origin-left bg-[#F36B3B]/80 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Responsive Mobile Navigation Drawer (layered cleanly below sticky header without altering header height) */}
      {mobileOpen && (
        <nav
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
                  className={`flex items-center justify-between py-3 text-base font-medium transition-colors min-h-[44px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] ${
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
