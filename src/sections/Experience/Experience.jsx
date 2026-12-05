import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/cards/TimelineItem';
import { experience } from '@/data/experience';

const Experience = () => (
  <section id="experience" className="section-padding bg-surface" aria-labelledby="experience-heading">
    <Container>
      <SectionHeading
        id="Experience"
        titleId="experience-heading"
        title="Professional experience"
        subtitle="Building real products through freelance work and personal projects."
      />

      <div className="mx-auto max-w-3xl space-y-8">
        {experience.map((item, index) => (
          <TimelineItem
            key={item.id}
            {...item}
            isLast={index === experience.length - 1}
          />
        ))}
      </div>
    </Container>
  </section>
);

export default Experience;
