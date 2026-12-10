import React from 'react';
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  LANGUAGES_DATA,
} from '../utils/portfolioData';
import { RevealItem, RevealSection } from './RevealSection';

export const EducationAndCertsSection: React.FC = () => {
  return (
    <>
      {/* Education Section — Spacious Two-Column Editorial Cards */}
      <section
        id="education"
        className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <RevealSection>
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                Academic Background
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                Education
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {EDUCATION_DATA.map((edu, idx) => (
                <RevealItem key={edu.institution} index={idx} staggerMs={90}>
                  <article className="h-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] p-7 sm:p-9 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36B3B]/60 hover:bg-[var(--bg-surface-hover)] hover:shadow-[var(--shadow-card)]">
                    <div>
                      <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        {edu.location}
                      </p>
                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                        {edu.institution}
                      </h3>
                    </div>

                    <p className="mt-6 pt-5 border-t border-[var(--border-hairline)] text-base sm:text-lg font-medium text-[var(--text-secondary)]">
                      {edu.degree}
                    </p>
                  </article>
                </RevealItem>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Certifications & Languages Section — Editorial Ruled List */}
      <section
        id="certifications"
        className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <RevealSection>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                  Credentials
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                  Certifications
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-[1.7]">
                  Professional learning and certifications in Industry 4.0, Industrial IoT, and Python programming.
                </p>

                {/* Minimal Languages Display */}
                <div className="mt-10 border-t border-[var(--border-hairline)] pt-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[var(--text-secondary)]">
                    Languages
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {LANGUAGES_DATA.map((lang, idx) => (
                      <React.Fragment key={lang}>
                        <span>{lang}</span>
                        {idx < LANGUAGES_DATA.length - 1 && (
                          <span aria-hidden="true" className="text-[#F36B3B]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Editorial List with Subtle Hover Highlight */}
              <div className="lg:col-span-7">
                <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                  {CERTIFICATIONS_DATA.map((cert, idx) => (
                    <li
                      key={`${cert.issuer}-${cert.title}`}
                      className="group py-6 sm:py-7 px-3 -mx-3 rounded-xl transition-colors duration-200 hover:bg-[var(--bg-surface-soft)]"
                    >
                      <RevealItem
                        index={idx}
                        staggerMs={80}
                        className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <span className="font-display text-sm sm:text-base font-bold tracking-wide uppercase text-[var(--text-accent)] shrink-0">
                          {cert.issuer}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] sm:text-right leading-snug">
                          {cert.title}
                        </h3>
                      </RevealItem>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
};
