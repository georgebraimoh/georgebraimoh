import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import ProjectCard from '../../components/cards/ProjectCard';
import { featuredProjects} from '../../data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Portfolio & Case Studies"
          title="Featured Projects"
          description="Production-grade web applications built with React, JavaScript, and Tailwind CSS. Each project demonstrates real problem solving, API integration, and Figma accuracy."
        />

        {/* Featured Projects Showcase (Screenly & ChopSpots) */}
        <div className="mb-20">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} isFeatured={true} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
