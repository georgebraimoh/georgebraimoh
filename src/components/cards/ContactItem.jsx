import { FaEnvelope, FaGithub, FaLinkedinIn, FaLocationDot, FaPhone, FaXTwitter } from 'react-icons/fa6';

const iconMap = {
  email: FaEnvelope,
  phone: FaPhone,
  location: FaLocationDot,
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
};

const ContactItem = ({ type, label, value, href }) => {
  const Icon = iconMap[type];

  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-border bg-background text-accent">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm font-medium text-secondary">{label}</p>
        <p className="font-medium text-primary">{value}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={type === 'email' ? undefined : '_blank'}
        rel={type === 'email' ? undefined : 'noopener noreferrer'}
        className="flex items-center gap-4 rounded-card-lg border border-border bg-surface p-4 transition-colors hover:border-accent focus-ring"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-4 rounded-card-lg border border-border bg-surface p-4">
      {content}
    </div>
  );
};

export default ContactItem;
