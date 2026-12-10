import React, { useEffect, useRef } from 'react';
import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { observeElementOnce } from '../utils/observerPool';
import {
  getPrefersReducedMotion,
  subscribePrefersReducedMotion,
} from '../utils/usePointerEffects';

interface GsapRuntime {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}

let cachedGsapRuntimePromise: Promise<GsapRuntime> | null = null;
let scrollTriggerRegistered = false;

function loadGsapRuntime(): Promise<GsapRuntime> {
  if (!cachedGsapRuntimePromise) {
    cachedGsapRuntimePromise = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ])
      .then(([gsapModule, scrollTriggerModule]) => {
        const gsapInstance = gsapModule.gsap;
        const ScrollTriggerPlugin = scrollTriggerModule.ScrollTrigger;

        if (!scrollTriggerRegistered) {
          gsapInstance.registerPlugin(ScrollTriggerPlugin);
          scrollTriggerRegistered = true;
        }

        return {
          gsap: gsapInstance,
          ScrollTrigger: ScrollTriggerPlugin,
        };
      })
      .catch((error) => {
        cachedGsapRuntimePromise = null;
        throw error;
      });
  }

  return cachedGsapRuntimePromise;
}

function clearInlineAnimationStyles(elements: HTMLElement[]): void {
  for (const element of elements) {
    element.style.removeProperty('transform');
    element.style.removeProperty('opacity');
    element.style.removeProperty('filter');
    element.style.removeProperty('visibility');
    element.style.removeProperty('will-change');
  }
}

export interface AnimatedContentProps {
  children: React.ReactNode;
  container?: Element | string | null;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  threshold?: number;
  delay?: number;
  stagger?: number;
  once?: boolean;
  className?: string;
  style?: React.CSSProperties;
  disappearAfter?: number;
  disappearDuration?: number;
  disappearEase?: string;
  onComplete?: () => void;
  onDisappearanceComplete?: () => void;
}

/**
 * React Bits-style GSAP ScrollTrigger reveal wrapper.
 * Dynamically loads GSAP and ScrollTrigger as the wrapped section approaches
 * the viewport, while preserving immediate layout, reduced-motion support,
 * and graceful failure recovery.
 */
export const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  container = null,
  distance = 30,
  direction = 'vertical',
  reverse = false,
  duration = 0.7,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  threshold = 0.24,
  delay = 0,
  stagger = 0,
  once = true,
  className = '',
  style,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onComplete,
  onDisappearanceComplete,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets: HTMLElement[] =
      stagger > 0 && el.children.length > 0
        ? (Array.from(el.children) as HTMLElement[])
        : [el];

    let gsapInstance: typeof GsapType | null = null;
    let ctx: ReturnType<typeof GsapType.context> | null = null;
    let unobserveTarget: (() => void) | null = null;
    let disposed = false;
    let startedLoading = false;

    const clearToVisible = (loadedGsap?: typeof GsapType | null) => {
      const runtimeGsap = loadedGsap ?? gsapInstance;
      if (runtimeGsap) {
        runtimeGsap.set(targets, {
          clearProps: 'transform,opacity,filter,visibility,willChange',
        });
      } else {
        clearInlineAnimationStyles(targets);
      }
    };

    if (getPrefersReducedMotion()) {
      clearInlineAnimationStyles(targets);
      return;
    }

    let scrollerTarget: Element | Window | null = null;
    if (container) {
      scrollerTarget =
        typeof container === 'string'
          ? document.querySelector(container)
          : container;
    }

    const axis = direction === 'horizontal' ? 'x' : 'y';
    const offset = reverse ? -distance : distance;
    const startPct = Math.max(10, Math.min(98, Math.round((1 - threshold) * 100)));

    const initAnimation = async () => {
      if (startedLoading || disposed) return;
      startedLoading = true;

      unobserveTarget?.();
      unobserveTarget = null;

      const loadStartedAt =
        typeof performance !== 'undefined' ? performance.now() : 0;

      try {
        const runtime = await loadGsapRuntime();
        if (disposed) {
          return;
        }
        if (getPrefersReducedMotion()) {
          clearToVisible(runtime.gsap);
          return;
        }

        gsapInstance = runtime.gsap;

        const loadDurationMs =
          typeof performance !== 'undefined' ? performance.now() - loadStartedAt : 0;
        const rect = el.getBoundingClientRect();
        const viewportHeight =
          window.innerHeight || document.documentElement.clientHeight || 0;

        // Keep content visible without flashing if already scrolled past or if a slow
        // chunk load completed after the visitor had already reached the section.
        if (rect.bottom <= 0 || (loadDurationMs > 200 && rect.top < viewportHeight)) {
          clearToVisible(runtime.gsap);
          return;
        }

        ctx = runtime.gsap.context(() => {
          const fromVars: gsap.TweenVars = {
            [axis]: offset,
            scale,
            opacity: animateOpacity ? initialOpacity : 1,
          };

          const toVars: gsap.TweenVars = {
            [axis]: 0,
            scale: 1,
            opacity: 1,
            duration,
            ease,
            delay,
            stagger: stagger > 0 ? stagger : 0,
            force3D: true,
            overwrite: 'auto',
            onComplete: () => {
              if (disappearAfter > 0) {
                runtime.gsap.to(targets, {
                  [axis]: reverse ? distance : -distance,
                  scale: 0.98,
                  opacity: animateOpacity ? initialOpacity : 1,
                  delay: disappearAfter,
                  duration: disappearDuration,
                  ease: disappearEase,
                  onComplete: () => onDisappearanceComplete?.(),
                });
              } else {
                clearToVisible(runtime.gsap);
                onComplete?.();
              }
            },
            scrollTrigger: {
              trigger: el,
              scroller: scrollerTarget ?? undefined,
              start: `top ${startPct}%`,
              once,
              toggleActions: once ? 'play none none none' : 'play none none reset',
            },
          };

          if (blur > 0) {
            fromVars.filter = `blur(${blur}px)`;
            toVars.filter = 'blur(0px)';
          }

          runtime.gsap.fromTo(targets, fromVars, toVars);
        }, el);
      } catch {
        clearToVisible();
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      void initAnimation();
    } else if (!(scrollerTarget instanceof Element)) {
      unobserveTarget = observeElementOnce(el, { threshold: 0, rootMargin: '0px' }, () => {
        void initAnimation();
      });
    } else {
      const customObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              void initAnimation();
              break;
            }
          }
        },
        {
          root: scrollerTarget,
          rootMargin: '0px',
          threshold: 0,
        }
      );

      customObserver.observe(el);
      unobserveTarget = () => customObserver.disconnect();
    }

    const unsubscribeMotion = subscribePrefersReducedMotion((matches) => {
      if (matches) {
        disposed = true;
        unobserveTarget?.();
        unobserveTarget = null;
        ctx?.revert();
        ctx = null;
        clearToVisible();
      }
    });

    return () => {
      disposed = true;
      unsubscribeMotion();
      unobserveTarget?.();
      unobserveTarget = null;
      ctx?.revert();
      clearToVisible();
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    threshold,
    delay,
    stagger,
    once,
    disappearAfter,
    disappearDuration,
    disappearEase,
    onComplete,
    onDisappearanceComplete,
  ]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default AnimatedContent;
