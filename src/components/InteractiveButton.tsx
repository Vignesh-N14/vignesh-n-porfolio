import React, { useRef, useState } from 'react';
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

/**
 * Editorial interactive button/link with subtle desktop magnetic cursor pull,
 * smooth burnt-orange / warm-stone hover transitions, and tactile press feedback.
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
  const [offset, setOffset] = useState({ x: 0, y: 0, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const next = calculateMagneticOffset(e.clientX, e.clientY, rect, magneticStrength);
    setOffset({ ...next, hovered: true });
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    setOffset({ x: 0, y: 0, hovered: false });
  };

  const sharedClass = `inline-flex items-center justify-center font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] select-none ${VARIANT_CLASSES[variant]} ${className}`;

  const style: React.CSSProperties | undefined = enabled
    ? {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.hovered
          ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease',
      }
    : undefined;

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
        style={{ ...style, ...anchorProps.style }}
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
      style={{ ...style, ...buttonProps.style }}
      className={sharedClass}
    >
      {children}
    </button>
  );
};
