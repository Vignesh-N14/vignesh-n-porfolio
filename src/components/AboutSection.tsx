import React from 'react';
import { ABOUT_PARAGRAPHS } from '../utils/portfolioData';
import { RevealItem, RevealSection } from './RevealSection';

const EDITORIAL_PRINCIPLES = [
  {
    title: 'Analytical Thinking',
    detail: 'Structured problem solving grounded in Computer Science engineering.',
  },
  {
    title: 'Full-Stack Exploration',
    detail: 'Connecting clean web interfaces with Python and Django backends.',
  },
  {
    title: 'Continuous Growth',
    detail: 'Proactive learning, team collaboration, and thoughtful execution.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <RevealSection>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Column: Editorial Heading + Unboxed Focus List */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                Profile
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] text-balance">
                A little about me
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-[1.7]">
                Focused on building dependable software and growing through real-world engineering collaboration.
              </p>

              <div className="mt-9 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {EDITORIAL_PRINCIPLES.map((item, idx) => (
                  <RevealItem key={item.title} index={idx} staggerMs={80}>
                    <div className="group py-4 sm:py-5 px-3 -mx-3 rounded-xl transition-colors duration-200 hover:bg-[var(--bg-surface-soft)]">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </RevealItem>
                ))}
              </div>
            </div>

            {/* Right Column: Spacious Editorial Prose */}
            <div className="lg:col-span-7 lg:pt-8">
              <div className="space-y-7 text-lg sm:text-[21px] leading-[1.78] text-[var(--text-primary)]">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-4 border-t border-[var(--border-hairline)] pt-6 text-base text-[var(--text-secondary)]">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#F36B3B] shrink-0" />
                <span>
                  Open to software engineering and full-stack developer opportunities.
                </span>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
