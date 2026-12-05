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
        className="group overflow-hidden rounded-card-lg border-2 border-paper bg-paper text-primary shadow-brutal-accent"
      >
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative min-w-0 overflow-hidden border-b border-primary/15 bg-paper-light p-5 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="overflow-hidden rounded-card border border-primary/20 bg-white shadow-brutal">
              <img
                data-project-media
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full scale-[1.04] object-cover transition-transform duration-500 group-hover:scale-[1.07]"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-primary/15 pb-4 font-mono text-xs uppercase tracking-widest text-secondary">
                <span>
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
        className="group relative overflow-hidden rounded-card-lg border border-white/15 bg-ink-surface text-paper"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-vermilion via-amber-400 to-cobalt" />

        <div className="border-b border-white/10 p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="text-amber-300">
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
              className="aspect-[16/9] w-full scale-[1.04] object-cover object-top transition-transform duration-700 group-hover:scale-[1.07]"
            />
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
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

          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-1.5 lg:justify-end">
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
        className="group grid items-center gap-8 border-y border-white/15 py-10 lg:grid-cols-12 lg:gap-10"
      >
        <div className="flex flex-col justify-between min-w-0 lg:col-span-5">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-cobalt-bright">
              <span className="h-2 w-2 bg-cobalt-bright" aria-hidden="true" />
              <span>
                {project.index} / {project.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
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

          <div className="mt-8">
            <ProjectActions project={project} dark={true} />
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="relative overflow-hidden rounded-card-lg border border-cobalt/40 bg-ink-surface p-2 sm:p-3">
            <div className="overflow-hidden rounded-card border border-white/10 bg-[#090B12]">
              <img
                data-project-media
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="aspect-video w-full scale-[1.04] object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.07]"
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
      className="group overflow-hidden rounded-card-lg border border-vermilion/40 bg-paper-light text-primary"
    >
      <div className="grid items-stretch lg:grid-cols-12">
        <div className="flex items-center justify-center border-b border-primary/15 bg-vermilion p-4 text-white lg:col-span-1 lg:border-b-0 lg:border-r">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] lg:[writing-mode:vertical-rl] lg:rotate-180">
            {project.index} · {project.year}
          </span>
        </div>

        <div className="min-w-0 border-b border-primary/15 bg-white p-4 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="overflow-hidden rounded-card border border-primary/15">
            <img
              data-project-media
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full scale-[1.04] object-cover object-top transition-transform duration-500 group-hover:scale-[1.07]"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-vermilion">
              {project.category}
            </p>
            <h3 className="mt-3 font-display text-xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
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
