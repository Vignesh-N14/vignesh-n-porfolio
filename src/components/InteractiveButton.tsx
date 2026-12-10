import React, { useEffect, useMemo, useRef } from 'react';
import { calculateMagneticOffset } from '../utils/interactionMath';
import { usePointerEffects } from '../utils/usePointerEffects';

type Variant = 'primary' | 'secondary' | 'compact';

interface BaseProps {
  variant?: Variant;
  magneticStrength?: number;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type InteractiveButtonProps = AnchorProps | ButtonProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'btn-editorial-primary focus-visible:ring-[var(--text-primary)]',
  secondary: 'btn-editorial-secondary focus-visible:ring-[#F36B3B]',
  compact: 'btn-editorial-primary focus-visible:ring-[var(--text-primary)]',
};

const ACTIVE_TRANSITION =
  'transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease';
const IDLE_TRANSITION =
  'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease';
const IDLE_TRANSFORM = 'translate3d(0px, 0px, 0)';

/**
 * Editorial interactive button/link with subtle desktop magnetic cursor pull,
 * smooth burnt-orange / warm-stone hover transitions, and tactile press feedback.
 * Coalesces pointermove updates into requestAnimationFrame without React re-renders.
 */
export const InteractiveButton: React.FC<InteractiveButtonProps> = (props) => {
  const {
    variant = 'primary',
    magneticStrength = 5,
    className = '',
    children,
    ...rest
  } = props;

  const enabled = usePointerEffects();
  const elRef = useRef<HTMLElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const latestPointerRef = useRef<{ x: number; y: number } | null>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      isHoveredRef.current = false;
      latestPointerRef.current = null;
    };
  }, [enabled]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !elRef.current) return;
    latestPointerRef.current = { x: e.clientX, y: e.clientY };
    isHoveredRef.current = true;

    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      const el = elRef.current;
      const coords = latestPointerRef.current;
      if (!el || !coords || !isHoveredRef.current) return;

      const rect = el.getBoundingClientRect();
      const next = calculateMagneticOffset(coords.x, coords.y, rect, magneticStrength);
      el.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
      el.style.transition = ACTIVE_TRANSITION;
    });
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    isHoveredRef.current = false;
    latestPointerRef.current = null;

    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    if (elRef.current) {
      elRef.current.style.transform = IDLE_TRANSFORM;
      elRef.current.style.transition = IDLE_TRANSITION;
    }
  };

  const sharedClass = `inline-flex items-center justify-center font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] select-none ${VARIANT_CLASSES[variant]} ${className}`;

  const customStyle = 'style' in rest ? rest.style : undefined;
  const mergedStyle = useMemo<React.CSSProperties | undefined>(() => {
    if (!enabled) return customStyle;
    if (!customStyle) {
      return {
        transform: IDLE_TRANSFORM,
        transition: IDLE_TRANSITION,
      };
    }
    return {
      transform: IDLE_TRANSFORM,
      transition: IDLE_TRANSITION,
      ...customStyle,
    };
  }, [enabled, customStyle]);

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        {...anchorProps}
        href={props.href}
        onPointerMove={(e) => {
          handlePointerMove(e);
          anchorProps.onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          handlePointerLeave();
          anchorProps.onPointerLeave?.(e);
        }}
        style={mergedStyle}
        className={sharedClass}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={buttonProps.type ?? 'button'}
      {...buttonProps}
      onPointerMove={(e) => {
        handlePointerMove(e);
        buttonProps.onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        buttonProps.onPointerLeave?.(e);
      }}
      style={mergedStyle}
      className={sharedClass}
    >
      {children}
    </button>
  );
};
