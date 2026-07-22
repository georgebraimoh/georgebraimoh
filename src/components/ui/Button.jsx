import React from 'react';

/**
 * Modern Button Primitive
 * High-performance, accessible button component with linear gradients & smooth interaction micro-states.
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  type = 'button',
  onClick,
  ariaLabel,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer active:scale-[0.98]';

  const variants = {
    primary: 'bg-accent hover:bg-accent-hover text-white shadow-md hover:shadow-lg hover:shadow-accent/25 border border-accent/20',
    secondary: 'bg-surface hover:bg-gray-100 text-primary border border-gray-200 shadow-2xs',
    outline: 'bg-white text-primary border border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-2xs',
    ghost: 'text-secondary hover:text-primary hover:bg-gray-100/80',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-sm px-4.5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3 gap-2.5',
  };

  const combinedClasses = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        className={`${combinedClasses} group`}
        aria-label={ariaLabel}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${combinedClasses} group`}
      aria-label={ariaLabel}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;
