import LiquidGlass from 'simple-liquid-glass';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';

export default function LiquidGlassCard({
  children,
  tone = 'dark',
  className = '',
  contentClassName = '',
  fallbackClassName,
  ...props
}) {
  const { prefersReducedMotion, supportsWebGL } = useVisualCapabilities();

  const isDark = tone === 'dark';
  const defaultFallback = isDark
    ? 'border border-white/15 bg-ink-surface/75 backdrop-blur-md text-paper'
    : 'border border-paper-border bg-white/80 backdrop-blur-md text-primary';

  if (prefersReducedMotion || !supportsWebGL) {
    return (
      <div className={`rounded-card-lg ${defaultFallback} ${fallbackClassName || ''} ${className}`}>
        <div className={contentClassName}>{children}</div>
      </div>
    );
  }

  return (
    <div className={className}>
      <LiquidGlass
        material={isDark ? 'smoked' : 'frosted'}
        glassColor={isDark ? 'rgba(13, 14, 18, 0.58)' : 'rgba(244, 241, 234, 0.68)'}
        borderColor={isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(13, 14, 18, 0.16)'}
        blur={6}
        radius={14}
        effectMode="blur"
        className="block w-full overflow-hidden rounded-card-lg"
        {...props}
      >
        <div className={contentClassName}>{children}</div>
      </LiquidGlass>
    </div>
  );
}
