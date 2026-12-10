import React, { useEffect, useRef, useState } from 'react';
import {
  readStoredPortfolioLike,
  togglePortfolioLike,
  writeStoredPortfolioLike,
} from '../utils/portfolioLike';

export interface PulseHeartProps {
  label?: string;
  outline?: boolean;
  size?: number;
  duration?: number;
  likedColor?: string;
  idleColor?: string;
  defaultLiked?: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (liked: boolean) => void;
}

/**
 * Animated PulseHeart micro-interaction button inspired by React Bits PulseHeart.
 * Contracts the heart at the midpoint, flips from outline to filled, beats the
 * pill container, and persists liked state in localStorage without displaying a count.
 */
export const PulseHeart: React.FC<PulseHeartProps> = ({
  label = 'Like my portfolio',
  outline = true,
  size = 18,
  duration = 560,
  likedColor = '#F36B3B',
  idleColor = 'var(--text-secondary)',
  defaultLiked,
  disabled = false,
  className = '',
  onChange,
}) => {
  const [liked, setLiked] = useState<boolean>(() =>
    typeof defaultLiked === 'boolean' ? defaultLiked : readStoredPortfolioLike()
  );
  const [pulseKey, setPulseKey] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const handleToggle = () => {
    if (disabled) return;
    const nextLiked = togglePortfolioLike(liked);
    setLiked(nextLiked);
    writeStoredPortfolioLike(nextLiked);
    onChange?.(nextLiked);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (nextLiked) {
      setPulseKey((prev) => prev + 1);
      setIsPulsing(true);
      timerRef.current = window.setTimeout(() => {
        setIsPulsing(false);
        timerRef.current = null;
      }, duration);
    } else {
      setIsPulsing(false);
    }
  };

  const iconStyle = {
    width: `${size}px`,
    height: `${size}px`,
    '--pulse-duration': `${duration}ms`,
  } as React.CSSProperties;

  const pillStyle = {
    '--pulse-duration': `${duration}ms`,
  } as React.CSSProperties;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={liked}
      data-testid="pulse-heart-button"
      data-liked={liked ? 'true' : 'false'}
      onClick={handleToggle}
      style={pillStyle}
      className={`group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface-strong)] motion-reduce:transition-none motion-reduce:active:scale-100 ${
        liked
          ? 'border-[#F36B3B]/60 bg-[#F36B3B]/12 text-[var(--text-primary)] shadow-[0_8px_20px_-14px_rgba(243,107,59,0.55)]'
          : 'border-[var(--border-strong)] bg-[var(--bg-surface-panel)] text-[var(--text-primary)] hover:border-[#F36B3B]/60 hover:bg-[var(--bg-canvas)]'
      } ${isPulsing ? 'animate-pulse-heart-pill' : ''} ${className}`}
    >
      <span
        key={pulseKey}
        aria-hidden="true"
        style={iconStyle}
        className="relative inline-flex shrink-0 items-center justify-center"
      >
        {isPulsing && (
          <span
            className="animate-pulse-heart-ring pointer-events-none absolute inset-0 rounded-full border border-[#F36B3B]/70"
          />
        )}
        <svg
          viewBox="0 0 24 24"
          className={`h-full w-full transition-colors duration-200 motion-reduce:transition-none ${
            isPulsing ? 'animate-pulse-heart-glyph' : ''
          }`}
          fill={liked ? likedColor : outline ? 'none' : idleColor}
          stroke={liked ? likedColor : idleColor}
          strokeWidth={liked ? 1.8 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </span>

      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
};

export default PulseHeart;
