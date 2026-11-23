import React from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../utils/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-14">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
              <span>VIGNESH N</span>
            </p>
            <p className="mt-1.5 text-sm sm:text-base text-[var(--text-secondary)]">
              {PERSONAL_INFO.roleTitle}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm font-semibold shrink-0">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label={`Email ${PERSONAL_INFO.name}`}
              className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors underline decoration-[#F36B3B]/60 underline-offset-4 rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              Email
            </a>
            <span aria-hidden="true" className="text-[var(--text-secondary)]">
              ·
            </span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vignesh N on LinkedIn"
              className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors underline decoration-[#F36B3B]/60 underline-offset-4 rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="mt-8 pt-7 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-7 gap-y-2.5"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm sm:text-[15px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-7 pt-6 border-t border-[var(--border-subtle)] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm text-[var(--text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Vignesh N. All rights reserved.</p>
          <p className="text-[var(--text-secondary)]">{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};
