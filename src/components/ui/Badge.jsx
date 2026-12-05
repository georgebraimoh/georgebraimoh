const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-white text-secondary border-border',
    accent: 'bg-accent/8 text-accent border-accent/15',
    dark: 'bg-primary/5 text-primary border-primary/10',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
};

export default Badge;
