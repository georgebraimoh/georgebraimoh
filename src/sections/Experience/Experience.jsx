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
      const lines = sectionRef.current.querySelectorAll('[data-timeline-line]');

      if (items.length) {
        gsap.fromTo(
          items,
          { x: -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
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
      }

      if (lines.length) {
        gsap.fromTo(
          lines,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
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
      className="section-padding border-b border-paper-border bg-paper text-primary"
      aria-labelledby="experience-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="05 / Experience"
              titleId="experience-heading"
              title="Background & Roles"
              subtitle="From founding Afro Night Radio and QA engineering to UI design at ChopSpots and frontend development."
              tone="light"
              className="mb-0"
            />
          </div>

          <div className="lg:col-span-7">
            {experience.map((item, index) => (
              <TimelineItem
                key={item.id}
                {...item}
                isLast={index === experience.length - 1}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Experience;
