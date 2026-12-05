import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillCard from '@/components/cards/SkillCard';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { skillCategories } from '@/data/skills';

const Skills = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const cards = sectionRef.current.querySelectorAll('[data-skill-card]');
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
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
      id="skills"
      ref={sectionRef}
      className="section-padding border-b border-white/15 bg-ink text-paper editorial-grid-dark"
      aria-labelledby="skills-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="04 / Capabilities"
          titleId="skills-heading"
          title="Tools, Stack & Craft"
          subtitle="Organized across engineering, creative technology, design translation, and production infrastructure."
          tone="dark"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <SkillCard
              key={category.id}
              index={category.index}
              title={category.title}
              summary={category.summary}
              skills={category.skills}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
