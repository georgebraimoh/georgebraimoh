import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import TimelineItem from '../../components/cards/TimelineItem';
import { experienceData } from '../../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I Have Worked"
          description="My background building frontend applications for clients, personal projects, and open source work."
        />

        <div className="max-w-4xl mx-auto">
          {experienceData.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              isLast={index === experienceData.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
