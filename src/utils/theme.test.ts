import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextTheme, resolveInitialTheme, THEME_STORAGE_KEY } from './theme';

test('resolveInitialTheme defaults to light when no preference or invalid value is saved', () => {
  assert.equal(resolveInitialTheme(null), 'light');
  assert.equal(resolveInitialTheme(undefined), 'light');
  assert.equal(resolveInitialTheme(''), 'light');
  assert.equal(resolveInitialTheme('system'), 'light');
  assert.equal(resolveInitialTheme('light'), 'light');
});

test('resolveInitialTheme restores dark when dark preference is saved', () => {
  assert.equal(resolveInitialTheme('dark'), 'dark');
});

test('getNextTheme toggles cleanly between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(THEME_STORAGE_KEY, 'vignesh-portfolio-theme');
});
