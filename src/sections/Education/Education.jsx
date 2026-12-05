import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Badge from '@/components/ui/Badge';
import { education, certifications } from '@/data/education';

const Education = () => (
  <section id="education" className="section-padding" aria-labelledby="education-heading">
    <Container>
      <SectionHeading
        id="Education"
        titleId="education-heading"
        title="Education & certifications"
        subtitle="Academic foundation in computer science with ongoing professional development."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          {education.map((item) => (
            <article
              key={item.id}
              className="rounded-card-lg border border-border bg-surface p-8"
            >
              <h3 className="text-xl font-semibold text-primary">{item.degree}</h3>
              <p className="mt-1 font-medium text-accent">{item.institution}</p>
              <time className="mt-1 block text-sm text-secondary">{item.period}</time>
              <p className="mt-4 text-secondary">{item.note}</p>
            </article>
          ))}
        </div>

        <div>
          <h3 className="mb-6 text-xl font-semibold text-primary">Certifications</h3>
          <ul className="space-y-4" role="list">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex items-center justify-between rounded-card-lg border border-border bg-surface p-5"
              >
                <div>
                  <p className="font-medium text-primary">{cert.title}</p>
                  <p className="text-sm text-secondary">{cert.issuer}</p>
                </div>
                <Badge variant="accent">{cert.status}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  </section>
);

export default Education;
