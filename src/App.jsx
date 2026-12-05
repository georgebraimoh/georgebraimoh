import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/visual';
import Hero from '@/sections/Hero/Hero';
import Practice from '@/sections/Practice/Practice';
import Projects from '@/sections/Projects/Projects';
import About from '@/sections/About/About';
import Skills from '@/sections/Skills/Skills';
import Experience from '@/sections/Experience/Experience';
import Education from '@/sections/Education/Education';
import Contact from '@/sections/Contact/Contact';

const App = () => (
  <SmoothScrollProvider>
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>

    <Navbar />

    <main id="main-content">
      <Hero />
      <Practice />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>

    <Footer />
  </SmoothScrollProvider>
);

export default App;
