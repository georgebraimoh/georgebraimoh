import { HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa6';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

function ProjectActions({ project, dark = false }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveDemo ? (
        <Button
          href={project.liveDemo}
          target="_blank"
          variant={dark ? 'accent' : 'primary'}
          size="sm"
        >
          Live Demo
          <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Button>
      ) : (
        project.statusLabel && (
          <span
            className={`inline-flex items-center rounded-md border px-3 py-2 font-mono text-[11px] uppercase tracking-wider ${
              dark
                ? 'border-white/15 bg-white/5 text-ink-muted'
                : 'border-primary/20 bg-white/70 text-secondary'
            }`}
          >
            {project.statusLabel}
          </span>
        )
      )}

      {project.github && (
        <Button
          href={project.github}
          target="_blank"
          variant={dark ? 'outline-dark' : 'secondary'}
          size="sm"
          ariaLabel={`${project.title} GitHub repository`}
        >
          <FaGithub className="h-4 w-4" aria-hidden="true" />
          GitHub
        </Button>
      )}
    </div>
  );
}

const ProjectCard = ({ project }) => {
  const { treatment } = project;

  if (treatment === 'editorial-cream') {
    return (
      <article
        data-project-block
        className="group overflow-hidden rounded-card-lg border border-paper/80 border-l-4 border-l-cobalt bg-paper text-primary transition-colors duration-300"
      >
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative min-w-0 overflow-hidden border-b border-primary/15 bg-paper-light p-5 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="overflow-hidden rounded-card border border-primary/15 bg-white">
              <img
                data-project-media
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full scale-[1.03] object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-primary/15 pb-4 font-mono text-xs uppercase tracking-widest text-secondary">
                <span className="inline-flex items-center gap-2 text-cobalt">
                  <span className="h-2 w-2 bg-cobalt" aria-hidden="true" />
                  {project.index} / {project.category}
                </span>
                <span>{project.year}</span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-4xl">
                {project.title}
              </h3>

              <p className="mt-4 text-base font-medium leading-relaxed text-primary/90">
                {project.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {project.detail}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="default">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-primary/15 pt-6">
              <ProjectActions project={project} dark={false} />
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (treatment === 'dark-stage') {
    return (
      <article
        data-project-block
        className="group relative overflow-hidden rounded-card-lg border border-white/15 bg-ink-surface text-paper transition-colors duration-300 hover:border-cobalt-bright/50"
      >
        <div className="grid grid-cols-12 h-1 w-full">
          <div className="col-span-4 bg-cobalt" />
          <div className="col-span-2 bg-vermilion" />
          <div className="col-span-6 bg-white/10" />
        </div>

        <div className="border-b border-white/10 p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="inline-flex items-center gap-2 text-cobalt-bright">
              <span className="h-2 w-2 bg-vermilion" aria-hidden="true" />
              {project.index} / {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <div className="overflow-hidden rounded-card border border-white/15 bg-ink">
            <img
              data-project-media
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="aspect-[16/9] w-full scale-[1.03] object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
            />
          </div>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-paper/85">
              {project.summary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {project.detail}
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="dark">
                  {tech}
                </Badge>
              ))}
            </div>
            <ProjectActions project={project} dark={true} />
          </div>
        </div>
      </article>
    );
  }

  if (treatment === 'cinema-offset') {
    return (
      <article
        data-project-block
        className="group overflow-hidden rounded-card-lg border border-white/15 bg-ink-surface p-5 text-paper transition-colors duration-300 hover:border-cobalt-bright/50 sm:p-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-xs uppercase tracking-widest text-ink-muted">
                <span className="inline-flex items-center gap-2 text-cobalt-bright">
                  <span className="h-2 w-2 bg-cobalt-bright" aria-hidden="true" />
                  {project.index} / {project.category}
                </span>
                <span>{project.year}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-paper/85">
                {project.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {project.detail}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="cobalt-dark">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <ProjectActions project={project} dark={true} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-card border border-white/15 bg-ink">
              <img
                data-project-media
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="aspect-video w-full scale-[1.03] object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.06]"
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-project-block
      className="group overflow-hidden rounded-card-lg border border-paper/80 border-l-4 border-l-vermilion bg-paper text-primary transition-colors duration-300"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="min-w-0 border-b border-primary/15 bg-paper-light p-5 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="overflow-hidden rounded-card border border-primary/15 bg-white">
            <img
              data-project-media
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full scale-[1.03] object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-primary/15 pb-4 font-mono text-xs uppercase tracking-widest text-secondary">
              <span className="inline-flex items-center gap-2 text-vermilion">
                <span className="h-2 w-2 bg-vermilion" aria-hidden="true" />
                {project.index} / {project.category}
              </span>
              <span>{project.year}</span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-primary/90">
              {project.summary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {project.detail}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="vermilion">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-primary/15 pt-5">
            <ProjectActions project={project} dark={false} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
