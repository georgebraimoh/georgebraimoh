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
  const isDirectAction = type === 'email' || type === 'phone';

  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-cobalt-bright">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">{label}</p>
        <p className="truncate text-sm font-medium text-paper sm:text-base">{value}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={isDirectAction ? undefined : '_blank'}
        rel={isDirectAction ? undefined : 'noopener noreferrer'}
        className="btn-press flex min-w-0 items-center gap-4 rounded-card-lg border border-white/15 bg-ink-surface p-4 hover:-translate-y-0.5 hover:border-cobalt-bright/60 focus-ring"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex min-w-0 items-center gap-4 rounded-card-lg border border-white/15 bg-ink-surface p-4">
      {content}
    </div>
  );
};

export default ContactItem;
