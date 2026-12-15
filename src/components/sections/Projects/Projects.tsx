import Section from '../../ui/Section';
import ProjectCard from './ProjectCard';
import { projects } from './projectData';
import styles from './Projects.module.css';

function Projects() {
  return (
    <Section id="projects" label="Projetos" title="Projetos em destaque" tabIndex={-1}>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
