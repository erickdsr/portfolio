import { FaGraduationCap, FaLaptopCode, FaMapMarkerAlt } from 'react-icons/fa';
import heroPortrait from '../../../assets/hero-optimized.jpg';
import sectionStyles from '../../ui/Section.module.css';
import styles from './Hero.module.css';

const profileItems = [
  { Icon: FaMapMarkerAlt, label: 'Araripina - PE' },
  { Icon: FaLaptopCode, label: 'Java • Spring Boot • React' },
  { Icon: FaGraduationCap, label: 'ADS • UNIASSELVI' },
];

function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroContent}>
        <p className={sectionStyles.eyebrow}>Portfólio</p>
        <h1 id="home-title">Erick Sousa</h1>
        <h2>Desenvolvedor Full Stack</h2>
        <p>
          Desenvolvo aplicações web modernas utilizando Java, Spring Boot e React, com foco em arquitetura
          escalável, APIs REST, autenticação JWT, bancos relacionais e interfaces responsivas.
        </p>

        <div className={styles.heroCta}>
          <a href={`${import.meta.env.BASE_URL}Erick_Sousa_CV.pdf`} className={[styles.button, styles.buttonPrimary].join(' ')} download>
            Download CV
          </a>
          <a href="#projects" className={[styles.button, styles.buttonOutline].join(' ')}>
            Ver Projetos
          </a>
        </div>

        <p className={styles.heroTechSignature} aria-label="Java, Spring Boot, React, PostgreSQL e Docker">
          <span>Java</span>
          <span aria-hidden="true">•</span>
          <span>Spring Boot</span>
          <span aria-hidden="true">•</span>
          <span>React</span>
          <span aria-hidden="true">•</span>
          <span>PostgreSQL</span>
          <span aria-hidden="true">•</span>
          <span>Docker</span>
        </p>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.heroImage}>
          <img src={heroPortrait} alt="Erick Sousa" fetchPriority="high" />
        </div>

        <aside className={styles.heroTechPanel} aria-label="Perfil profissional">
          <div className={styles.heroTechPanelList}>
            {profileItems.map((item) => (
              <span className={styles.heroTechPanelItem} key={item.label}>
                <span className={styles.heroTechPanelMarker} aria-hidden="true">
                  <item.Icon />
                </span>
                {item.label}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
