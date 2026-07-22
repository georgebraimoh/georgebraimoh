import React from 'react';

/**
 * ContactItem Component
 * Accessible card presenting contact medium (Email, Location, Availability, etc.).
 */
export const ContactItem = ({ icon: Icon, title, value, href, subtitle }) => {
  const content = (
    <div className="portfolio-card portfolio-card-hover flex items-start gap-4 h-full">
      <div className="p-3 bg-white border border-border rounded-xl text-accent shrink-0">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-xs font-bold text-secondary uppercase tracking-wider">
          {title}
        </h3>
        <p className="text-base font-semibold text-primary mt-1">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-secondary mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-card"
      >
        {content}
      </a>
    );
  }

  return content;
};

export default ContactItem;
