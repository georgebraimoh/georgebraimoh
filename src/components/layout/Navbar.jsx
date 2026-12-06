import { useEffect, useState } from 'react';
import { HiBars3, HiXMark, HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { LiquidLogo } from '@/components/visual';
import { navLinks, socialLinks } from '@/data/socials';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      if (y < 140) {
        setActiveHref('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur-md">
      <div className="border-b border-white/10">
        <Container>
          <div className="py-2.5 sm:py-3">
            <nav
              className={`relative flex items-center justify-between gap-3 rounded-xl border px-3 py-2 transition-all duration-300 sm:gap-4 sm:px-4 ${
                isScrolled
                  ? 'border-white/20 bg-ink-surface/95 shadow-[0_14px_34px_rgba(0,0,0,0.4)]'
                  : 'border-white/10 bg-ink-surface/65'
              }`}
              aria-label="Main navigation"
            >
              {/* Brand Mark */}
              <a
                href="#"
                className="group inline-flex shrink-0 items-center gap-2 rounded-lg px-1 py-0.5 text-paper focus-ring sm:gap-2.5"
                aria-label="George Braimoh home"
              >
                <LiquidLogo size={32} label="GB" variant="dark" />
                <span className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-wider text-paper transition-colors group-hover:text-cobalt-bright sm:text-sm">
                  George Braimoh
                </span>
              </a>

              {/* Desktop Navigation Links with Active Tracking */}
              <ul
                className="hidden items-center gap-0.5 rounded-lg border border-white/10 bg-ink/70 p-1 lg:flex xl:gap-1"
                role="list"
              >
                {navLinks.map(({ label, href }) => {
                  const isActive = activeHref === href;
                  return (
                    <li key={href}>
                      <a
                        href={href}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-all duration-200 focus-ring xl:px-3.5 ${
                          isActive
                            ? 'bg-cobalt text-white shadow-soft'
                            : 'text-ink-muted hover:bg-white/5 hover:text-paper'
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Right Utility & CV Action */}
              <div className="hidden shrink-0 items-center gap-2 lg:flex">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="btn-press rounded-lg border border-white/15 bg-ink/50 p-2 text-ink-muted transition-colors hover:border-cobalt-bright hover:text-paper focus-ring"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="btn-press rounded-lg border border-white/15 bg-ink/50 p-2 text-ink-muted transition-colors hover:border-cobalt-bright hover:text-paper focus-ring"
                >
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                </a>
                <Button
                  href={socialLinks.resume}
                  target="_blank"
                  download
                  variant="accent"
                  size="sm"
                  ariaLabel="Download resume PDF"
                >
                  Resume
                  <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>

              {/* Mobile Controls */}
              <div className="flex shrink-0 items-center gap-2 lg:hidden">
                <Button
                  href={socialLinks.resume}
                  target="_blank"
                  download
                  variant="accent"
                  size="sm"
                  ariaLabel="Download resume PDF"
                  className="px-3 py-1.5 text-[11px]"
                >
                  CV
                  <HiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Button>
                <button
                  type="button"
                  className="btn-press rounded-lg border border-white/20 bg-ink/70 p-2 text-paper focus-ring"
                  aria-expanded={isOpen}
                  aria-controls="mobile-menu"
                  aria-label={isOpen ? 'Close menu' : 'Open menu'}
                  onClick={() => setIsOpen((prev) => !prev)}
                >
                  {isOpen ? (
                    <HiXMark className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <HiBars3 className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Subtle Scroll Progress Hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-3 right-3 h-[1.5px] origin-left bg-gradient-to-r from-cobalt-bright to-vermilion transition-transform duration-150"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </nav>
          </div>
        </Container>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-b border-white/15 bg-ink text-paper lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <Container className="py-6">
            <ul className="divide-y divide-white/10" role="list">
              {navLinks.map(({ label, href }, index) => {
                const isActive = activeHref === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between py-4 font-display text-xl font-bold uppercase tracking-tight transition-colors focus-ring ${
                        isActive ? 'text-cobalt-bright' : 'text-paper hover:text-cobalt-bright'
                      }`}
                    >
                      <span>{label}</span>
                      <span className="font-mono text-xs text-ink-muted">0{index + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="btn-press rounded-lg border border-white/15 p-2.5 text-ink-muted hover:text-paper focus-ring"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="btn-press rounded-lg border border-white/15 p-2.5 text-ink-muted hover:text-paper focus-ring"
              >
                <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
              </a>
              <Button
                href={socialLinks.resume}
                target="_blank"
                download
                variant="accent"
                size="sm"
                ariaLabel="Download resume PDF"
                className="flex-1"
              >
                Download CV
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;
