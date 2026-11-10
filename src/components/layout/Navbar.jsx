import React, { useState, useEffect } from 'react';
import { FaBars, FaXmark, FaGithub, FaLinkedin, FaFileArrowDown } from 'react-icons/fa6';
import Container from '../ui/Container';
import Button from '../ui/Button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-gray-200/80 shadow-xs py-3'
          : 'bg-white/70 backdrop-blur-sm border-b border-gray-200/40 py-4'
      }`}
    >
      <Container className="flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          className="text-lg font-extrabold tracking-tight text-gray-900 hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1"
        >
          George Braimoh <span className="text-accent font-mono text-xs font-semibold px-2 py-0.5 bg-blue-50 rounded-full border border-blue-100 ml-1">dev</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-gray-100/60 p-1 rounded-full border border-gray-200/60" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-gray-600 hover:text-gray-900 px-3.5 py-1.5 rounded-full hover:bg-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Group */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="https://github.com/georgebraimoh"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit George Braimoh on GitHub"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FaGithub className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="https://linkedin.com/in/georgebraimoh"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect with George Braimoh on LinkedIn"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FaLinkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          <Button
            href="/George-Braimoh-Resume.pdf"
            target="_blank"
            download="George_Braimoh_Frontend_Developer_Resume.pdf"
            variant="primary"
            size="sm"
            icon={FaFileArrowDown}
            ariaLabel="Download George Braimoh's Resume"
          >
            Resume
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 text-gray-900 hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {isOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
        </button>
      </Container>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-gray-800 hover:text-accent p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
            <div className="flex items-center gap-4 px-3">
              <a
                href="https://github.com/georgebraimoh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-gray-600 hover:text-gray-900 flex items-center gap-2 text-xs font-semibold"
              >
                <FaGithub className="w-4 h-4" /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/georgebraimoh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-gray-600 hover:text-gray-900 flex items-center gap-2 text-xs font-semibold"
              >
                <FaLinkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>

            <Button
              href="/George-Braimoh-Resume.pdf"
              target="_blank"
              download="George_Braimoh_Frontend_Developer_Resume.pdf"
              variant="primary"
              size="md"
              icon={FaFileArrowDown}
              className="w-full justify-center"
              ariaLabel="Download Resume PDF"
            >
              Download Resume
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
