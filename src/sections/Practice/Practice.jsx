import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { profile } from '@/data/socials';

const Practice = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const rows = sectionRef.current.querySelectorAll('[data-practice-row]');
      if (!rows.length) return;

      gsap.fromTo(
        rows,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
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
      id="practice"
      ref={sectionRef}
      className="section-padding border-b border-paper-border bg-paper text-primary editorial-grid-light"
      aria-labelledby="practice-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="01 / Practice & Identity"
              titleId="practice-heading"
              title="Code, Design, Culture & Media."
              subtitle="I do not treat frontend engineering in isolation. Everything I build sits somewhere between software, visual craft, and storytelling."
              tone="light"
              className="mb-8"
            />

            <div className="border-l-2 border-vermilion pl-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-secondary">
                <span className="h-1.5 w-1.5 bg-cobalt" aria-hidden="true" />
                Core Philosophy
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-primary">
                Build software that feels sharp, responsive, and unmistakable—grounded in clean engineering and expressive visual direction.
              </p>
            </div>
          </div>

          {/* Right 5-Discipline Editorial Index */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-primary/15 border-y border-primary/15">
              {profile.disciplines.map((item) => (
                <article
                  key={item.index}
                  data-practice-row
                  className="group py-6 transition-colors duration-200 hover:bg-paper-light/70 sm:py-7"
                >
                  <div className="grid gap-3 sm:grid-cols-[48px_1fr] sm:gap-4">
                    <span className="font-mono text-sm font-semibold text-cobalt transition-colors group-hover:text-vermilion sm:pt-1">
                      {item.index}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-primary">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-base leading-relaxed text-secondary">
                        {item.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.focus.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-primary/15 bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-primary/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Practice;
