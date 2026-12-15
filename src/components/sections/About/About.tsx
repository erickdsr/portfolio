import { motion } from 'framer-motion';
import Section from '../../ui/Section';
import { useCardReveal } from '../../ui/useCardReveal';
import styles from './About.module.css';

function About() {
  const cardReveal = useCardReveal();

  return (
    <Section id="about" label="Sobre" title="Desenvolvedor com foco em soluções e resultado." emphasizeLabel>
      <div className={styles.grid}>
        <motion.div className={styles.description} {...cardReveal}>
          <p>
            Sou desenvolvedor Full Stack em formação, com foco em Java, Spring Boot, React e TypeScript. Tenho interesse em construir aplicações web bem estruturadas, com código limpo, organização em camadas, integração com banco de dados e boas práticas de desenvolvimento.
          </p>
          <p>
            Atualmente curso Análise e Desenvolvimento de Sistemas na UNIASSELVI e venho desenvolvendo projetos práticos para consolidar meus conhecimentos em Back-end, Front-end, APIs REST, autenticação, banco de dados, Docker e versionamento com Git.
          </p>
          <p>
            Busco evoluir constantemente como desenvolvedor, criando soluções que resolvam problemas reais e entreguem uma boa experiência para o usuário.
          </p>
        </motion.div>

        <div className={styles.highlights}>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <div className={styles.highlightCardHeader}>
              <strong className={styles.highlightNumber}>+3</strong>
              <h3>Projetos Desenvolvidos</h3>
            </div>
            <p>Desenvolvimento de aplicações web, APIs REST e sistemas com foco em aprendizado, organização de código e resolução de problemas reais.</p>
          </motion.div>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <h3>Qualidade & Arquitetura</h3>
            <p>Código manutenível, modelagem eficiente de bancos de dados relacionais e compromisso com boas práticas de desenvolvimento (SOLID).</p>
          </motion.div>
          <motion.div className={styles.highlightCard} {...cardReveal}>
            <h3>Full Stack</h3>
            <p>Java, Spring Boot, React, TypeScript, JavaScript, PostgreSQL, MySQL, Docker, Git e GitHub.</p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

export default About;
