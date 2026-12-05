import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { HiArrowDownRight, HiArrowUpRight } from 'react-icons/hi2';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import SocialLinks from '@/components/ui/SocialLinks';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { profile, socialLinks } from '@/data/socials';
import portraitCutout from '@/assets/images/main-cutout.png';

const heroSocialLinks = [
  { platform: 'github', url: socialLinks.github, label: 'GitHub profile' },
  { platform: 'linkedin', url: socialLinks.linkedin, label: 'LinkedIn profile' },
  { platform: 'twitter', url: socialLinks.twitter, label: 'Twitter profile' },
  { platform: 'email', url: socialLinks.email, label: 'Send email' },
];

const Hero = () => {
  const heroRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !heroRef.current) return;
      const { gsap } = getGsap();

      const rules = heroRef.current.querySelectorAll('[data-hero-rule]');
      const lines = heroRef.current.querySelectorAll('[data-hero-line]');
      const reveals = heroRef.current.querySelectorAll('[data-hero-reveal]');
      const backdrop = heroRef.current.querySelectorAll('[data-hero-backdrop]');

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (lines.length) {
        tl.fromTo(
          lines,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.12, clearProps: 'transform,opacity' }
        );
      }

      if (rules.length) {
        tl.fromTo(
          rules,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, stagger: 0.08, clearProps: 'transform' },
          '-=0.55'
        );
      }

      if (backdrop.length) {
        tl.fromTo(
          backdrop,
          { scaleY: 0.88, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.75, stagger: 0.08, clearProps: 'transform,opacity' },
          '-=0.65'
        );
      }

      if (reveals.length) {
        tl.fromTo(
          reveals,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: 'transform,opacity' },
          '-=0.55'
        );
      }
    },
    { scope: heroRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-4.75rem)] items-end overflow-hidden border-b border-white/15 bg-ink text-paper editorial-grid-dark"
      aria-labelledby="hero-heading"
    >
      {/* Subtle Horizontal Horizon Line Tying Left Typography to Right Stage */}
      <div
        data-hero-rule
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[22%] hidden h-px origin-left bg-white/10 lg:block"
      />

      <Container className="relative z-10 pt-8 sm:pt-10 lg:pt-12">
        <div className="grid items-end gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Typographic & Editorial Action Zone */}
          <div className="min-w-0 pb-6 md:col-span-7 md:self-center md:pb-14 lg:col-span-6 xl:col-span-7 xl:pb-16">
            <h1
              id="hero-heading"
              className="font-display text-hero uppercase text-paper break-words"
            >
              <span className="block overflow-hidden">
                <span data-hero-line className="block">
                  George
                </span>
              </span>
              <span className="block overflow-hidden md:pl-6 lg:pl-14">
                <span data-hero-line className="inline-flex items-baseline gap-2.5 text-cobalt-bright">
                  Braimoh
                  <span className="inline-block h-3 w-3 bg-vermilion sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              </span>
            </h1>

            <div data-hero-rule className="my-6 h-px w-full origin-left bg-white/15 sm:my-8" />

            <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
              <div data-hero-reveal className="lg:col-span-7">
                <p className="text-base leading-[1.7] text-paper/85 sm:text-lg">
                  {profile.heroStatement}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Button href="#projects" variant="accent" size="lg">
                    Explore Work
                    <HiArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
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
                    <HiArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>

              <div
                data-hero-reveal
                className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5 lg:col-span-5 lg:flex-col lg:items-start lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
              >
                <div className="flex items-center gap-5 lg:flex-col lg:items-start lg:gap-2.5">
                  <a
                    href="#about"
                    className="btn-press inline-flex items-center gap-2 rounded-md px-1 py-1 font-mono text-xs uppercase tracking-widest text-paper/80 transition-colors hover:text-vermilion focus-ring"
                  >
                    <span className="h-1.5 w-1.5 bg-vermilion" aria-hidden="true" />
                    About
                  </a>
                  <a
                    href="#contact"
                    className="btn-press inline-flex items-center gap-2 rounded-md px-1 py-1 font-mono text-xs uppercase tracking-widest text-paper/80 transition-colors hover:text-cobalt-bright focus-ring"
                  >
                    <span className="h-1.5 w-1.5 bg-cobalt-bright" aria-hidden="true" />
                    Contact
                  </a>
                </div>

                <SocialLinks links={heroSocialLinks} size="sm" tone="dark" />
              </div>
            </div>
          </div>

          {/* Right Grounded Editorial Portrait Stage (Static Cutout Breaking Above Framed Panel) */}
          <div className="min-w-0 self-end md:col-span-5 lg:col-span-6 xl:col-span-5">
            <div className="relative ml-auto aspect-[942/938] w-full max-w-[360px] select-none sm:max-w-[420px] md:max-w-none lg:max-w-[500px] xl:max-w-[540px]">
              {/* Back Architectural Hairline Frame Behind Upper Portrait */}
              <div
                data-hero-backdrop
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[52%] left-[20%] right-4 top-[10%] origin-bottom border-l border-t border-white/20"
              >
                <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 bg-vermilion" />
              </div>

              {/* Lower Warm-Paper & Cobalt Architectural Backdrop Panel (Portrait Extends Above Top Edge) */}
              <div
                data-hero-backdrop
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-[11%] right-0 grid h-[54%] origin-bottom grid-cols-12 border-l border-t border-paper/80"
              >
                <div className="col-span-2 bg-cobalt" />
                <div className="col-span-10 bg-paper" />
              </div>

              {/* Subtle Asymmetric Offset Cobalt Step Behind Left Shoulder */}
              <div
                data-hero-backdrop
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-[6%] h-[28%] w-[5%] origin-bottom bg-cobalt/80"
              />

              {/* Static Portrait Cutout (Head & Shoulders Extend Cleanly Above the Panel) */}
              <div className="pointer-events-none relative z-10 h-full w-full">
                <img
                  src={portraitCutout}
                  alt="George Braimoh"
                  loading="eager"
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
