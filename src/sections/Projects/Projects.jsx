import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/cards/ProjectCard';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { featuredProjects } from '@/data/projects';

const Projects = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion, isMobile } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const blocks = sectionRef.current.querySelectorAll('[data-project-block]');

      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          }
        );

        if (!isMobile) {
          const media = block.querySelector('[data-project-media]');
          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: block,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        }
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion, isMobile] }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding border-b border-white/15 bg-ink text-paper editorial-grid-dark"
      aria-labelledby="projects-heading"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="02 / Selected Work"
            titleId="projects-heading"
            title="Projects & Worlds"
            subtitle="Real products, interactive music-industry worldbuilding, and design-to-code implementations."
            tone="dark"
            className="mb-0"
          />
          <p className="shrink-0 font-mono text-xs uppercase tracking-widest text-ink-muted">
            {featuredProjects.length} Selected Works
          </p>
        </div>

        <div className="space-y-8 lg:space-y-10">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
