import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SHORTCUT_ITEMS,
  SHORTCUT_SEQUENCE_TIMEOUT_MS,
  isEditableElementDescriptor,
  resolveShortcutKeypress,
  resolveShortcutsEnabled,
  shouldClearPendingPrefixOnIgnoredEvent,
  shouldIgnoreShortcutEvent,
} from './keyboardShortcuts.ts';

test('character shortcuts are disabled by default and resolve stored preference safely', () => {
  assert.equal(resolveShortcutsEnabled(null), false);
  assert.equal(resolveShortcutsEnabled(undefined), false);
  assert.equal(resolveShortcutsEnabled(''), false);
  assert.equal(resolveShortcutsEnabled('false'), false);
  assert.equal(resolveShortcutsEnabled('1'), false);
  assert.equal(resolveShortcutsEnabled('true'), true);
});

test('shouldIgnoreShortcutEvent blocks modifiers, repeats, composition, and non-? shift', () => {
  const base = {
    key: 't',
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    shiftKey: false,
    repeat: false,
    isComposing: false,
    defaultPrevented: false,
  };

  assert.equal(shouldIgnoreShortcutEvent(base), false);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, ctrlKey: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, altKey: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, metaKey: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, repeat: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, isComposing: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, keyCode: 229 }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, defaultPrevented: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, shiftKey: true }), true);
  assert.equal(shouldIgnoreShortcutEvent({ ...base, key: '?', shiftKey: true }), false);
});

test('isEditableElementDescriptor detects native form inputs, contenteditable, and text ARIA roles', () => {
  assert.equal(isEditableElementDescriptor({ tagName: 'INPUT' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'textarea' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'SELECT' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'AUDIO' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'VIDEO' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', isContentEditable: true }), true);
  assert.equal(
    isEditableElementDescriptor({ tagName: 'DIV', contentEditableAttr: 'true' }),
    true
  );
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', role: 'textbox' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', role: 'combobox' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', role: 'listbox' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', role: 'slider' }), true);
  assert.equal(isEditableElementDescriptor({ tagName: 'DIV', role: 'menuitem' }), true);

  assert.equal(isEditableElementDescriptor({ tagName: 'BUTTON' }), false);
  assert.equal(isEditableElementDescriptor({ tagName: 'A' }), false);
  assert.equal(isEditableElementDescriptor({ tagName: 'BODY' }), false);
});

test('resolveShortcutKeypress blocks all actions when disabled, in editable fields, or during overlays', () => {
  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: false,
      pendingPrefix: null,
      key: 't',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: null, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: false,
      pendingPrefix: null,
      key: '?',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: null, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'p',
      isOverlayOpen: true,
      isEditable: false,
    }),
    { nextPrefix: null, action: null, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'h',
      isOverlayOpen: false,
      isEditable: true,
    }),
    { nextPrefix: null, action: null, startTimer: false }
  );
});

test('resolveShortcutKeypress handles single keys and G-based sequential navigation accurately', () => {
  assert.equal(SHORTCUT_SEQUENCE_TIMEOUT_MS, 1000);

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: null,
      key: 't',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'toggle-theme' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: null,
      key: '?',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'open-help' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: null,
      key: 'g',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: 'g', action: null, startTimer: true }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'h',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'navigate', targetId: 'home' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'p',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'navigate', targetId: 'projects' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'c',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'navigate', targetId: 'contact' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 't',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'scroll-top' }, startTimer: false }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'x',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: null, startTimer: false }
  );
});

test('SHORTCUT_ITEMS exposes all required documented shortcuts', () => {
  assert.deepEqual(
    SHORTCUT_ITEMS.map((item) => item.keys.join(' ')),
    ['G H', 'G P', 'G C', 'G T', 'T', '?', 'Esc']
  );
});

test('shouldClearPendingPrefixOnIgnoredEvent cancels G sequence on OS/browser combos without breaking bare Shift or repeats', () => {
  const base = {
    key: 'c',
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    shiftKey: false,
    repeat: false,
  };

  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, ctrlKey: true }), true);
  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, metaKey: true, key: 'p' }), true);
  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, altKey: true, key: 'h' }), true);
  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, shiftKey: true, key: 'H' }), true);

  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, shiftKey: true, key: 'Shift' }), false);
  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, key: 'CapsLock' }), false);
  assert.equal(shouldClearPendingPrefixOnIgnoredEvent({ ...base, repeat: true, key: 'g' }), false);
});

test('resolveShortcutKeypress handles CapsLock case-insensitivity and re-arms double G sequence', () => {
  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: null,
      key: 'G',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: 'g', action: null, startTimer: true }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'g',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: 'g', action: null, startTimer: true }
  );

  assert.deepEqual(
    resolveShortcutKeypress({
      shortcutsEnabled: true,
      pendingPrefix: 'g',
      key: 'P',
      isOverlayOpen: false,
      isEditable: false,
    }),
    { nextPrefix: null, action: { type: 'navigate', targetId: 'projects' }, startTimer: false }
  );
});
