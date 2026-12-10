import { getObserverPoolKey } from './interactionMath';

interface PooledObserverEntry {
  observer: IntersectionObserver;
  callbacks: Map<Element, () => void>;
}

const observerPool = new Map<string, PooledObserverEntry>();

/**
 * Observes an element once using a shared IntersectionObserver keyed by
 * `(threshold, rootMargin)` so reveal sections and items don't allocate
 * dozens of duplicate observer instances.
 */
export function observeElementOnce(
  element: Element,
  options: { threshold: number; rootMargin: string },
  onIntersect: () => void
): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    onIntersect();
    return () => {};
  }

  const key = getObserverPoolKey(options.threshold, options.rootMargin);
  let poolEntry = observerPool.get(key);

  if (!poolEntry) {
    const callbacks = new Map<Element, () => void>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const callback = callbacks.get(entry.target);
          if (!callback) continue;

          callbacks.delete(entry.target);
          observer.unobserve(entry.target);
          callback();

          if (callbacks.size === 0) {
            observer.disconnect();
            observerPool.delete(key);
          }
        }
      },
      {
        threshold: options.threshold,
        rootMargin: options.rootMargin,
      }
    );

    poolEntry = { observer, callbacks };
    observerPool.set(key, poolEntry);
  }

  const activeEntry = poolEntry;
  activeEntry.callbacks.set(element, onIntersect);
  activeEntry.observer.observe(element);

  return () => {
    if (!activeEntry.callbacks.has(element)) return;
    activeEntry.callbacks.delete(element);
    activeEntry.observer.unobserve(element);
    if (activeEntry.callbacks.size === 0) {
      activeEntry.observer.disconnect();
      observerPool.delete(key);
    }
  };
}
