import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';

function Home() {
  const { hash, key } = useLocation();

  useEffect(() => {
    const section = document.getElementById(hash.slice(1));
    const heading = section?.querySelector('h1, h2');
    if (!section || !(heading instanceof HTMLElement)) return;

    const frame = window.requestAnimationFrame(() => {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      section.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <>
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default Home;
