import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_SECTION_COPY, PERSONAL_INFO } from '../utils/portfolioData';
import { InteractiveButton } from './InteractiveButton';
import { PulseHeart } from './PulseHeart';
import { RevealSection } from './RevealSection';

type CopyFeedback = {
  field: 'email' | 'phone';
  status: 'copied' | 'failed';
} | null;

export const ContactSection: React.FC = () => {
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>(null);
  const copyTimerRef = useRef<number | null>(null);
  const copyRequestIdRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  const scheduleFeedbackReset = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      if (isMountedRef.current) {
        setCopyFeedback(null);
      }
      copyTimerRef.current = null;
    }, 2200);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    const requestId = ++copyRequestIdRef.current;

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== 'function'
    ) {
      setCopyFeedback({ field, status: 'failed' });
      scheduleFeedbackReset();
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      if (!isMountedRef.current || copyRequestIdRef.current !== requestId) return;
      setCopyFeedback({ field, status: 'copied' });
      scheduleFeedbackReset();
    } catch {
      if (!isMountedRef.current || copyRequestIdRef.current !== requestId) return;
      setCopyFeedback({ field, status: 'failed' });
      scheduleFeedbackReset();
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24 lg:py-28 focus:outline-none"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <RevealSection>
          <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface-strong)] p-8 sm:p-12 lg:p-16 shadow-[var(--shadow-card)]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
              {/* Left Column: Closing Editorial Statement & Primary Orange CTA */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--text-secondary)]">
                  Contact
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.06] text-balance">
                  {CONTACT_SECTION_COPY.heading}
                </h2>
                <p className="mt-5 text-base sm:text-[18px] text-[var(--text-secondary)] leading-[1.7] max-w-lg">
                  {CONTACT_SECTION_COPY.description}
                </p>

                <div className="mt-9 flex flex-col gap-3.5">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <InteractiveButton
                      href={`mailto:${PERSONAL_INFO.email}`}
                      variant="primary"
                      magneticStrength={6}
                      className="gap-2.5 rounded-full px-6 py-4 text-base whitespace-nowrap shrink-0 min-h-[54px]"
                    >
                      <Mail className="w-5 h-5" aria-hidden="true" />
                      <span>Send an Email</span>
                    </InteractiveButton>

                    <InteractiveButton
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      magneticStrength={6}
                      className="gap-2.5 rounded-full px-5 py-4 text-base whitespace-nowrap shrink-0 min-h-[54px] bg-[var(--bg-surface-panel)]"
                    >
                      <Linkedin className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    </InteractiveButton>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5">
                    <InteractiveButton
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      magneticStrength={6}
                      className="gap-2.5 rounded-full px-5 py-4 text-base whitespace-nowrap shrink-0 min-h-[54px] bg-[var(--bg-surface-panel)]"
                    >
                      <Github className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    </InteractiveButton>

                    <PulseHeart label="Like my portfolio" />
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Editorial Contact Ledger */}
              <div className="lg:col-span-6 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {/* Email */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-1 block truncate font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-canvas)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#F36B3B] active:scale-[0.97] transition-all shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
                  >
                    {copyFeedback?.field === 'email' && copyFeedback.status === 'copied' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--text-accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : copyFeedback?.field === 'email' && copyFeedback.status === 'failed' ? (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 text-[var(--text-accent)]" aria-hidden="true" />
                        <span>Failed</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Phone
                    </p>
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="mt-1 inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors tabular-nums rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)]"
                    >
                      <Phone className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-canvas)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#F36B3B] active:scale-[0.97] transition-all shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
                  >
                    {copyFeedback?.field === 'phone' && copyFeedback.status === 'copied' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--text-accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : copyFeedback?.field === 'phone' && copyFeedback.status === 'failed' ? (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 text-[var(--text-accent)]" aria-hidden="true" />
                        <span>Failed</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      LinkedIn
                    </p>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)]"
                    >
                      linkedin.com/in/vignesh-n14
                    </a>
                  </div>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile in a new tab"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-canvas)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#F36B3B] active:scale-[0.97] transition-all shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* GitHub */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      GitHub
                    </p>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)]"
                    >
                      github.com/Vignesh-N14
                    </a>
                  </div>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile in a new tab"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-canvas)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#F36B3B] active:scale-[0.97] transition-all shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B]"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Location */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Location
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      <MapPin className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
                      <span>{PERSONAL_INFO.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p role="status" aria-live="polite" className="sr-only">
              {copyFeedback?.status === 'failed'
                ? `Failed to copy ${copyFeedback.field === 'email' ? 'email address' : 'phone number'} to clipboard.`
                : copyFeedback?.status === 'copied'
                  ? `${copyFeedback.field === 'email' ? 'Email address' : 'Phone number'} copied to clipboard.`
                  : ''}
            </p>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
