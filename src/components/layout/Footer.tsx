import styles from './Footer.module.css';
function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Erick Sousa. Portfólio criado para exibir habilidades e projetos.</p>
    </footer>
  );
}

export default Footer;
