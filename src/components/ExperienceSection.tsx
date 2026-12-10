import React from 'react';
import { EXPERIENCE_DATA } from '../utils/portfolioData';
import { RevealItem, RevealSection } from './RevealSection';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <RevealSection>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Column: Editorial Timeline Header & Role */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                Professional Experience
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                Internship Experience
              </h2>

              <div className="mt-10 border-t border-[var(--border-medium)] pt-7">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F36B3B] shrink-0" aria-hidden="true" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Internship
                  </p>
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                  {EXPERIENCE_DATA.position}
                </h3>
                <p className="mt-2 text-lg sm:text-xl font-semibold text-[var(--text-accent)]">
                  {EXPERIENCE_DATA.company}
                </p>
              </div>
            </div>

            {/* Right Column: Ruled Editorial Responsibilities Timeline */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-5">
                Key Responsibilities
              </p>

              <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {EXPERIENCE_DATA.responsibilities.map((item, idx) => (
                  <li
                    key={item}
                    className="group py-5 sm:py-6 px-3 -mx-3 rounded-xl transition-colors duration-200 hover:bg-[var(--bg-surface-soft)]"
                  >
                    <RevealItem index={idx} staggerMs={70}>
                      <p className="text-base sm:text-[18px] text-[var(--text-primary)] leading-[1.7]">
                        {item}
                      </p>
                    </RevealItem>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
