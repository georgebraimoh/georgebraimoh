import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import ContactItem from '@/components/cards/ContactItem';
import { profile, socialLinks } from '@/data/socials';

const contactItems = [
  {
    type: 'email',
    label: 'Email',
    value: socialLinks.emailDisplay,
    href: socialLinks.email,
  },
  {
    type: 'phone',
    label: 'Phone',
    value: socialLinks.phone,
  },
  {
    type: 'location',
    label: 'Location',
    value: profile.location,
  },
  {
    type: 'github',
    label: 'GitHub',
    value: 'github.com/georgebraimoh',
    href: socialLinks.github,
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/georgebraimoh',
    href: socialLinks.linkedin,
  },
  {
    type: 'twitter',
    label: 'Twitter / X',
    value: '@georgebraimoh',
    href: socialLinks.twitter,
  },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-surface" aria-labelledby="contact-heading">
    <Container>
      <SectionHeading
        id="Contact"
        titleId="contact-heading"
        title="Get in touch"
        subtitle="Have a project in mind or want to discuss an opportunity? I'd love to hear from you."
      />

      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xl font-semibold text-primary">
            {profile.availability}
          </p>
          <p className="mt-4 text-lg text-secondary">
            Whether you need a frontend developer for a new product, help converting designs to
            code, or API integration — I&apos;m ready to contribute.
          </p>

          <Button
            href={socialLinks.email}
            variant="primary"
            size="lg"
            className="mt-8"
            ariaLabel="Send email to George Braimoh"
          >
            Send me an email
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {contactItems.map((item) => (
            <ContactItem key={item.label} {...item} />
          ))}
        </div>
      </div>
    </Container>
  </section>
);

export default Contact;
