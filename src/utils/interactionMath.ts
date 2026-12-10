export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CardTiltResult {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
}

export interface MagneticOffsetResult {
  x: number;
  y: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

/**
 * Computes subtle 3D tilt angles (degrees) and specular light reflection position (%)
 * from pointer coordinates inside a card.
 */
export function calculateCardTilt(
  clientX: number,
  clientY: number,
  rect: RectBounds,
  maxTiltDeg = 4.5
): CardTiltResult {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }

  const normX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const normY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const centeredX = (normX - 0.5) * 2; // -1 to 1
  const centeredY = (normY - 0.5) * 2; // -1 to 1

  const rotateX = Number((-centeredY * maxTiltDeg).toFixed(2));
  const rotateY = Number((centeredX * maxTiltDeg).toFixed(2));

  return {
    rotateX,
    rotateY,
    glowX: Number((normX * 100).toFixed(2)),
    glowY: Number((normY * 100).toFixed(2)),
  };
}

/**
 * Computes a gentle magnetic offset (in px) toward the cursor for interactive buttons.
 */
export function calculateMagneticOffset(
  clientX: number,
  clientY: number,
  rect: RectBounds,
  maxOffsetPx = 5
): MagneticOffsetResult {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const relX = clamp((clientX - centerX) / (rect.width / 2), -1, 1);
  const relY = clamp((clientY - centerY) / (rect.height / 2), -1, 1);

  return {
    x: Number((relX * maxOffsetPx).toFixed(2)),
    y: Number((relY * maxOffsetPx).toFixed(2)),
  };
}

/**
 * Determines whether pointer-driven desktop effects (cursor glow, 3D tilt, magnetic hover)
 * should run based on user motion preferences and pointer capabilities.
 */
export function shouldEnablePointerEffects(options: {
  prefersReducedMotion: boolean;
  hasFinePointer: boolean;
  canHover: boolean;
}): boolean {
  return !options.prefersReducedMotion && options.hasFinePointer && options.canHover;
}

/**
 * Generates a deterministic cache key for pooling IntersectionObservers
 * that share identical threshold and rootMargin configuration.
 */
export function getObserverPoolKey(threshold: number, rootMargin: string): string {
  return `${threshold}|${rootMargin.trim()}`;
}

