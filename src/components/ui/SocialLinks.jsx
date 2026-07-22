import React from 'react';
import { socialLinks } from '../../data/socials';

/**
 * SocialLinks UI Component
 * Renders an accessible icon-button list for GitHub, LinkedIn, Email, etc.
 */
export const SocialLinks = ({ className = '', iconSize = 'w-5 h-5', variant = 'ghost' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((item) => {
        const IconComponent = item.icon;
        return (
          <a
            key={item.name}
            href={item.url}
            target={item.url.startsWith('mailto') ? '_self' : '_blank'}
            rel={item.url.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            aria-label={item.ariaLabel}
            className="p-2 text-secondary hover:text-primary hover:bg-surface rounded-lg border border-transparent hover:border-border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <IconComponent className={iconSize} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
