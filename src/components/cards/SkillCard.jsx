import React from 'react';

/**
 * Modern SkillCard Component
 * Sleek, high-density card displaying technical tags with subtle level badges.
 */
export const SkillCard = ({ category }) => {
  return (
    <div className="portfolio-card portfolio-card-hover flex flex-col h-full">
      <div className="mb-5 border-b border-gray-200/80 pb-3">
        <h3 className="text-lg font-extrabold text-gray-900">
          {category.category}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          {category.description}
        </p>
      </div>

      <div className="space-y-3 flex-grow">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gray-50/60 border border-gray-200/40 hover:bg-white hover:border-gray-300 transition-colors"
          >
            <div>
              <span className="font-semibold text-xs sm:text-sm text-gray-900 block">
                {skill.name}
              </span>
              <span className="text-[11px] text-gray-500 block">
                {skill.description}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-accent bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 shrink-0">
              {skill.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
