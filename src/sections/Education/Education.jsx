import React from 'react';
import Container from '../../components/ui/Container';
import SectionHeading from '../../components/ui/SectionHeading';
import TimelineItem from '../../components/cards/TimelineItem';
import Badge from '../../components/ui/Badge';
import { educationData, certificationsData } from '../../data/education';
import { FaGraduationCap, FaCertificate, FaArrowUpRightFromSquare } from 'react-icons/fa6';

export const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-surface border-b border-border">
      <Container>
        <SectionHeading
          eyebrow="Academic Background"
          title="Education & Credentials"
          description="Formal computer science education background and continuous technical certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Degree Information */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <FaGraduationCap className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold text-primary">University Degree</h3>
            </div>
            
            <TimelineItem item={educationData} isLast={true} />
          </div>

          {/* Certifications Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <FaCertificate className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold text-primary">Professional Certifications</h3>
            </div>

            <div className="space-y-4">
              {certificationsData.map((cert) => (
                <div
                  key={cert.title}
                  className="portfolio-card portfolio-card-hover flex flex-col justify-between gap-3 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-base font-bold text-primary">
                        {cert.title}
                      </h4>
                      <Badge variant="accent" size="sm">
                        {cert.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-secondary">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors mt-1"
                  >
                    <span>Verify Credential</span>
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Education;
