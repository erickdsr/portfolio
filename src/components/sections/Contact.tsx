import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { useCardReveal } from './cardReveal';

function Contact() {
  const cardReveal = useCardReveal();

  return (
    <section id="contact" className="contact-section section">
      <div className="section-heading">
        <p className="section-label">Contato</p>
        <h2>Conectar, colaborar e construir.</h2>
      </div>

      <p className="section-copy">
        Estou aberto a novas oportunidades, projetos freelancer ou apenas para
        trocar uma ideia sobre tecnologia. Entre em contato por onde preferir!
      </p>

      <div className="contact-grid">
        <motion.a href="mailto:erick.s0usa@outlook.com" className="contact-card" {...cardReveal}>
          <span className="contact-card-title">
            <FaEnvelope aria-hidden="true" />
            E-mail
          </span>
          <strong>Enviar e-mail</strong>
        </motion.a>
        <motion.a
          href="https://www.linkedin.com/in/erickdsr/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
          {...cardReveal}
        >
          <span className="contact-card-title">
            <FaLinkedin aria-hidden="true" />
            LinkedIn
          </span>
          <strong>Vamos nos conectar</strong>
        </motion.a>
        <motion.a
          href="https://github.com/erickdsr"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
          {...cardReveal}
        >
          <span className="contact-card-title">
            <FaGithub aria-hidden="true" />
            GitHub
          </span>
          <strong>Explorar repositórios</strong>
        </motion.a>
      </div>
    </section>
  );
}

export default Contact;
