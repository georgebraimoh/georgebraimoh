import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import ContactItem from '../../components/cards/ContactItem';
import Button from '../../components/ui/Button';
import SocialLinks from '../../components/ui/SocialLinks';
import { contactInfo } from '../../data/socials';
import { FaEnvelope, FaPhone, FaLocationDot, FaPaperPlane } from 'react-icons/fa6';

export const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="Open for frontend, React, and web engineering roles. Feel free to reach out directly."
        />

        {/* CTA Banner */}
        <div className="portfolio-card bg-surface border-accent/20 p-8 sm:p-10 mb-10 text-center max-w-3xl mx-auto shadow-xs">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent font-semibold text-xs rounded-badge uppercase tracking-wider mb-3">
            Open for Opportunities
          </span>
          
          <h3 className="text-2xl font-bold text-primary mb-3">
            Frontend & React Developer Roles
          </h3>
          
          <p className="text-sm text-secondary max-w-lg mx-auto mb-6 leading-relaxed">
            Available for full-time roles in Abuja, hybrid arrangements, or remote engineering opportunities.
          </p>

          <Button
            href={`mailto:${contactInfo.email}?subject=Frontend%20Developer%20Opportunity`}
            variant="primary"
            size="md"
            icon={FaPaperPlane}
            ariaLabel="Send email to George Braimoh"
          >
            Email Me ({contactInfo.email})
          </Button>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <ContactItem
            icon={FaEnvelope}
            title="Email"
            value={contactInfo.email}
            href={`mailto:${contactInfo.email}`}
          />

          <ContactItem
            icon={FaPhone}
            title="Phone"
            value={contactInfo.phone}
            href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
          />

          <ContactItem
            icon={FaLocationDot}
            title="Location"
            value={contactInfo.location}
            subtitle="Open to Remote & Relocation"
          />
        </div>

        <div className="mt-12 text-center pt-6 border-t border-border max-w-xl mx-auto">
          <SocialLinks className="justify-center" iconSize="w-5 h-5" />
        </div>
      </Container>
    </section>
  );
};

export default Contact;
