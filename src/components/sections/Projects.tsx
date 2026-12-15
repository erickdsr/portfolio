import { motion } from 'framer-motion';
import { projects } from '../../data/projects';
import { useCardReveal } from './cardReveal';

function Projects() {
  const cardReveal = useCardReveal();

  return (
    <section id="projects" className="section" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section-heading">
        <p className="section-label">Projetos</p>
        <h2 id="projects-title">Projetos em destaque</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <motion.article className="project-card" key={project.id} {...cardReveal}>
            <span className="project-stack">{project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
