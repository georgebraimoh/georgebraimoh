import React from 'react';

/**
 * Modern Badge Primitive
 * Sleek, high-contrast pill tags inspired by Vercel & Linear design systems.
 */
export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  icon: Icon,
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 font-medium rounded-full transition-all';

  const variants = {
    default: 'bg-gray-100/80 text-gray-800 border border-gray-200/80 hover:bg-gray-100',
    accent: 'bg-blue-50 text-accent border border-blue-200/80 font-semibold',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-semibold',
    outline: 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 shadow-2xs',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
    lg: 'text-sm px-3.5 py-1.5',
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}>
      {Icon && <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
