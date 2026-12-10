import { useEffect, useRef } from 'react';
import {
  SHORTCUT_SEQUENCE_TIMEOUT_MS,
  isBlockingOverlayOpenInDom,
  isEditableTarget,
  resolveShortcutKeypress,
  shouldClearPendingPrefixOnIgnoredEvent,
  shouldIgnoreShortcutEvent,
  type ShortcutNavTarget,
  type ShortcutPrefix,
} from './keyboardShortcuts';

interface UseKeyboardShortcutsOptions {
  shortcutsEnabled: boolean;
  isHelpOpen: boolean;
  onNavigateSection: (targetId: ShortcutNavTarget) => void;
  onScrollTop: () => void;
  onToggleTheme: () => void;
  onOpenHelp: () => void;
}

export function useKeyboardShortcuts({
  shortcutsEnabled,
  isHelpOpen,
  onNavigateSection,
  onScrollTop,
  onToggleTheme,
  onOpenHelp,
}: UseKeyboardShortcutsOptions): void {
  const pendingPrefixRef = useRef<ShortcutPrefix>(null);
  const timerRef = useRef<number | null>(null);

  const optionsRef = useRef({
    shortcutsEnabled,
    isHelpOpen,
    onNavigateSection,
    onScrollTop,
    onToggleTheme,
    onOpenHelp,
  });

  optionsRef.current = {
    shortcutsEnabled,
    isHelpOpen,
    onNavigateSection,
    onScrollTop,
    onToggleTheme,
    onOpenHelp,
  };

  const clearPendingSequence = () => {
    pendingPrefixRef.current = null;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!shortcutsEnabled || isHelpOpen) {
      clearPendingSequence();
    }
  }, [shortcutsEnabled, isHelpOpen]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearPendingSequence();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const current = optionsRef.current;

      if (e.key === 'Escape') {
        clearPendingSequence();
        return;
      }

      if (shouldIgnoreShortcutEvent(e)) {
        if (shouldClearPendingPrefixOnIgnoredEvent(e)) {
          clearPendingSequence();
        }
        return;
      }

      const isOverlayOpen = isBlockingOverlayOpenInDom(document, current.isHelpOpen);
      const isEditable = isEditableTarget(e.target);

      const resolution = resolveShortcutKeypress({
        shortcutsEnabled: current.shortcutsEnabled,
        pendingPrefix: pendingPrefixRef.current,
        key: e.key,
        isOverlayOpen,
        isEditable,
      });

      clearPendingSequence();

      if (resolution.nextPrefix === 'g' && resolution.startTimer) {
        pendingPrefixRef.current = 'g';
        timerRef.current = window.setTimeout(() => {
          pendingPrefixRef.current = null;
          timerRef.current = null;
        }, SHORTCUT_SEQUENCE_TIMEOUT_MS);
        return;
      }

      if (!resolution.action) {
        return;
      }

      e.preventDefault();

      switch (resolution.action.type) {
        case 'navigate':
          current.onNavigateSection(resolution.action.targetId);
          break;
        case 'scroll-top':
          current.onScrollTop();
          break;
        case 'toggle-theme':
          current.onToggleTheme();
          break;
        case 'open-help':
          current.onOpenHelp();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', clearPendingSequence);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('focusin', clearPendingSequence);
    document.addEventListener('pointerdown', clearPendingSequence);

    return () => {
      clearPendingSequence();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', clearPendingSequence);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('focusin', clearPendingSequence);
      document.removeEventListener('pointerdown', clearPendingSequence);
    };
  }, []);
}
