import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BACK_TO_TOP_THRESHOLD,
  calculateScrollProgress,
  getBackToTopScrollBehavior,
  readScrollMetrics,
  resolveActiveSectionId,
  shouldShowBackToTop,
  subscribeViewportScroll,
} from './scrollHelpers.ts';

test('shouldShowBackToTop stays hidden near the top and reveals at or above 500px', () => {
  assert.equal(BACK_TO_TOP_THRESHOLD, 500);
  assert.equal(shouldShowBackToTop(0), false);
  assert.equal(shouldShowBackToTop(499), false);
  assert.equal(shouldShowBackToTop(500), true);
  assert.equal(shouldShowBackToTop(1400), true);
});

test('shouldShowBackToTop handles negative or non-finite values safely', () => {
  assert.equal(shouldShowBackToTop(-20), false);
  assert.equal(shouldShowBackToTop(Number.NaN), false);
  assert.equal(shouldShowBackToTop(Number.POSITIVE_INFINITY), false);
});

test('getBackToTopScrollBehavior respects prefers-reduced-motion', () => {
  assert.equal(getBackToTopScrollBehavior(false), 'smooth');
  assert.equal(getBackToTopScrollBehavior(true), 'instant');
});

test('calculateScrollProgress normalizes scroll position across 0% to 100%', () => {
  assert.equal(calculateScrollProgress(0, 3000, 900), 0);
  assert.equal(calculateScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(calculateScrollProgress(2100, 3000, 900), 1);
  assert.equal(calculateScrollProgress(2500, 3000, 900), 1);
  assert.equal(calculateScrollProgress(-40, 3000, 900), 0);
});

test('calculateScrollProgress safely handles non-scrollable pages and invalid inputs', () => {
  assert.equal(calculateScrollProgress(0, 900, 900), 0);
  assert.equal(calculateScrollProgress(100, 700, 900), 0);
  assert.equal(calculateScrollProgress(Number.NaN, 2000, 900), 0);
  assert.equal(calculateScrollProgress(100, Number.POSITIVE_INFINITY, 900), 0);
  assert.equal(calculateScrollProgress(100, 2000, Number.NaN), 0);
});

test('readScrollMetrics and subscribeViewportScroll return safe no-op fallbacks outside the browser', () => {
  assert.deepEqual(readScrollMetrics(), {
    scrollY: 0,
    scrollHeight: 0,
    clientHeight: 0,
  });

  let called = 0;
  const unsubscribe = subscribeViewportScroll(() => {
    called += 1;
  });
  assert.equal(typeof unsubscribe, 'function');
  unsubscribe();
  assert.equal(called, 0);
});

test('resolveActiveSectionId handles Hero top, sticky header reading line, tall sections, and Contact at page bottom', () => {
  const baseSections = [
    { id: 'home', top: 0, bottom: 720 },
    { id: 'about', top: 720, bottom: 1490 },
    { id: 'projects', top: 1490, bottom: 3800 },
    { id: 'certifications', top: 3800, bottom: 4400 },
    { id: 'contact', top: 4400, bottom: 5100 },
  ];

  // Near top always highlights Hero
  assert.equal(
    resolveActiveSectionId(baseSections, {
      scrollY: 12,
      scrollHeight: 5400,
      clientHeight: 900,
    }),
    'home'
  );

  // Scrolled into tall Projects section
  assert.equal(
    resolveActiveSectionId(
      [
        { id: 'home', top: -2100, bottom: -1380 },
        { id: 'about', top: -1380, bottom: -610 },
        { id: 'projects', top: -610, bottom: 1700 },
        { id: 'certifications', top: 1700, bottom: 2300 },
        { id: 'contact', top: 2300, bottom: 3000 },
      ],
      { scrollY: 2100, scrollHeight: 5400, clientHeight: 900 }
    ),
    'projects'
  );

  // Bottom of page activates final Contact section even on tall viewports where Contact top is below activationLine
  assert.equal(
    resolveActiveSectionId(
      [
        { id: 'home', top: -3960, bottom: -3240 },
        { id: 'about', top: -3240, bottom: -2470 },
        { id: 'projects', top: -2470, bottom: -160 },
        { id: 'certifications', top: -160, bottom: 440 },
        { id: 'contact', top: 440, bottom: 1140 },
      ],
      { scrollY: 3960, scrollHeight: 5400, clientHeight: 1440 }
    ),
    'contact'
  );

  // Empty section list falls back safely
  assert.equal(
    resolveActiveSectionId([], { scrollY: 0, scrollHeight: 0, clientHeight: 0 }),
    'home'
  );
});
