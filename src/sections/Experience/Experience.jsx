import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/cards/TimelineItem';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { experience } from '@/data/experience';

const Experience = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const items = sectionRef.current.querySelectorAll('[data-timeline-item]');

      if (items.length) {
        gsap.fromTo(
          items,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-paper-border bg-paper px-4 py-14 text-primary editorial-grid-light sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      aria-labelledby="experience-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="05 / Experience"
              titleId="experience-heading"
              title="Background & Roles"
              subtitle="From founding Afro Night Radio and QA engineering to UI design at ChopSpots and frontend development."
              tone="light"
              className="mb-0"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-primary/15 border-y border-primary/15">
              {experience.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  {...item}
                  index={`0${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Experience;
