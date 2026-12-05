import Container from '../ui/Container';
import { LiquidLogo } from '@/components/visual';
import { socialLinks } from '@/data/socials';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-ink-muted">
      <Container className="py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <LiquidLogo size={28} label="GB" variant="dark" />
            <p className="font-mono text-xs uppercase tracking-wider text-paper/80">
              &copy; {currentYear} George Braimoh · Abuja, Nigeria
            </p>
          </div>

          <p className="font-mono text-xs text-ink-muted">
            Built with{' '}
            <span className="text-paper">React</span>,{' '}
            <span className="text-paper">Tailwind CSS</span> &amp;{' '}
            <span className="text-paper">Three.js</span>
          </p>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-1 font-mono text-xs uppercase tracking-wider text-cobalt-bright transition-colors hover:text-vermilion focus-ring"
          >
            GitHub Source &rarr;
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
