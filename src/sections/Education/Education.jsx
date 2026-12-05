import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { HiArrowUpRight } from 'react-icons/hi2';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import { useVisualCapabilities } from '@/hooks/useVisualCapabilities';
import { getGsap } from '@/lib/gsap';
import { education, certifications } from '@/data/education';

const Education = () => {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useVisualCapabilities();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const { gsap } = getGsap();
      const blocks = sectionRef.current.querySelectorAll('[data-edu-reveal]');
      if (!blocks.length) return;

      gsap.fromTo(
        blocks,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-padding border-b border-paper-border bg-paper-light text-primary editorial-grid-light"
      aria-labelledby="education-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="06 / Foundation"
          titleId="education-heading"
          title="Education & Certification"
          subtitle="Computer science grounding paired with verified UI/UX design training."
          tone="light"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div data-edu-reveal className="lg:col-span-7">
            {education.map((item) => (
              <article
                key={item.id}
                className="rounded-card-lg border border-primary/15 border-l-4 border-l-cobalt bg-paper p-6 transition-colors duration-300 hover:border-cobalt/50 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/15 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cobalt">
                    <span className="h-1.5 w-1.5 bg-vermilion" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-primary sm:text-3xl">
                  {item.degree}
                </h3>
                <p className="mt-1 font-mono text-sm font-medium text-primary/80">
                  {item.institution}
                </p>
                <p className="mt-4 text-base leading-relaxed text-secondary">{item.note}</p>
              </article>
            ))}
          </div>

          <div data-edu-reveal className="lg:col-span-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-secondary">
              Verified Certification
            </p>
            <ul className="divide-y divide-primary/15 border-y border-primary/15" role="list">
              {certifications.map((cert) => (
                <li key={cert.id} className="py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-bold uppercase tracking-tight text-primary">
                        {cert.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-secondary">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                    <Badge variant="accent">{cert.status}</Badge>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press mt-4 inline-flex items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-cobalt hover:text-vermilion focus-ring"
                    >
                      Verify Credential
                      <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Education;
