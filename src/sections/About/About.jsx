import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import { FaFigma, FaBoxesPacking, FaPlug, FaUniversalAccess } from 'react-icons/fa6';

export const About = () => {
  const corePillars = [
    {
      icon: FaFigma,
      title: 'Figma-to-Code',
      description: 'Pixel-accurate React & Tailwind implementations from design tokens.',
    },
    {
      icon: FaBoxesPacking,
      title: 'Component Architecture',
      description: 'Modular, reusable UI primitives built for scalability.',
    },
    {
      icon: FaPlug,
      title: 'API Integration',
      description: 'Asynchronous fetch workflows, error states, and LocalStorage persistence.',
    },
    {
      icon: FaUniversalAccess,
      title: 'Performance & Accessibility',
      description: 'Semantic HTML5, WCAG 2.1 AA compliance, and Lighthouse 95+ performance.',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-surface border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Background"
          title="About Me"
          description="Frontend developer with a Computer Science degree from Federal University Dutse, specializing in React, JavaScript, and Tailwind CSS."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Story Narrative */}
          <div className="lg:col-span-5 space-y-4 text-base text-secondary leading-relaxed">
            <p>
              I build clean, user-centric web interfaces that combine performance with pixel-accurate design fidelity.
            </p>
            <p>
              Whether converting Figma wireframes into responsive React components or integrating REST APIs, I focus on clean code, accessibility, and smooth user experiences.
            </p>
          </div>

          {/* Core Technical Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white p-5 rounded-card border border-border hover:border-accent/40 transition-all duration-200 shadow-xs"
                >
                  <div className="p-2.5 bg-accent/10 text-accent rounded-lg w-fit mb-3">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-primary mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
