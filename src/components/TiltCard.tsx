import React, { useEffect, useMemo, useRef } from 'react';
import { calculateCardTilt } from '../utils/interactionMath';
import { usePointerEffects } from '../utils/usePointerEffects';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
  testId?: string;
}

const ACTIVE_TRANSITION = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)';
const IDLE_TRANSITION = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
const IDLE_TRANSFORM = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';

/**
 * Interactive 3D perspective wrapper with gentle mouse-driven tilt and
 * a warm paper specular sheen. Updates styles via requestAnimationFrame and refs
 * so pointer movement causes zero React re-renders.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTiltDeg = 3.5,
  testId,
}) => {
  const enabled = usePointerEffects();
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const latestPointerRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      isHoveredRef.current = false;
      latestPointerRef.current = null;
    };
  }, [enabled]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !cardRef.current) return;
    latestPointerRef.current = { x: e.clientX, y: e.clientY };
    isHoveredRef.current = true;

    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      const cardEl = cardRef.current;
      const coords = latestPointerRef.current;
      if (!cardEl || !coords || !isHoveredRef.current) return;

      const rect = cardEl.getBoundingClientRect();
      const next = calculateCardTilt(coords.x, coords.y, rect, maxTiltDeg);

      cardEl.style.transform = `perspective(1200px) rotateX(${next.rotateX}deg) rotateY(${next.rotateY}deg)`;
      cardEl.style.transition = ACTIVE_TRANSITION;
      cardEl.style.willChange = 'transform';

      if (sheenRef.current) {
        sheenRef.current.style.opacity = '1';
        sheenRef.current.style.background = `radial-gradient(480px circle at ${next.glowX}% ${next.glowY}%, var(--sheen-highlight), rgba(243, 107, 59, 0.08) 40%, transparent 72%)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    isHoveredRef.current = false;
    latestPointerRef.current = null;

    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    if (cardRef.current) {
      cardRef.current.style.transform = IDLE_TRANSFORM;
      cardRef.current.style.transition = IDLE_TRANSITION;
      cardRef.current.style.willChange = 'auto';
    }

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  const baseCardStyle = useMemo<React.CSSProperties | undefined>(
    () =>
      enabled
        ? {
            transform: IDLE_TRANSFORM,
            transition: IDLE_TRANSITION,
            willChange: 'auto',
          }
        : undefined,
    [enabled]
  );

  const baseSheenStyle = useMemo<React.CSSProperties>(
    () => ({
      opacity: 0,
      background:
        'radial-gradient(480px circle at 50% 50%, var(--sheen-highlight), rgba(243, 107, 59, 0.08) 40%, transparent 72%)',
    }),
    []
  );

  return (
    <div
      ref={cardRef}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={baseCardStyle}
      className={`relative ${className}`}
    >
      {children}

      {/* Warm Editorial Specular Sheen */}
      {enabled && (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={baseSheenStyle}
        />
      )}
    </div>
  );
};
