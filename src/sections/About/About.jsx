import React from "react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";

export const About = () => {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-surface border-b border-border"
    >
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Building with Purpose"
          description="A quick look at my background, how I approach frontend engineering, and what I enjoy building."
        />

        <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-secondary">
          <p>
            I am <span className="font-semibold text-primary">George Braimoh</span>, a frontend developer based in Abuja, Nigeria, with a BSc in Computer Science from Federal University Dutse. I build responsive, accessible web applications using React, JavaScript, and Tailwind CSS.
          </p>

          <p>
            My sweet spot is bridging design and engineering. I take Figma wireframes and turn them into pixel accurate, production ready interfaces that feel intuitive on any screen size. Along the way, I integrate REST APIs, wire up backends with tools like Supabase, and keep code modular and easy to maintain.
          </p>

          <p>
            I care about the details that matter to users: quick load times, clear feedback on user actions, and clean layouts that work seamlessly on mobile. I am actively looking for full time frontend or React developer roles where I can build impactful products with a collaborative engineering team.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default About;
