import React, { useRef, useState } from 'react';
import { calculateCardTilt } from '../utils/interactionMath';
import { usePointerEffects } from '../utils/usePointerEffects';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
  testId?: string;
}

/**
 * Interactive 3D perspective wrapper with gentle mouse-driven tilt and
 * a warm paper specular sheen. Disabled automatically on touch devices
 * and prefers-reduced-motion.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTiltDeg = 3.5,
  testId,
}) => {
  const enabled = usePointerEffects();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const next = calculateCardTilt(e.clientX, e.clientY, rect, maxTiltDeg);
    setTilt({ ...next, active: true });
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    setTilt((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      active: false,
    }));
  };

  const hasTransform = enabled && (tilt.active || tilt.rotateX !== 0 || tilt.rotateY !== 0);

  return (
    <div
      ref={cardRef}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enabled
          ? {
              transform: hasTransform
                ? `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
                : 'perspective(1200px) rotateX(0deg) rotateY(0deg)',
              transition: tilt.active
                ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: tilt.active ? 'transform' : 'auto',
            }
          : undefined
      }
      className={`relative ${className}`}
    >
      {children}

      {/* Warm Editorial Specular Sheen */}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(480px circle at ${tilt.glowX}% ${tilt.glowY}%, var(--sheen-highlight), rgba(243, 107, 59, 0.08) 40%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
};
