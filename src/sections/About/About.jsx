import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { profile } from '@/data/socials';
import { coreSkills } from '@/data/skills';

const About = () => (
  <section id="about" className="section-padding" aria-labelledby="about-heading">
    <Container>
      <SectionHeading
        id="About"
        titleId="about-heading"
        title="Building interfaces that work for everyone"
        subtitle="A frontend developer focused on clarity, performance, and accessible user experiences."
      />

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-lg text-secondary">{profile.about}</p>

          <div>
            <h3 className="text-xl font-semibold text-primary">
              What I specialize in
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {[
                'Figma-to-code translation with pixel accuracy',
                'Component architecture and reusable UI patterns',
                'Responsive design across all device sizes',
                'REST API integration and data fetching',
                'Performance optimization and Core Web Vitals',
                'Accessibility (WCAG 2.1 AA compliance)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-secondary">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-card-lg border border-border bg-surface p-8">
          <h3 className="text-xl font-semibold text-primary">How I approach development</h3>
          <div className="mt-6 space-y-6">
            <div>
              <h4 className="font-semibold text-primary">What I enjoy building</h4>
              <p className="mt-2 text-secondary">
                Interactive web applications, design-system-driven interfaces, and API-powered
                products that feel fast and intuitive on every device.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary">My development process</h4>
              <p className="mt-2 text-secondary">
                I start with semantic HTML structure, build reusable React components, style with
                Tailwind&apos;s design tokens, test across breakpoints, and ship with performance and
                accessibility baked in from the start.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {coreSkills.slice(0, 8).map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border bg-background px-3 py-1 text-sm text-secondary"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default About;
