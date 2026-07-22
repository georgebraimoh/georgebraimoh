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
          title="Building, Learning, Improving"
          description="I'm a frontend developer passionate about creating modern web experiences and continuously growing as a software engineer."
        />

        <div className="max-w-4xl mx-auto space-y-6 text-base md:text-lg leading-8 text-secondary">
          <p>
            Hi, I'm <span className="font-semibold text-primary">George Braimoh</span>, a
            frontend developer with a background in Computer Science and a passion for
            building clean, responsive, and user-friendly web applications. I enjoy
            turning ideas and designs into real products that people can use every day.
          </p>

          <p>
            My journey into web development started with curiosity about how websites
            work. Since then, I've dedicated my time to learning modern technologies
            like React, JavaScript, Tailwind CSS, and REST APIs while building projects
            that challenge me to become a better developer.
          </p>

          <p>
            I especially enjoy transforming Figma designs into responsive interfaces,
            writing reusable components, improving performance, and creating intuitive
            user experiences. Every project is an opportunity to write cleaner code,
            solve new problems, and learn better development practices.
          </p>

          <p>
            I'm currently focused on strengthening my frontend engineering skills while
            expanding into backend development to become a well-rounded software
            engineer. I'm always learning, building, and looking for opportunities to
            collaborate on meaningful products that make a real impact.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default About;
