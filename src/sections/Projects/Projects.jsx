import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/cards/ProjectCard';
import { featuredProjects, additionalProjects } from '@/data/projects';

const Projects = () => (
  <section id="projects" className="section-padding bg-surface" aria-labelledby="projects-heading">
    <Container>
      <SectionHeading
        id="Projects"
        titleId="projects-heading"
        title="Featured work"
        subtitle="Production-ready applications demonstrating React architecture, API integration, and design-to-code skills."
      />

      <div className="space-y-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} featured />
        ))}
      </div>

      <div className="mt-16">
        <h3 className="mb-8 text-2xl font-bold text-primary">
          Additional Projects
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {additionalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Container>
  </section>
);

export default Projects;
