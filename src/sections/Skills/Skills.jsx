import React from "react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa6";

import {
  SiTailwindcss,
  SiVite,
  SiSupabase,
  SiNetlify,
  SiVercel,
} from "react-icons/si";

const skills = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", icon: FaGithub, color: "#181717" },
  { name: "Figma", icon: FaFigma, color: "#F24E1E" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Vercel", icon: SiVercel, color: "#000000" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-surface border-b border-border"
    >
      <Container>
        <SectionHeading
          eyebrow="Core Stack"
          title="Technologies I Work With"
          description="Technologies and developer tools I use daily to build, test, and ship responsive web applications."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-10">
          {skills.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center hover:border-accent transition-all duration-300 hover:-translate-y-1 shadow-2xs"
            >
              <Icon
                size={40}
                style={{ color }}
                className="mb-3"
              />

              <span className="text-sm font-semibold text-gray-800 text-center">
                {name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
