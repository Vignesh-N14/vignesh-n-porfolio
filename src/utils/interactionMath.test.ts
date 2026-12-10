import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCardTilt,
  calculateMagneticOffset,
  getObserverPoolKey,
  lerp,
  shouldEnablePointerEffects,
} from './interactionMath';

test('calculateCardTilt returns neutral center tilt and 50% reflection at card center', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };
  const result = calculateCardTilt(300, 300, rect, 5);
  assert.equal(result.rotateX, 0);
  assert.equal(result.rotateY, 0);
  assert.equal(result.glowX, 50);
  assert.equal(result.glowY, 50);
});

test('calculateCardTilt clamps edge coordinates cleanly within maxTiltDeg', () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };
  const topLeft = calculateCardTilt(-50, -50, rect, 4);
  assert.equal(topLeft.rotateX, 4);
  assert.equal(topLeft.rotateY, -4);
  assert.equal(topLeft.glowX, 0);
  assert.equal(topLeft.glowY, 0);

  const bottomRight = calculateCardTilt(300, 200, rect, 4);
  assert.equal(bottomRight.rotateX, -4);
  assert.equal(bottomRight.rotateY, 4);
  assert.equal(bottomRight.glowX, 100);
  assert.equal(bottomRight.glowY, 100);
});

test('calculateMagneticOffset returns bounded button pull and zero on degenerate rects', () => {
  const rect = { left: 100, top: 100, width: 100, height: 40 };
  const rightEdge = calculateMagneticOffset(200, 120, rect, 6);
  assert.equal(rightEdge.x, 6);
  assert.equal(rightEdge.y, 0);

  const zeroRect = calculateMagneticOffset(50, 50, { left: 0, top: 0, width: 0, height: 0 }, 6);
  assert.deepEqual(zeroRect, { x: 0, y: 0 });
});

test('lerp interpolates smoothly toward target', () => {
  assert.equal(lerp(0, 100, 0.25), 25);
  assert.equal(lerp(50, 50, 0.5), 50);
});

test('shouldEnablePointerEffects disables effects on reduced motion or touch/coarse pointers', () => {
  assert.equal(
    shouldEnablePointerEffects({ prefersReducedMotion: false, hasFinePointer: true, canHover: true }),
    true
  );
  assert.equal(
    shouldEnablePointerEffects({ prefersReducedMotion: true, hasFinePointer: true, canHover: true }),
    false
  );
  assert.equal(
    shouldEnablePointerEffects({ prefersReducedMotion: false, hasFinePointer: false, canHover: false }),
    false
  );
});

test('getObserverPoolKey produces deterministic normalized keys for shared IntersectionObservers', () => {
  assert.equal(getObserverPoolKey(0.08, '0px 0px -36px 0px'), '0.08|0px 0px -36px 0px');
  assert.equal(
    getObserverPoolKey(0.06, '  0px 0px -24px 0px  '),
    getObserverPoolKey(0.06, '0px 0px -24px 0px')
  );
  assert.notEqual(
    getObserverPoolKey(0.08, '0px 0px -36px 0px'),
    getObserverPoolKey(0.06, '0px 0px -24px 0px')
  );
});

