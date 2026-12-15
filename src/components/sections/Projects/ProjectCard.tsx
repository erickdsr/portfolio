import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaRegImage } from 'react-icons/fa';
import { useCardReveal } from '../../ui/useCardReveal';
import type { Project } from './projectData';
import styles from './ProjectCard.module.css';

function ProjectCard({ project }: { project: Project }) {
  const cardReveal = useCardReveal();
  const { title, description, stack, skills, image, repositoryUrl } = project;

  return (
    <motion.article className={styles.card} {...cardReveal}>
      <div className={styles.cover}>
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        ) : (
          <FaRegImage aria-hidden="true" />
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.heading}>
          <p className={styles.stack}>{stack}</p>
          <h3>{title}</h3>
        </div>

        <p className={styles.description}>{description}</p>

        <ul className={styles.skills} role="list" aria-label="Competências">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>

        {repositoryUrl && (
          <a
            className={styles.repository}
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Repositório de ${title} (abre em nova aba)`}
          >
            Repositório <FaExternalLinkAlt aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
