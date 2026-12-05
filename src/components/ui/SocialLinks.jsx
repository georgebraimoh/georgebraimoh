import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  email: FaEnvelope,
};

const SocialLinks = ({ links, size = 'md', tone = 'light', className = '' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-[18px] w-[18px]',
    lg: 'h-5 w-5',
  };

  const buttonClasses = {
    sm: 'h-9 w-9',
    md: 'h-10 w-10',
    lg: 'h-11 w-11',
  };

  const toneClasses =
    tone === 'dark'
      ? 'border-white/15 bg-white/5 text-paper/80 hover:border-cobalt-bright hover:bg-cobalt/20 hover:text-white active:bg-cobalt/40'
      : 'border-paper-border bg-paper-light text-primary/80 hover:border-cobalt hover:bg-cobalt hover:text-white active:bg-cobalt-deep';

  return (
    <ul className={`flex items-center gap-2.5 ${className}`} role="list">
      {links.map(({ platform, url, label }) => {
        const Icon = iconMap[platform];
        if (!Icon) return null;

        return (
          <li key={platform}>
            <a
              href={url}
              target={platform === 'email' ? undefined : '_blank'}
              rel={platform === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className={`btn-press inline-flex items-center justify-center rounded-md border hover:-translate-y-0.5 focus-ring ${toneClasses} ${buttonClasses[size]}`}
            >
              <Icon className={sizeClasses[size]} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default SocialLinks;
