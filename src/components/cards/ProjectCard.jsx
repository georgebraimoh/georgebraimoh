import React from 'react';
import { FaGithub, FaArrowUpRightFromSquare, FaCheck } from 'react-icons/fa6';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export const ProjectCard = ({ project, isFeatured = false }) => {
  if (!isFeatured) {
    return (
      <div className="portfolio-card portfolio-card-hover flex flex-col h-full group">
        <div className="relative overflow-hidden rounded-xl aspect-video mb-4 bg-gray-100 border border-gray-200/80">
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
              <div className="text-center px-6">
                <div className="text-2xl font-extrabold tracking-tight text-slate-900">
                  COMING SOON
                </div>
                <div className="mt-2 text-sm text-slate-500">
                  New project in progress
                </div>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <span className="text-[11px] font-medium text-accent bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
            {project.subtitle}
          </span>
        </div>

        <p className="text-xs text-gray-600 mb-4 flex-grow leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {project.techStack.map((tech) => (
            <Badge key={tech} size="sm" variant="default">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-gray-200/80 mt-auto">
          {project.github && (
            <Button
              href={project.github}
              target="_blank"
              variant="outline"
              size="sm"
              icon={FaGithub}
              ariaLabel={`View ${project.title} source code`}
            >
              Code
            </Button>
          )}
          {project.liveDemo && (
            <Button
              href={project.liveDemo}
              target="_blank"
              variant="primary"
              size="sm"
              icon={FaArrowUpRightFromSquare}
              ariaLabel={`Open ${project.title} live demo`}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-card portfolio-card-hover flex flex-col lg:flex-row gap-6 lg:gap-10 mb-8 group">
      {/* Thumbnail Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between">
        <div className="relative overflow-hidden rounded-xl border border-gray-200/80 bg-gray-100 aspect-video shadow-xs mb-3">
          <img
            src={project.image}
            alt={`Preview of ${project.title}`}
            loading="lazy"
            className="object-cover w-full h-full group-hover:scale-103 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="accent" size="sm">Featured Project</Badge>
          </div>
        </div>

        {/* Highlights / Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-gray-50/80 p-2 rounded-xl border border-gray-200/80 text-center">
                <div className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">{metric.label}</div>
                <div className="text-xs font-bold text-gray-900">{metric.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between">
        <div>
          <div className="mb-2">
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-extrabold text-gray-900">
                {project.title}
              </h3>
            </div>
            <p className="text-xs font-semibold text-accent mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Key Features */}
          {project.keyFeatures && (
            <div className="mb-4 bg-gray-50/80 p-3.5 rounded-xl border border-gray-200/60">
              <div className="text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2">Key Highlights</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <FaCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="default" size="sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-3 pt-3 border-t border-gray-200/80">
          <Button
            href={project.github}
            target="_blank"
            variant="outline"
            size="sm"
            icon={FaGithub}
            ariaLabel={`View source code for ${project.title}`}
          >
            GitHub Repo
          </Button>

          <Button
            href={project.liveDemo}
            target="_blank"
            variant="primary"
            size="sm"
            icon={FaArrowUpRightFromSquare}
            ariaLabel={`Open live demo for ${project.title}`}
          >
            Live Demo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
