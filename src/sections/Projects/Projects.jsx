import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import ProjectCard from '../../components/cards/ProjectCard';
import { featuredProjects } from '../../data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="A selection of web apps I have built, each with working live demos and public source code."
        />

        <div className="space-y-12">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} isFeatured={true} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
