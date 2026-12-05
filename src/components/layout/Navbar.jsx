import { useEffect, useState } from 'react';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { navLinks, socialLinks } from '@/data/socials';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled ? 'border-border bg-background/95 backdrop-blur-sm' : 'border-transparent bg-background'
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between" aria-label="Main navigation">
          <a href="#" className="text-lg font-bold text-primary focus-ring rounded-card px-1">
            GB<span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex" role="list">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm font-medium text-secondary transition-colors hover:text-accent focus-ring rounded-card px-1"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-card border border-border p-2.5 text-secondary transition-colors hover:border-accent hover:text-accent focus-ring"
            >
              <FaGithub className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-card border border-border p-2.5 text-secondary transition-colors hover:border-accent hover:text-accent focus-ring"
            >
              <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
            </a>
            <Button
              href={socialLinks.resume}
              target="_blank"
              download
              variant="primary"
              size="sm"
              ariaLabel="Download resume PDF"
            >
              Resume
            </Button>
          </div>

          <button
            type="button"
            className="rounded-card border border-border p-2.5 text-primary lg:hidden focus-ring"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <HiXMark className="h-6 w-6" aria-hidden="true" />
            ) : (
              <HiBars3 className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <Container className="py-6">
            <ul className="space-y-1" role="list">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeMenu}
                    className="block rounded-card px-3 py-3 text-base font-medium text-primary transition-colors hover:bg-surface focus-ring"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-card border border-border p-2.5 text-secondary focus-ring"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-card border border-border p-2.5 text-secondary focus-ring"
              >
                <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
              </a>
              <Button
                href={socialLinks.resume}
                target="_blank"
                download
                variant="primary"
                size="sm"
                ariaLabel="Download resume PDF"
                className="flex-1"
              >
                Resume
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;
