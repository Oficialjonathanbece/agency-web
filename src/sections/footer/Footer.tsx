import styles from "@/styles/footer/Footer.module.css";
import { SOCIAL_LINKS } from "../../constants/footer/footer";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandInfo}>
            <h2>O<span className="text-[#facc15]">FORCE</span></h2>
            <p className="text-gray-400 max-w-sm">
              Transformamos ideas en experiencias digitales de alto impacto.
            </p>
          </div>

          <nav className={styles.linksGrid}>
            {SOCIAL_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.link}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.bottomSection}>
          <p>© {currentYear} Todos los derechos reservados.</p>
          <p>Diseñado por Oforce.</p>
        </div>
      </div>
    </footer>
  );
}