import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  email: FaEnvelope,
};

const SocialLinks = ({ links, size = 'md', className = '' }) => {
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

  return (
    <ul className={`flex items-center gap-2 ${className}`} role="list">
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
              className={`inline-flex items-center justify-center rounded-xl border border-border bg-white text-secondary transition-colors hover:border-primary/20 hover:text-primary focus-ring ${buttonClasses[size]}`}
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
