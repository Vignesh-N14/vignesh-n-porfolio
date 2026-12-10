export const SHORTCUTS_ENABLED_STORAGE_KEY = 'vignesh-portfolio-shortcuts-enabled';
export const SHORTCUT_SEQUENCE_TIMEOUT_MS = 1000;

export type ShortcutPrefix = 'g' | null;
export type ShortcutNavTarget = 'home' | 'projects' | 'contact';

export type ShortcutAction =
  | { type: 'navigate'; targetId: ShortcutNavTarget }
  | { type: 'scroll-top' }
  | { type: 'toggle-theme' }
  | { type: 'open-help' };

export interface ShortcutDefinition {
  id: string;
  keys: readonly string[];
  description: string;
  alwaysAvailable?: boolean;
}

export const SHORTCUT_ITEMS: readonly ShortcutDefinition[] = [
  { id: 'nav-home', keys: ['G', 'H'], description: 'Navigate to Home' },
  { id: 'nav-projects', keys: ['G', 'P'], description: 'Navigate to Projects' },
  { id: 'nav-contact', keys: ['G', 'C'], description: 'Navigate to Contact' },
  { id: 'scroll-top', keys: ['G', 'T'], description: 'Scroll to the top' },
  { id: 'toggle-theme', keys: ['T'], description: 'Toggle light or dark theme' },
  { id: 'open-help', keys: ['?'], description: 'Open keyboard shortcuts help' },
  {
    id: 'close-dialog',
    keys: ['Esc'],
    description: 'Close active dialog or menu',
    alwaysAvailable: true,
  },
] as const;

export interface ShortcutKeyEventLike {
  key: string;
  ctrlKey: boolean;
  altKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  repeat: boolean;
  isComposing?: boolean;
  defaultPrevented?: boolean;
  keyCode?: number;
}

export interface EditableDescriptor {
  tagName?: string;
  isContentEditable?: boolean;
  contentEditableAttr?: string | null;
  role?: string | null;
}

const EDITABLE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'AUDIO', 'VIDEO']);
const EDITABLE_ROLES = new Set([
  'textbox',
  'searchbox',
  'combobox',
  'spinbutton',
  'listbox',
  'slider',
  'menu',
  'menubar',
  'menuitem',
  'menuitemcheckbox',
  'menuitemradio',
  'option',
  'tree',
  'grid',
  'treegrid',
]);

export function resolveShortcutsEnabled(savedValue: string | null | undefined): boolean {
  return savedValue === 'true';
}

export function readStoredShortcutsEnabled(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return resolveShortcutsEnabled(
      window.localStorage.getItem(SHORTCUTS_ENABLED_STORAGE_KEY)
    );
  } catch {
    return false;
  }
}

export function writeStoredShortcutsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(
      SHORTCUTS_ENABLED_STORAGE_KEY,
      enabled ? 'true' : 'false'
    );
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export function isEditableElementDescriptor(descriptor: EditableDescriptor | null): boolean {
  if (!descriptor) {
    return false;
  }
  const tag = descriptor.tagName?.toUpperCase() ?? '';
  if (EDITABLE_TAGS.has(tag)) {
    return true;
  }
  if (descriptor.isContentEditable) {
    return true;
  }
  if (
    descriptor.contentEditableAttr === '' ||
    descriptor.contentEditableAttr === 'true' ||
    descriptor.contentEditableAttr === 'plaintext-only'
  ) {
    return true;
  }
  const role = descriptor.role?.toLowerCase() ?? '';
  return EDITABLE_ROLES.has(role);
}

export function isEditableTarget(target: EventTarget | null): boolean {
  if (typeof Element === 'undefined' || !(target instanceof Element)) {
    return false;
  }
  const editableAncestor = target.closest(
    'input, textarea, select, audio, video, [contenteditable], [role="textbox"], [role="searchbox"], [role="combobox"], [role="spinbutton"], [role="listbox"], [role="slider"], [role="menu"], [role="menubar"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="tree"], [role="grid"], [role="treegrid"]'
  );
  const candidate = editableAncestor ?? target;
  const htmlEl = candidate as HTMLElement;
  return isEditableElementDescriptor({
    tagName: candidate.tagName,
    isContentEditable: Boolean(htmlEl.isContentEditable),
    contentEditableAttr: candidate.getAttribute('contenteditable'),
    role: candidate.getAttribute('role'),
  });
}

export function shouldIgnoreShortcutEvent(event: ShortcutKeyEventLike): boolean {
  if (event.defaultPrevented || event.repeat || event.isComposing || event.keyCode === 229) {
    return true;
  }
  if (event.ctrlKey || event.altKey || event.metaKey) {
    return true;
  }
  if (event.key === '?') {
    return false;
  }
  return event.shiftKey;
}

export function shouldClearPendingPrefixOnIgnoredEvent(
  event: ShortcutKeyEventLike
): boolean {
  if (event.repeat) {
    return false;
  }
  if (event.key === 'Shift' || event.key === 'CapsLock') {
    return false;
  }
  return true;
}

export interface ShortcutResolutionInput {
  shortcutsEnabled: boolean;
  pendingPrefix: ShortcutPrefix;
  key: string;
  isOverlayOpen: boolean;
  isEditable: boolean;
}

export interface ShortcutResolutionResult {
  nextPrefix: ShortcutPrefix;
  action: ShortcutAction | null;
  startTimer: boolean;
}

export function resolveShortcutKeypress(
  input: ShortcutResolutionInput
): ShortcutResolutionResult {
  const { shortcutsEnabled, pendingPrefix, key, isOverlayOpen, isEditable } = input;

  if (!shortcutsEnabled || isOverlayOpen || isEditable) {
    return { nextPrefix: null, action: null, startTimer: false };
  }

  if (key === '?') {
    return {
      nextPrefix: null,
      action: { type: 'open-help' },
      startTimer: false,
    };
  }

  const normalized = key.toLowerCase();

  if (pendingPrefix === 'g') {
    if (normalized === 'h') {
      return {
        nextPrefix: null,
        action: { type: 'navigate', targetId: 'home' },
        startTimer: false,
      };
    }
    if (normalized === 'p') {
      return {
        nextPrefix: null,
        action: { type: 'navigate', targetId: 'projects' },
        startTimer: false,
      };
    }
    if (normalized === 'c') {
      return {
        nextPrefix: null,
        action: { type: 'navigate', targetId: 'contact' },
        startTimer: false,
      };
    }
    if (normalized === 't') {
      return {
        nextPrefix: null,
        action: { type: 'scroll-top' },
        startTimer: false,
      };
    }
    if (normalized === 'g') {
      return { nextPrefix: 'g', action: null, startTimer: true };
    }
    return { nextPrefix: null, action: null, startTimer: false };
  }

  if (normalized === 'g') {
    return { nextPrefix: 'g', action: null, startTimer: true };
  }

  if (normalized === 't') {
    return {
      nextPrefix: null,
      action: { type: 'toggle-theme' },
      startTimer: false,
    };
  }

  return { nextPrefix: null, action: null, startTimer: false };
}

export function isBlockingOverlayOpenInDom(
  doc: Document | undefined,
  isHelpOpen: boolean
): boolean {
  if (isHelpOpen) {
    return true;
  }
  if (!doc) {
    return false;
  }
  const rootEl = doc.getElementById('root');
  if (rootEl?.hasAttribute('inert')) {
    return true;
  }
  if (doc.querySelector('[role="dialog"][aria-modal="true"]') !== null) {
    return true;
  }
  if (doc.getElementById('mobile-navigation-menu') !== null) {
    return true;
  }
  return false;
}
