import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Section from '../../ui/Section';
import { useCardReveal } from '../../ui/useCardReveal';
import styles from './Contact.module.css';

const contactLinks = [
  {
    href: 'mailto:erick.s0usa@outlook.com',
    Icon: Mail,
    label: 'E-mail',
    action: 'Enviar e-mail',
    external: false,
  },
  {
    href: 'https://www.linkedin.com/in/erickdsr/',
    Icon: FaLinkedin,
    label: 'LinkedIn',
    action: 'Vamos nos conectar',
    external: true,
  },
  {
    href: 'https://github.com/erickdsr',
    Icon: FaGithub,
    label: 'GitHub',
    action: 'Explorar repositórios',
    external: true,
  },
];

function Contact() {
  const cardReveal = useCardReveal();

  return (
    <Section
      id="contact"
      label="Contato"
      title="Conectar, colaborar e construir."
      className={styles.root}
      emphasizeLabel
    >
      <p className={styles.intro}>
        Estou aberto a novas oportunidades, projetos freelancer ou apenas para
        trocar uma ideia sobre tecnologia. Entre em contato por onde preferir!
      </p>

      <div className={styles.grid}>
        {contactLinks.map(({ href, Icon, label, action, external }) => (
          <motion.a
            key={href}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className={styles.contact}
            {...cardReveal}
          >
            <span className={styles.contactCardTitle}>
              <Icon aria-hidden="true" />
              {label}
            </span>
            <strong>{action}</strong>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

export default Contact;
