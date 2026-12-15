import { motion } from 'framer-motion';
import Section from '../../ui/Section';
import { useCardReveal } from '../../ui/useCardReveal';
import { projects } from './projectData';
import styles from './Projects.module.css';

function Projects() {
  const cardReveal = useCardReveal();

  return (
    <Section id="projects" label="Projetos" title="Projetos em destaque" tabIndex={-1}>
      <div className={styles.grid}>
        {projects.map((project) => (
          <motion.article className={styles.project} key={project.id} {...cardReveal}>
            <span className={styles.stack}>{project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

export default Projects;
