import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Section from '../../ui/Section';
import { cardRevealViewport } from '../../ui/useCardReveal';
import SkillCard from './SkillCard';
import { skillGroups } from './skillGroups';
import styles from './Skills.module.css';

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

function Skills() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <Section id="skills" label="Tecnologias" title="Competências Técnicas" className={styles.root}>
      <motion.div
        className={styles.grid}
        variants={gridVariants}
        initial={reduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={cardRevealViewport}
      >
        {skillGroups.map((group) => (
          <SkillCard key={group.category} group={group} reduceMotion={reduceMotion} />
        ))}
      </motion.div>
    </Section>
  );
}

export default Skills;
