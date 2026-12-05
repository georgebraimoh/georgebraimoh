import Container from '../ui/Container';
import { socialLinks } from '@/data/socials';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-secondary">
            &copy; {currentYear} George Braimoh. All rights reserved.
          </p>
          <p className="text-sm text-secondary">
            Built with{' '}
            <span className="font-medium text-primary">React</span> and{' '}
            <span className="font-medium text-primary">Tailwind CSS</span>
          </p>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-ring rounded-card px-1"
          >
            View source on GitHub
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
