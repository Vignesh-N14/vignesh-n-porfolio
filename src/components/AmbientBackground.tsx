import React from 'react';

/**
 * Lightweight, compositor-friendly ambient editorial layer on the warm ivory canvas.
 * Uses pure radial gradients and subtle hairline geometry without blur filters or WebGL.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right subtle editorial wash */}
      <div
        className="absolute -top-[18%] -right-[10%] h-[680px] w-[680px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(243, 107, 59, 0.065) 0%, var(--ambient-wash-1) 42%, transparent 72%)',
        }}
      />

      {/* Bottom-left subtle atmospheric wash */}
      <div
        className="absolute -bottom-[22%] -left-[12%] h-[720px] w-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, var(--ambient-wash-2) 0%, rgba(243, 107, 59, 0.035) 45%, transparent 72%)',
        }}
      />

      {/* Minimal floating geometric hairlines */}
      <div className="animate-geo-drift absolute top-[18%] right-[7%] hidden lg:block h-44 w-44 rounded-full border border-[var(--ambient-border)]" />
      <div
        className="animate-geo-drift absolute top-[54%] left-[4%] hidden xl:block h-28 w-28 rounded-2xl border border-[#F36B3B]/[0.14]"
        style={{ animationDelay: '-7s' }}
      />
      <div
        className="animate-geo-drift absolute bottom-[14%] right-[12%] hidden xl:block h-20 w-20 rounded-full border border-[var(--ambient-border)]"
        style={{ animationDelay: '-13s' }}
      />
    </div>
  );
};
