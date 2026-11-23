import { useEffect, useState } from 'react';
import { shouldEnablePointerEffects } from './interactionMath';

/**
 * Reactively checks whether desktop fine-pointer effects should be enabled.
 * Automatically disables on touch/coarse-pointer devices and prefers-reduced-motion.
 */
export function usePointerEffects(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const hoverQuery = window.matchMedia('(hover: hover)');

    const update = () => {
      setEnabled(
        shouldEnablePointerEffects({
          prefersReducedMotion: motionQuery.matches,
          hasFinePointer: pointerQuery.matches,
          canHover: hoverQuery.matches,
        })
      );
    };

    update();

    motionQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);
    hoverQuery.addEventListener('change', update);

    return () => {
      motionQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
      hoverQuery.removeEventListener('change', update);
    };
  }, []);

  return enabled;
}
