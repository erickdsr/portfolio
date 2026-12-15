import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { cardRevealVariants } from '../../ui/useCardReveal';
import type { SkillGroup } from './skillGroups';
import styles from './Skills.module.css';

const categoryStyles: Record<SkillGroup['category'], string> = {
  backend: styles.skillsCardBackend,
  frontend: styles.skillsCardFrontend,
  database: styles.skillsCardDatabase,
  quality: styles.skillsCardQuality,
  tools: styles.skillsCardTools,
};

type SkillCardProps = {
  group: SkillGroup;
  reduceMotion: boolean;
};

function SkillCard({ group, reduceMotion }: SkillCardProps) {
  const { category, title, subtitle, skills } = group;

  return (
    <motion.article
      className={`${styles.skillsCard} ${categoryStyles[category]}`}
      variants={cardRevealVariants}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div className={styles.skillsCardHeader}>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className={styles.skillsChipGrid}>
        {skills.map(({ name, icon: Icon, color }, index) => (
          <motion.span
            key={name}
            className={styles.skillChip}
            title={name}
            whileHover={reduceMotion ? undefined : { y: -3, scale: 1.045 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            style={{ '--chip-index': index } as CSSProperties}
          >
            <Icon className={styles.skillChipIcon} color={color} aria-hidden="true" />
            <span>{name}</span>
          </motion.span>
        ))}
      </div>
    </motion.article>
  );
}

export default SkillCard;
