import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Company Info */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Renov & Vous</h3>
            <p className={styles.footerDescription}>
              Spécialiste de l'embellissement et de l'amélioration de votre
              habitat depuis 15 ans. Acteur incontournable dans les travaux de
              toitures, traitements des façades, isolation et aménagement
              extérieur.
            </p>
          </div>

          {/* Navigation */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Navigation</h4>
            <ul className={styles.footerList}>
              <li>
                <Link to="/" className={styles.footerLink}>
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className={styles.footerLink}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Contact</h4>
            <ul className={styles.footerList}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <div>
                  <p>16 rue des Valettes</p>
                  <p>45140 INGRÉ</p>
                </div>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <div>
                  <a href="tel:+33638246007" className={styles.footerLink}>
                    06 38 24 60 07
                  </a>
                  <p className={styles.contactLabel}>Service commercial</p>
                </div>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <div>
                  <a href="tel:+33781919805" className={styles.footerLink}>
                    07 81 91 98 05
                  </a>
                  <p className={styles.contactLabel}>Service technique</p>
                </div>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>✉️</span>
                <div>
                  <a
                    href="mailto:contact@renovezvous.fr"
                    className={styles.footerLink}
                  >
                    contact@renovezvous.fr
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} Renov & Vous. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
