
import React, { Suspense, useCallback, useRef, useState } from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../utils/portfolioData';
import { InteractiveButton } from './InteractiveButton';
import {
  ProjectModalErrorBoundary,
  ProjectModalLoadingFallback,
} from './ProjectModalBoundary';
import { TiltCard } from './TiltCard';

const BASE_URL = import.meta.env.BASE_URL;
const HERO_PHOTO_WEBP_SRC = `${BASE_URL}assets/aistudio/passport_photo_thumb.webp`;
const PROFILE_PHOTO_SRC = `${BASE_URL}assets/aistudio/passport_photo_dd8337b5.jpeg`;
const RESUME_PDF_HREF = `${BASE_URL}Vignesh_N_Resume.pdf`;

const LazyProfilePhotoLightbox = React.lazy(() =>
  import('./ProfilePhotoLightbox').then((mod) => ({
    default: mod.ProfilePhotoLightbox,
  }))
);

export const HeroSection: React.FC = () => {
  const [isPhotoLightboxOpen, setIsPhotoLightboxOpen] = useState(false);
  const photoTriggerRef = useRef<HTMLButtonElement>(null);

  const handleClosePhotoLightbox = useCallback(() => {
    setIsPhotoLightboxOpen(false);
  }, []);

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 focus:outline-none"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Oversized Minimal Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#F36B3B]" />
              <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.2em] text-[var(--text-secondary)]">
                HELLO, I&apos;M
              </p>
            </div>

            <h1 className="mt-5 font-display text-[3.5rem] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] sm:text-[5.25rem] lg:text-[6.5rem] xl:text-[7rem] leading-[0.95] text-balance">
              <span>VIGNESH N</span>
            </h1>

            <p className="mt-6 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-[1.85rem] leading-snug max-w-2xl">
              {PERSONAL_INFO.roleTitle}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-[19px] leading-[1.75] text-[var(--text-secondary)]">
              {PERSONAL_INFO.heroSummary}
            </p>

            <div className="mt-6 flex items-center gap-2.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
              <MapPin className="w-4 h-4 text-[#F36B3B] shrink-0" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <InteractiveButton
                href="#projects"
                variant="primary"
                magneticStrength={6}
                className="group gap-2.5 rounded-full px-8 py-4 text-sm whitespace-nowrap shrink-0 min-h-[54px]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </InteractiveButton>

              <InteractiveButton
                href="#contact"
                variant="secondary"
                magneticStrength={6}
                className="gap-2.5 rounded-full px-8 py-4 text-base whitespace-nowrap shrink-0 min-h-[54px]"
              >
                <span>Get In Touch</span>
              </InteractiveButton>

              {/* Download Resume Button */}
              <InteractiveButton
                href={RESUME_PDF_HREF}
                download="Vignesh_N_Resume.pdf"
                variant="secondary"
                magneticStrength={6}
                data-testid="hero-download-resume"
                className="group gap-2.5 rounded-full px-8 py-4 text-base whitespace-nowrap shrink-0 min-h-[54px]"
              >
                <Download
                  className="w-4 h-4 text-[var(--text-primary)] shrink-0 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </InteractiveButton>
            </div>
          </div>

          {/* Right Column: Minimal Geometric Editorial Composition with Subtle Orbital Ring & Tilt */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <TiltCard
              testId="hero-visual-tilt"
              maxTiltDeg={4}
              className="w-full max-w-[460px] rounded-3xl"
            >
              <div
                data-testid="hero-visual-frame"
                className="animate-hero-float group relative w-full aspect-[4/4.3] rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-surface-strong)] p-7 sm:p-9 flex flex-col justify-between overflow-hidden shadow-[var(--shadow-card)]"
              >
                {/* Architectural Hairline Grid + Animated Dashed Orbital Ring */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 440"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle
                    cx="290"
                    cy="110"
                    r="94"
                    stroke="var(--text-primary)"
                    strokeOpacity="var(--hero-orbit-opacity)"
                    strokeWidth="1.25"
                    strokeDasharray="6 8"
                    className="animate-hero-orbit"
                  />
                  <circle
                    cx="290"
                    cy="110"
                    r="76"
                    stroke="var(--text-primary)"
                    strokeOpacity="var(--hero-ring-opacity)"
                    strokeWidth="1.15"
                  />
                  <path
                    d="M40 310 C 120 210, 260 290, 360 170"
                    stroke="var(--text-primary)"
                    strokeOpacity="var(--hero-curve-opacity)"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="36"
                    y1="64"
                    x2="148"
                    y2="64"
                    stroke="var(--text-primary)"
                    strokeOpacity="var(--hero-line-opacity)"
                  />
                  <line
                    x1="36"
                    y1="360"
                    x2="364"
                    y2="360"
                    stroke="var(--text-primary)"
                    strokeOpacity="var(--hero-line-opacity)"
                  />
                </svg>

                {/* Concentric Circular Profile Photo (clickable trigger for full-image lightbox) */}
                <button
                  ref={photoTriggerRef}
                  type="button"
                  onClick={() => setIsPhotoLightboxOpen(true)}
                  aria-label="View full profile photo of Vignesh N"
                  aria-haspopup="dialog"
                  aria-expanded={isPhotoLightboxOpen}
                  data-testid="hero-photo-trigger"
                  className="group/photo cursor-pointer absolute left-[72%] top-[25%] z-20 w-[26.5%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden border border-[var(--border-medium)] bg-[var(--bg-canvas)] ring-2 ring-[var(--bg-canvas)]/80 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.38)] transition-[scale,border-color,box-shadow] duration-200 ease-out hover:scale-[1.04] hover:border-[#F36B3B] hover:shadow-[0_14px_28px_-12px_rgba(243,107,59,0.42)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
                >
                  <picture className="block h-full w-full">
                    <source srcSet={HERO_PHOTO_WEBP_SRC} type="image/webp" />
                    <img
                      src={PROFILE_PHOTO_SRC}
                      alt="Vignesh N profile portrait"
                      width={512}
                      height={519}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full rounded-full object-cover object-top scale-[1.24] origin-[50%_26%] transition-transform duration-200 ease-out group-hover/photo:scale-[1.28] motion-reduce:transition-none motion-reduce:group-hover/photo:scale-[1.24]"
                    />
                  </picture>
                </button>

                {/* Top Editorial Folio Index */}
                <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-wider text-[var(--text-secondary)]">
                  <span>PORTFOLIO</span>
                </div>

                {/* Center Layered Minimal Typographic Planes */}
                <div className="relative z-10 my-auto pt-24 pb-1 sm:pt-[5.75rem] sm:pb-1">
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-7 shadow-[0_18px_38px_-24px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      Development Focus
                    </p>
                    <p className="mt-2 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[var(--text-primary)] leading-snug">
                      Full-Stack Web Development
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-[var(--text-secondary)]">
                      <span>React Frontend</span>
                      <span aria-hidden="true" className="text-[#F36B3B]">
                        ·
                      </span>
                      <span>Django REST APIs</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Editorial Baseline */}
                <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                  <span>B.E. in Computer Science &amp; Engineering</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F36B3B]" aria-hidden="true" />
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {isPhotoLightboxOpen && (
        <ProjectModalErrorBoundary
          resetKey="profile-photo-lightbox"
          onClose={handleClosePhotoLightbox}
          returnFocusRef={photoTriggerRef}
          testIdPrefix="profile-photo-lightbox"
          errorTitle="Unable to load photo viewer"
          errorDescription="The full profile photo viewer could not be loaded. Check your connection, close this dialog, or reload the page."
        >
          <Suspense
            fallback={
              <ProjectModalLoadingFallback
                onClose={handleClosePhotoLightbox}
                returnFocusRef={photoTriggerRef}
                testIdPrefix="profile-photo-lightbox"
                ariaLabel="Loading full profile photo"
                title="Loading photo viewer"
                description="Preparing full-resolution portrait…"
                cancelLabel="Cancel loading profile photo"
              />
            }
          >
            <LazyProfilePhotoLightbox
              isOpen={isPhotoLightboxOpen}
              onClose={handleClosePhotoLightbox}
              imageSrc={PROFILE_PHOTO_SRC}
              imageAlt="Vignesh N — full original profile photograph"
              returnFocusRef={photoTriggerRef}
            />
          </Suspense>
        </ProjectModalErrorBoundary>
      )}
    </section>
  );
};
