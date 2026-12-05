import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillCard from '@/components/cards/SkillCard';
import { skillCategories } from '@/data/skills';

const Skills = () => (
  <section id="skills" className="section-padding" aria-labelledby="skills-heading">
    <Container>
      <SectionHeading
        id="Skills"
        titleId="skills-heading"
        title="Technical skills"
        subtitle="Technologies and tools I use to build modern, production-ready web applications."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <SkillCard key={category.id} title={category.title} skills={category.skills} />
        ))}
      </div>
    </Container>
  </section>
);

export default Skills;
