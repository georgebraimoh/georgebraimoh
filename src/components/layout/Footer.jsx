import React from 'react';
import Container from '../ui/Container';
import { FaGithub, FaHeart } from 'react-icons/fa6';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-12 text-sm text-secondary">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Copyright & Title */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <span className="font-semibold text-primary">
            © {currentYear} George Braimoh.
          </span>
          <span className="hidden sm:inline text-border">•</span>
          <span>All rights reserved.</span>
        </div>

        {/* Center: Tech stack tag */}
        <div className="flex items-center gap-1.5 text-xs text-secondary bg-white px-3 py-1.5 rounded-badge border border-border">
          <span>Engineered with React 19 & Tailwind CSS</span>
        </div>

        {/* Right: GitHub repository link */}
        <div>
          <a
            href="https://github.com/georgebraimoh/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-secondary hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-2 py-1"
            aria-label="View portfolio source code on GitHub"
          >
            <FaGithub className="w-4 h-4" />
            <span>Source Code on GitHub</span>
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
