import React from 'react';
import { FaLocationDot, FaArrowDown, FaFileArrowDown, FaCheck, FaCode, FaGaugeHigh, FaLayerGroup } from 'react-icons/fa6';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import SocialLinks from '../../components/ui/SocialLinks';
import Badge from '../../components/ui/Badge';
import Main from "../../assets/images/Main.jpeg";

export const Hero = () => {
  const quickStats = [
    { icon: FaCode, label: 'React 19 & ES6+', subtext: 'Modern Architecture' },
    { icon: FaGaugeHigh, label: '98+ Lighthouse', subtext: 'Ultra-Fast Performance' },
  ];

  return (
    <section className="relative py-20 md:py-28 bg-white border-b border-gray-200/80 bg-gradient-radial overflow-hidden">
      <Container>
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Main Hero Column */}
          <div className="w-full lg:w-3/5 text-left">
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50/80 text-emerald-700 border border-emerald-200/80 rounded-full text-xs font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Software Engineering Roles
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-600 border border-gray-200/80 rounded-full text-xs font-medium">
                <FaLocationDot className="w-3 h-3 text-gray-500" />
                Abuja, Nigeria
              </span>
            </div>

            {/* Candidate Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
              George Braimoh
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-accent mt-2 mb-4">
              Frontend Developer <span className="text-gray-500 font-normal text-lg sm:text-xl">• React • JavaScript • Tailwind CSS</span>
            </p>

            {/* Value Proposition */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mb-8">
              I build fast, accessible web applications with React, JavaScript, and Tailwind CSS.Turning Figma designs into production-ready interfaces, API integration, and performance optimization.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                icon={FaArrowDown}
                iconPosition="right"
                ariaLabel="View featured projects"
              >
                View Featured Work
              </Button>

              <Button
                href="/resume.pdf"
                target="_blank"
                download="George_Braimoh_Frontend_Developer_Resume.pdf"
                variant="outline"
                size="lg"
                icon={FaFileArrowDown}
                ariaLabel="Download Resume PDF"
              >
                Download CV
              </Button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-gray-200/80 max-w-xl">
              {quickStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50/80 border border-gray-200/60">
                    <div className="p-1.5 bg-accent/10 text-accent rounded-lg shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{stat.label}</div>
                      <div className="text-[10px] text-gray-500">{stat.subtext}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Profile Avatar Card */}
          <div className="w-full sm:w-72 lg:w-2/5 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer halo background glow */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-accent/20 via-blue-400/20 to-indigo-500/20 opacity-70 blur-md group-hover:opacity-100 transition duration-500" />
              
              {/* Avatar circle */}
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white">
                <img
                  src={Main}
                  alt="George Braimoh — Frontend Developer"
                  loading="eager"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating tech badge */}
              <div className="absolute -bottom-2 -left-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-200 shadow-md flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span className="text-xs font-bold text-gray-900">Web Developer</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
