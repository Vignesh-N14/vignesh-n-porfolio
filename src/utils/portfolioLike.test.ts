import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveStoredLike, togglePortfolioLike } from './portfolioLike.ts';

test('resolveStoredLike returns false for null, undefined, or non-true values', () => {
  assert.equal(resolveStoredLike(null), false);
  assert.equal(resolveStoredLike(undefined), false);
  assert.equal(resolveStoredLike('false'), false);
  assert.equal(resolveStoredLike(''), false);
});

test('resolveStoredLike restores true when liked state is persisted', () => {
  assert.equal(resolveStoredLike('true'), true);
});

test('togglePortfolioLike flips cleanly between liked and unliked', () => {
  assert.equal(togglePortfolioLike(false), true);
  assert.equal(togglePortfolioLike(true), false);
});
