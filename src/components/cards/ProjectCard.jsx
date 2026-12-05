import { HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa6';
import Badge from '../ui/Badge';

const ProjectCard = ({ project, featured = false, reverse = false }) => {
  if (featured) {
    return (
      <article className="group surface-card-hover overflow-hidden">
        <div className={`grid lg:grid-cols-2 ${reverse ? 'lg:[direction:rtl]' : ''}`}>
          <div className={`relative aspect-[4/3] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[320px] ${reverse ? 'lg:[direction:ltr]' : ''}`}>
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className={`flex flex-col justify-center p-6 sm:p-8 lg:p-10 ${reverse ? 'lg:[direction:ltr]' : ''}`}>
            <h3 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-secondary sm:text-base">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="dark">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-ring rounded-lg"
              >
                Live demo
                <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-primary focus-ring rounded-lg"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                Code
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col surface-card-hover overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-card-title text-primary">{project.title}</h3>
        <p className="mt-1.5 flex-1 text-sm text-secondary">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4">
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent hover:text-accent-hover focus-ring rounded-lg"
          >
            Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-secondary hover:text-primary focus-ring rounded-lg"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
