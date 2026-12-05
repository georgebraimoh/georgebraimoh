import { useId } from 'react';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';

/**
 * Custom animated liquid-refraction GB monogram for George Braimoh.
 * Supports compact navbar sizing and oversized hero/editorial emblem sizing
 * while respecting reduced-motion preferences.
 */
export default function LiquidLogo({
  className = '',
  label = 'GB',
  size = 38,
  variant = 'dark',
}) {
  const rawId = useId();
  const filterId = `liquid-logo-${rawId.replace(/:/g, '')}`;
  const { prefersReducedMotion } = useVisualCapabilities();

  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        <defs>
          <linearGradient id={`${filterId}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#0D0E12' : '#2563EB'} />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#FF4A2A" />
          </linearGradient>

          <linearGradient id={`${filterId}-sheen`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.32)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>

          {!prefersReducedMotion && (
            <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.028 0.042"
                numOctaves="2"
                seed="11"
                result="noise"
              >
                <animate
                  attributeName="baseFrequency"
                  dur="7s"
                  values="0.025 0.038;0.042 0.024;0.025 0.038"
                  repeatCount="indefinite"
                />
              </feTurbulence>
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="4.2"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          )}
        </defs>

        <g filter={prefersReducedMotion ? undefined : `url(#${filterId})`}>
          <path
            d="M14 6 H50 C55.5 6 58 8.5 58 14 V50 C58 55.5 55.5 58 50 58 H14 C8.5 58 6 55.5 6 50 V14 C6 8.5 8.5 6 14 6 Z"
            fill={`url(#${filterId}-grad)`}
          />
          <path
            d="M14 6 H50 C55.5 6 58 8.5 58 14 V28 C42 22 22 36 6 26 V14 C6 8.5 8.5 6 14 6 Z"
            fill={`url(#${filterId}-sheen)`}
          />
        </g>

        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#F4F1EA"
          fontSize="22"
          fontWeight="800"
          fontFamily="Syne, Inter, system-ui, sans-serif"
          letterSpacing="-0.05em"
        >
          {label}
        </text>
      </svg>
    </span>
  );
}
