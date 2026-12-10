import React from 'react';

/**
 * Lightweight, compositor-friendly ambient editorial layer on the theme canvas.
 * Uses pure radial gradients and subtle hairline geometry without blur filters or WebGL.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-background"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none [contain:layout_style_paint]"
    >
      {/* Slowly shifting warm ivory / sand / charcoal editorial gradient layer */}
      <div className="ambient-canvas-layer animate-ambient-canvas absolute -inset-[14%]" />

      {/* Top-right subtle atmospheric wash */}
      <div className="ambient-wash-top animate-ambient-drift absolute -top-[18%] -right-[10%] h-[520px] w-[520px] rounded-full lg:h-[700px] lg:w-[700px]" />

      {/* Bottom-left counter-drifting atmospheric wash */}
      <div className="ambient-wash-bottom animate-ambient-drift-alt absolute -bottom-[22%] -left-[12%] h-[540px] w-[540px] rounded-full lg:h-[740px] lg:w-[740px]" />

      {/* Very faint, slow-moving warm orange ambient glow */}
      <div className="ambient-glow-warm animate-ambient-glow absolute top-[14%] left-[22%] h-[420px] w-[420px] rounded-full sm:left-[42%] md:h-[580px] md:w-[580px] lg:h-[680px] lg:w-[680px]" />

      {/* Minimal floating geometric hairlines positioned along outer margins */}
      <div className="animate-geo-drift absolute -top-6 -right-8 h-24 w-24 rounded-full border border-[var(--ambient-border)] sm:top-[8%] sm:right-[3%] lg:hidden" />
      <div className="animate-geo-drift absolute top-[18%] right-[6%] hidden h-44 w-44 rounded-full border border-[var(--ambient-border)] lg:block" />

      <div
        className="animate-geo-float absolute top-[14%] -left-5 hidden h-16 w-16 rounded-full border border-[var(--ambient-border)] xl:left-[2%] xl:block"
        style={{ animationDelay: '-9s' }}
      />

      <div
        className="animate-geo-drift absolute top-[58%] -left-8 hidden h-20 w-20 rounded-2xl border border-[var(--ambient-accent-border)] md:block xl:left-[1.25%] xl:h-24 xl:w-24"
        style={{ animationDelay: '-7s' }}
      />

      <div
        className="animate-geo-float absolute top-[64%] right-[3%] hidden h-24 w-24 rounded-2xl border border-[var(--ambient-border)] xl:block"
        style={{ animationDelay: '-16s' }}
      />

      <div
        className="animate-geo-drift absolute bottom-[8%] -left-6 h-20 w-20 rounded-full border border-[var(--ambient-accent-border)] sm:hidden"
        style={{ animationDelay: '-11s' }}
      />

      <div
        className="animate-geo-float absolute bottom-[12%] right-[10%] hidden h-20 w-20 rounded-full border border-[var(--ambient-border)] md:block"
        style={{ animationDelay: '-13s' }}
      />
    </div>
  );
};
