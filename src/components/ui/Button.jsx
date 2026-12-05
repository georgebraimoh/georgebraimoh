import { useRef, useState } from 'react';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';

const variantStyles = {
  primary:
    'bg-ink text-paper border border-ink hover:bg-cobalt hover:border-cobalt shadow-[3px_3px_0_0_rgba(37,99,235,0.45)] active:shadow-none',
  secondary:
    'bg-paper-light text-primary border border-primary/25 hover:border-primary hover:bg-white shadow-[3px_3px_0_0_rgba(13,14,18,0.18)] active:shadow-none',
  accent:
    'bg-cobalt text-white border border-cobalt hover:bg-cobalt-deep hover:border-cobalt-deep shadow-[4px_4px_0_0_rgba(244,241,234,0.22)] hover:shadow-[6px_6px_0_0_rgba(255,74,42,0.75)] active:shadow-none',
  vermilion:
    'bg-vermilion text-white border border-vermilion hover:bg-vermilion-soft hover:border-vermilion-soft shadow-[4px_4px_0_0_rgba(13,14,18,0.3)] active:shadow-none',
  'outline-dark':
    'bg-transparent text-paper border border-white/30 hover:border-paper hover:bg-white/10 shadow-[3px_3px_0_0_rgba(255,255,255,0.12)] active:shadow-none',
  ghost: 'bg-transparent text-secondary border border-transparent hover:text-primary',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-xs rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-md',
  lg: 'px-6 py-3.5 text-sm rounded-md',
};

const Button = ({
  children,
  variant = 'accent',
  size = 'md',
  href,
  download,
  target,
  rel,
  className = '',
  ariaLabel,
  onClick,
  type = 'button',
}) => {
  const [ripples, setRipples] = useState([]);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const elRef = useRef(null);
  const { prefersReducedMotion, isMobile } = useVisualCapabilities();

  const spawnRipple = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
    const diameter = Math.max(rect.width, rect.height);
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev.slice(-3), { id, x, y, size: diameter }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 550);
  };

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || isMobile || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const rippleColor =
    variant === 'secondary' || variant === 'ghost'
      ? 'bg-cobalt/25'
      : 'bg-white/40';

  const classes = `btn-press group inline-flex items-center justify-center gap-2 font-mono font-medium uppercase tracking-wider focus-ring ${
    variantStyles[variant] || variantStyles.accent
  } ${sizeStyles[size] || sizeStyles.md} ${className}`;

  const style =
    !prefersReducedMotion && !isMobile
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : undefined;

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`btn-ripple ${rippleColor}`}
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        className={classes}
        style={style}
        download={download}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-label={ariaLabel}
        onPointerDown={spawnRipple}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      className={classes}
      style={style}
      aria-label={ariaLabel}
      onPointerDown={spawnRipple}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default Button;
