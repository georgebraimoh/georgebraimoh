const SectionHeading = ({
  eyebrow,
  title,
  titleId,
  subtitle,
  tone = 'light',
  align = 'left',
  className = '',
}) => {
  const isDark = tone === 'dark';
  const defaultSpacing = /\bmb-/.test(className) ? '' : 'mb-10 sm:mb-12';

  return (
    <div className={`${defaultSpacing} ${align === 'center' ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <p
          className={`editorial-kicker mb-4 flex items-center gap-3 ${
            align === 'center' ? 'justify-center' : ''
          } ${isDark ? 'text-cobalt-bright' : 'text-cobalt'}`}
        >
          <span
            className={`inline-block h-1.5 w-6 ${isDark ? 'bg-vermilion' : 'bg-vermilion'}`}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        id={titleId}
        className={`font-display text-section-title uppercase tracking-tight ${
          isDark ? 'text-paper' : 'text-primary'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base sm:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          } ${isDark ? 'text-ink-muted' : 'text-secondary'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
