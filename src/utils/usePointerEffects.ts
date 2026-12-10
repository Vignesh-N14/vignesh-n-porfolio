import { useSyncExternalStore } from 'react';
import { shouldEnablePointerEffects } from './interactionMath';

interface MediaStore {
  motionQuery: MediaQueryList | null;
  pointerQuery: MediaQueryList | null;
  hoverQuery: MediaQueryList | null;
  pointerEffectsEnabled: boolean;
  reducedMotion: boolean;
  pointerSubscribers: Set<() => void>;
  motionSubscribers: Set<(matches: boolean) => void>;
  listenersAttached: boolean;
  onMediaChange: () => void;
}

let store: MediaStore | null = null;

function computeSnapshots(target: MediaStore): void {
  const prefersReducedMotion = target.motionQuery?.matches ?? false;
  const hasFinePointer = target.pointerQuery?.matches ?? false;
  const canHover = target.hoverQuery?.matches ?? false;

  target.reducedMotion = prefersReducedMotion;
  target.pointerEffectsEnabled = shouldEnablePointerEffects({
    prefersReducedMotion,
    hasFinePointer,
    canHover,
  });
}

function detachListenersIfIdle(target: MediaStore): void {
  if (
    target.listenersAttached &&
    target.pointerSubscribers.size === 0 &&
    target.motionSubscribers.size === 0
  ) {
    target.motionQuery?.removeEventListener('change', target.onMediaChange);
    target.pointerQuery?.removeEventListener('change', target.onMediaChange);
    target.hoverQuery?.removeEventListener('change', target.onMediaChange);
    target.listenersAttached = false;
  }
}

function attachListenersIfNeeded(target: MediaStore): void {
  if (
    !target.listenersAttached &&
    (target.pointerSubscribers.size > 0 || target.motionSubscribers.size > 0)
  ) {
    computeSnapshots(target);
    target.motionQuery?.addEventListener('change', target.onMediaChange);
    target.pointerQuery?.addEventListener('change', target.onMediaChange);
    target.hoverQuery?.addEventListener('change', target.onMediaChange);
    target.listenersAttached = true;
  }
}

function getStore(): MediaStore | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }

  if (store) {
    return store;
  }

  const nextStore: MediaStore = {
    motionQuery: window.matchMedia('(prefers-reduced-motion: reduce)'),
    pointerQuery: window.matchMedia('(pointer: fine)'),
    hoverQuery: window.matchMedia('(hover: hover)'),
    pointerEffectsEnabled: false,
    reducedMotion: false,
    pointerSubscribers: new Set(),
    motionSubscribers: new Set(),
    listenersAttached: false,
    onMediaChange: () => {
      const prevPointer = nextStore.pointerEffectsEnabled;
      const prevMotion = nextStore.reducedMotion;
      computeSnapshots(nextStore);

      if (prevPointer !== nextStore.pointerEffectsEnabled) {
        for (const listener of nextStore.pointerSubscribers) {
          listener();
        }
      }

      if (prevMotion !== nextStore.reducedMotion) {
        for (const listener of nextStore.motionSubscribers) {
          listener(nextStore.reducedMotion);
        }
      }
    },
  };

  computeSnapshots(nextStore);
  store = nextStore;
  return store;
}

function subscribePointerStore(listener: () => void): () => void {
  const activeStore = getStore();
  if (!activeStore) {
    return () => {};
  }

  activeStore.pointerSubscribers.add(listener);
  attachListenersIfNeeded(activeStore);

  return () => {
    activeStore.pointerSubscribers.delete(listener);
    detachListenersIfIdle(activeStore);
  };
}

function getPointerSnapshot(): boolean {
  return getStore()?.pointerEffectsEnabled ?? false;
}

function getServerSnapshot(): boolean {
  return false;
}

export function getPrefersReducedMotion(): boolean {
  const activeStore = getStore();
  if (!activeStore) return false;
  if (!activeStore.listenersAttached && activeStore.motionQuery) {
    activeStore.reducedMotion = activeStore.motionQuery.matches;
  }
  return activeStore.reducedMotion;
}

export function subscribePrefersReducedMotion(
  listener: (matches: boolean) => void
): () => void {
  const activeStore = getStore();
  if (!activeStore) {
    return () => {};
  }

  activeStore.motionSubscribers.add(listener);
  attachListenersIfNeeded(activeStore);

  return () => {
    activeStore.motionSubscribers.delete(listener);
    detachListenersIfIdle(activeStore);
  };
}

function subscribeMotionReact(listener: () => void): () => void {
  return subscribePrefersReducedMotion(() => {
    listener();
  });
}

/**
 * Reactively checks whether desktop fine-pointer effects should be enabled.
 * Shares a single module-level matchMedia subscription across all consumers.
 */
export function usePointerEffects(): boolean {
  return useSyncExternalStore(subscribePointerStore, getPointerSnapshot, getServerSnapshot);
}

/**
 * Reactively subscribes to `(prefers-reduced-motion: reduce)` using the shared store.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeMotionReact, getPrefersReducedMotion, getServerSnapshot);
}
