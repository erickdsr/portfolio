import { BuildingComplex, Circle, Download, Eye, GraduationCap, MapPin } from 'lucide-react';
import heroPortrait from '../../../assets/hero-optimized.jpg';
import sectionStyles from '../../ui/Section.module.css';
import styles from './Hero.module.css';

const profileItems = [
  { Icon: MapPin, label: 'Araripina - PE' },
  { Icon: BuildingComplex, label: 'CWI Software' },
  { Icon: GraduationCap, label: 'ADS • UNIASSELVI' },
  { Icon: Circle, label: 'Disponível para projetos freelance', markerClassName: styles.availabilityMarker },
];

function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroContent}>
        <p className={[sectionStyles.eyebrow, styles.portfolioLabel].join(' ')}>Portfólio</p>
        <h1 id="home-title">Erick Sousa</h1>
        <h2>Desenvolvedor Full Stack</h2>
        <p>
          Desenvolvo aplicações web com Java, Spring Boot e Angular, com foco em arquitetura de software,
          qualidade de código e soluções que atendam às necessidades do negócio.
        </p>

        <div className={styles.heroCta}>
          <a href={`${import.meta.env.BASE_URL}Erick_Sousa_CV.pdf`} className={[styles.button, styles.buttonPrimary].join(' ')} download>
            <Download size={16} aria-hidden="true" />
            Baixar currículo
          </a>
          <a href="#projects" className={[styles.button, styles.buttonOutline].join(' ')}>
            <Eye size={16} aria-hidden="true" />
            Ver projetos
          </a>
        </div>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.heroImage}>
          <img src={heroPortrait} alt="Erick Sousa" fetchPriority="high" />
        </div>

        <aside className={styles.heroTechPanel} aria-label="Perfil profissional">
          <div className={styles.heroTechPanelList}>
            {profileItems.map((item) => (
              <span className={styles.heroTechPanelItem} key={item.label}>
                <span className={item.markerClassName ?? styles.heroTechPanelMarker} aria-hidden="true">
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
