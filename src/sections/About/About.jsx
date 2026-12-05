import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { LiquidGlassCard } from '@/components/visual';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { profile } from '@/data/socials';

const principles = [
  {
    code: 'A',
    title: 'Experimentation',
    text: 'Exploring shaders, 3D geometry, and unconventional layouts while keeping everyday usability intact.',
  },
  {
    code: 'B',
    title: 'Systems & Craft',
    text: 'Structuring reusable React components and design tokens so interfaces stay consistent as products grow.',
  },
  {
    code: 'C',
    title: 'Clarity & Speed',
    text: 'Respecting users with accessible markup, responsive layouts, and fast load times across devices.',
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const blocks = sectionRef.current.querySelectorAll('[data-about-reveal]');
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
            start: 'top 78%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding border-b border-paper-border bg-paper text-primary"
      aria-labelledby="about-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="03 / About"
          titleId="about-heading"
          title="Approach & Perspective"
          tone="light"
        />

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Statement + Creative Interests */}
          <div data-about-reveal className="space-y-6 lg:col-span-5">
            <p className="font-display text-2xl font-bold leading-snug tracking-tight text-primary sm:text-3xl">
              {profile.aboutLead}
            </p>

            <LiquidGlassCard tone="light" contentClassName="p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-cobalt">
                Beyond the Code
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="border border-primary/15 bg-white/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-primary"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right Personal Narrative + Principles */}
          <div className="lg:col-span-7">
            <div data-about-reveal className="space-y-5 text-base leading-relaxed text-secondary sm:text-lg">
              {profile.aboutStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-5 border-t border-primary/15 pt-8 sm:grid-cols-3">
              {principles.map((item) => (
                <div
                  key={item.code}
                  data-about-reveal
                  className="group space-y-2 rounded-card border border-transparent p-3 -m-3 transition-colors hover:border-primary/15 hover:bg-paper-light"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-ink font-mono text-xs font-bold text-paper transition-colors group-hover:bg-cobalt">
                    {item.code}
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
