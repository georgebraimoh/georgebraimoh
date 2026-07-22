import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import SkillCard from '../../components/cards/SkillCard';
import { skillCategories } from '../../data/skills';

export const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-surface border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Technical Proficiency"
          title="Skills & Core Stack"
          description="Categorized breakdown of technical competencies, development tools, API integrations, and deployment environments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category) => (
            <SkillCard key={category.category} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
