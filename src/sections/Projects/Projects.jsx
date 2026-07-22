import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import ProjectCard from '../../components/cards/ProjectCard';
import { featuredProjects, additionalProjects } from '../../data/projects';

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

        {/* Additional Projects Section Header */}
        <div className="mb-10 border-t border-border pt-16">
          <h3 className="text-2xl font-bold text-primary mb-2">
            More Engineering Projects
          </h3>
          <p className="text-secondary text-sm max-w-xl">
            Selected applications and client UI work highlighting component architecture, state management, and API integrations.
          </p>
        </div>

        {/* Additional Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} isFeatured={false} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
