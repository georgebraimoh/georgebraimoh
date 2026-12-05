const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-paper-light text-primary border-paper-border',
    accent: 'bg-cobalt/10 text-cobalt border-cobalt/25',
    vermilion: 'bg-vermilion/10 text-vermilion border-vermilion/25',
    dark: 'bg-white/5 text-paper border-white/15',
    'cobalt-dark': 'bg-cobalt/20 text-blue-300 border-cobalt/40',
  };

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
        variants[variant] || variants.default
      } ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
