const variantStyles = {
  primary:
    'bg-primary text-white border border-primary hover:bg-primary/90',
  secondary:
    'bg-white text-primary border border-border hover:border-primary/30 hover:bg-surface',
  ghost: 'bg-transparent text-secondary border border-transparent hover:text-primary',
  accent:
    'bg-accent text-white border border-accent hover:bg-accent-hover hover:border-accent-hover',
};

const sizeStyles = {
  sm: 'px-3.5 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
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
  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-ring ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
