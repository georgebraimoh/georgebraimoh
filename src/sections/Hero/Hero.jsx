import { FaLocationDot } from 'react-icons/fa6';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import SocialLinks from '@/components/ui/SocialLinks';
import { profile, socialLinks } from '@/data/socials';

const heroSocialLinks = [
  { platform: 'github', url: socialLinks.github, label: 'GitHub profile' },
  { platform: 'linkedin', url: socialLinks.linkedin, label: 'LinkedIn profile' },
  { platform: 'email', url: socialLinks.email, label: 'Send email' },
];

const Hero = () => (
  <section className="section-padding border-b border-border" aria-labelledby="hero-heading">
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
            Available for opportunities
          </p>

          <h1 id="hero-heading" className="text-hero text-primary">
            {profile.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-primary sm:text-2xl">{profile.title}</p>
          <p className="mt-2 text-lg text-secondary">{profile.subtitle}</p>

          <div className="mt-6 space-y-2">
            {profile.valueProposition.map((line) => (
              <p key={line} className="max-w-xl text-lg text-secondary">
                {line}
              </p>
            ))}
          </div>

          <p className="mt-6 flex items-center gap-2 text-secondary">
            <FaLocationDot className="h-4 w-4 text-accent" aria-hidden="true" />
            {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" variant="primary" size="lg">
              View Projects
            </Button>
            <Button
              href={socialLinks.resume}
              target="_blank"
              download
              variant="secondary"
              size="lg"
              ariaLabel="Download CV as PDF"
            >
              Download CV
            </Button>
          </div>

          <SocialLinks links={heroSocialLinks} size="lg" className="mt-8" />
        </div>

        <div className="flex justify-center lg:justify-end">
          <div
            className="flex h-48 w-48 items-center justify-center rounded-full border-2 border-border bg-surface sm:h-56 sm:w-56 lg:h-64 lg:w-64"
            role="img"
            aria-label="George Braimoh profile photo placeholder"
          >
            <span className="text-5xl font-bold text-accent sm:text-6xl" aria-hidden="true">
              GB
            </span>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default Hero;
