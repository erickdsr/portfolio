import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero/Hero';
import About from '../components/sections/About/About';
import Skills from '../components/sections/Skills/Skills';
import Projects from '../components/sections/Projects/Projects';
import Contact from '../components/sections/Contact/Contact';
import styles from './Home.module.css';

function Home() {
  return (
    <>
      <main className={styles.main}>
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
