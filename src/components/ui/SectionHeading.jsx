import React from 'react';

/**
 * SectionHeading Primitive
 * Standardized typography for section titles (h2) and optional subtext.
 */
export const SectionHeading = ({
  eyebrow,
  title,
  description,
  centered = false,
  className = '',
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className="text-xs sm:text-sm font-semibold tracking-wider text-accent uppercase mb-2 block">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-secondary max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
