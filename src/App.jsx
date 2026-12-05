import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/sections/Hero/Hero';
import About from '@/sections/About/About';
import Projects from '@/sections/Projects/Projects';
import Skills from '@/sections/Skills/Skills';
import Experience from '@/sections/Experience/Experience';
import Education from '@/sections/Education/Education';
import Contact from '@/sections/Contact/Contact';

const App = () => (
  <>
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>

    <Navbar />

    <main id="main-content">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>

    <Footer />
  </>
);

export default App;
