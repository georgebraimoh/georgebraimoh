import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import ContactItem from '../../components/cards/ContactItem';
import SocialLinks from '../../components/ui/SocialLinks';
import Button from '../../components/ui/Button';
import { contactInfo } from '../../data/socials';
import { FaEnvelope, FaPhone, FaLocationDot, FaPaperPlane } from 'react-icons/fa6';

export const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="I am actively looking for frontend and React developer roles. Feel free to reach out directly."
        />

        {/* Quick Email CTA Banner */}
        <div className="portfolio-card bg-surface border-blue-100 p-8 text-center max-w-2xl mx-auto mb-10 shadow-xs">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Interested in working together?
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Send an email or message on LinkedIn. I typically reply within 24 hours.
          </p>
          <Button
            href={`mailto:${contactInfo.email}`}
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
            title="Phone / WhatsApp"
            value={contactInfo.phone}
            href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
          />

          <ContactItem
            icon={FaLocationDot}
            title="Location"
            value={contactInfo.location}
            subtitle="Open to Remote and Relocation"
          />
        </div>

        <div className="mt-12 text-center pt-6 border-t border-border max-w-xl mx-auto">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Find Me Online
          </p>
          <SocialLinks className="justify-center" iconSize="w-5 h-5" />
        </div>
      </Container>
    </section>
  );
};

export default Contact;
