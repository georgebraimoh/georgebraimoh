import React from 'react';
import Badge from '../ui/Badge';
import { FaCircleCheck } from 'react-icons/fa6';

/**
 * TimelineItem Component
 * Renders a clean timeline node for work experience or educational history.
 */
export const TimelineItem = ({ item, isLast = false }) => {
  return (
    <div className="relative flex gap-6 md:gap-8 group">
      {/* Timeline spine line */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-white border border-accent/20 group-hover:scale-125 transition-transform" />
        {!isLast && <div className="w-0.5 bg-border flex-grow mt-2" />}
      </div>

      {/* Timeline Content */}
      <div className="portfolio-card portfolio-card-hover flex-grow mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xl font-bold text-primary">
              {item.role || item.degree}
            </h3>
            <div className="text-sm font-medium text-accent">
              {item.company || item.institution} • <span className="text-secondary">{item.location}</span>
            </div>
          </div>
          <Badge variant="secondary" size="md" className="shrink-0 self-start sm:self-auto">
            {item.period}
          </Badge>
        </div>

        {/* Responsibilities / Summary */}
        {item.responsibilities && (
          <ul className="space-y-2.5 my-4">
            {item.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-secondary leading-relaxed">
                <FaCircleCheck className="w-3.5 h-3.5 text-accent shrink-0 mt-1" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        )}

        {item.summary && (
          <p className="text-sm text-secondary leading-relaxed my-4">
            {item.summary}
          </p>
        )}

        {/* Coursework or Technologies */}
        {item.technologies && (
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border mt-4">
            {item.technologies.map((tech) => (
              <Badge key={tech} variant="default" size="sm">
                {tech}
              </Badge>
            ))}
          </div>
        )}

        {item.coursework && (
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border mt-4">
            <span className="text-xs font-semibold text-primary mr-2 self-center">Key Coursework:</span>
            {item.coursework.map((course) => (
              <Badge key={course} variant="secondary" size="sm">
                {course}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
