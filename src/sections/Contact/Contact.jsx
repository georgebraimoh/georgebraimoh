import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { HiArrowUpRight } from 'react-icons/hi2';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import ContactItem from '@/components/cards/ContactItem';
import { LazyShaderGradient, LiquidGlassCard } from '@/components/visual';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { profile, socialLinks } from '@/data/socials';

const contactItems = [
  {
    type: 'email',
    label: 'Email',
    value: socialLinks.emailDisplay,
    href: socialLinks.email,
  },
  {
    type: 'phone',
    label: 'Phone',
    value: socialLinks.phone,
    href: socialLinks.phoneHref,
  },
  {
    type: 'location',
    label: 'Location',
    value: profile.location,
  },
  {
    type: 'github',
    label: 'GitHub',
    value: 'github.com/georgebraimoh',
    href: socialLinks.github,
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/george-braimoh',
    href: socialLinks.linkedin,
  },
  {
    type: 'twitter',
    label: 'Twitter / X',
    value: '@georgebraimoh',
    href: socialLinks.twitter,
  },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const blocks = sectionRef.current.querySelectorAll('[data-contact-reveal]');
      if (!blocks.length) return;

      gsap.fromTo(
        blocks,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden section-padding bg-ink text-paper editorial-grid-dark"
      aria-labelledby="contact-heading"
    >
      <LazyShaderGradient
        className="opacity-50"
        gradientProps={{
          uSpeed: 0.12,
          color1: '#0D0E12',
          color2: '#1D4ED8',
          color3: '#FF4A2A',
        }}
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="07 / Contact"
          titleId="contact-heading"
          title="Let's Build Something Memorable."
          subtitle="Available for frontend roles, digital product collaborations, and interactive web builds."
          tone="dark"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div data-contact-reveal className="min-w-0 lg:col-span-5">
            <LiquidGlassCard tone="dark" contentClassName="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-cobalt-bright">
                {profile.availability}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-paper/90">
                Whether you are hiring an engineer who cares deeply about UI craft, shipping a digital product, or building an interactive media experience, reach out directly.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={socialLinks.email}
                  variant="accent"
                  size="lg"
                  ariaLabel="Send email to George Braimoh"
                >
                  Send an Email
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  href={socialLinks.resume}
                  target="_blank"
                  download
                  variant="outline-dark"
                  size="lg"
                  ariaLabel="Download CV as PDF"
                >
                  Download CV
                </Button>
              </div>
            </LiquidGlassCard>
          </div>

          <div data-contact-reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {contactItems.map((item) => (
              <ContactItem key={item.label} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
