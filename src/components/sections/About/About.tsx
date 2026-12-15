import { motion } from 'framer-motion';
import Section from '../../ui/Section';
import { useCardReveal } from '../../ui/useCardReveal';
import styles from './About.module.css';

function About() {
  const cardReveal = useCardReveal();

  return (
    <Section id="about" label="Sobre" title="Desenvolvimento com propósito." emphasizeLabel>
      <div className={styles.grid}>
        <motion.div className={styles.description} {...cardReveal}>
          <p>
            Sou desenvolvedor Full Stack e estudante de Análise e Desenvolvimento de Sistemas,
            com foco na construção de aplicações web bem estruturadas, eficientes e de fácil manutenção.
          </p>
          <p>
            Atualmente, atuo como estagiário na CWI Software, utilizando Java,
            Spring Boot, Angular e TypeScript no desenvolvimento de aplicações.
          </p>
          <p>
            Valorizo a qualidade de código, a arquitetura de software, o desenvolvimento colaborativo e a evolução contínua como profissional.
          </p>
        </motion.div>

        <div className={styles.highlights}>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <div className={styles.highlightCardHeader}>
              <h3>Desenvolvimento Full Stack</h3>
            </div>
            <p>Desenvolvimento de aplicações web e APIs REST.</p>
          </motion.div>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <h3>Qualidade e Arquitetura</h3>
            <p>Clean code, SOLID, DRY, YAGNI e boas práticas de desenvolvimento de software.</p>
          </motion.div>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <h3>Desenvolvimento colaborativo</h3>
            <p>Versionamento de código, rituais ágeis, comunicação e trabalho em equipe.</p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

export default About;
