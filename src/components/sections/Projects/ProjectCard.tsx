import { motion } from 'framer-motion';
import { ExternalLink, Image } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useCardReveal } from '../../ui/useCardReveal';
import type { Project } from './projectData';
import styles from './ProjectCard.module.css';

function ProjectCard({ project }: { project: Project }) {
  const cardReveal = useCardReveal();
  const { title, description, stack, skills, image, repositories = [] } = project;

  return (
    <motion.article className={styles.card} {...cardReveal}>
      <div className={styles.cover}>
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        ) : (
          <Image aria-hidden="true" />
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

        {repositories.length > 0 && (
          <div className={styles.repositories}>
            {repositories.map(({ label, url }) => (
              <a
                key={url}
                className={styles.repository}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} de ${title} (abre em nova aba)`}
              >
                <FaGithub aria-hidden="true" />
                {label}
                <ExternalLink aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
