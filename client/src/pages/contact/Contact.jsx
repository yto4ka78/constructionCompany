import styles from "./Contact.module.scss";

const Contact = () => {
  // SVG Icons
  const LocationIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
        fill="currentColor"
      />
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
        fill="currentColor"
      />
    </svg>
  );

  const EmailIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
        fill="currentColor"
      />
    </svg>
  );

  const ClockIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"
        fill="currentColor"
      />
    </svg>
  );

  const ChatIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"
        fill="currentColor"
      />
    </svg>
  );

  const DocumentIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"
        fill="currentColor"
      />
    </svg>
  );

  const LightningIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path d="M7 2v11h3v9l7-12h-4l4-8z" fill="currentColor" />
    </svg>
  );

  const CheckIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.svgIcon}
    >
      <path
        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
        fill="currentColor"
      />
    </svg>
  );

  return (
    <div className={styles.contact}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Contactez-nous</h1>
          <p className={styles.subtitle}>
            Nous sommes là pour répondre à toutes vos questions et vous
            accompagner dans vos projets de rénovation
          </p>
        </header>

        <div className={styles.content}>
          <section className={styles.contactInfo}>
            <div className={styles.infoGrid}>
              <article className={styles.infoCard}>
                <div className={styles.infoHeader}>
                  <div className={styles.infoIcon}>
                    <LocationIcon />
                  </div>
                  <h3 className={styles.infoTitle}>Adresse</h3>
                </div>
                <div className={styles.infoContent}>
                  <address className={styles.infoText}>
                    16 rue des Valettes
                    <br />
                    45140 INGRÉ
                    <br />
                    France
                  </address>
                  <a
                    href="https://maps.google.com/?q=16+rue+des+Valettes+45140+INGRÉ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapLink}
                  >
                    Voir sur la carte →
                  </a>
                </div>
              </article>

              <article className={styles.infoCard}>
                <div className={styles.infoHeader}>
                  <div className={styles.infoIcon}>
                    <PhoneIcon />
                  </div>
                  <h3 className={styles.infoTitle}>Téléphone</h3>
                </div>
                <div className={styles.infoContent}>
                  <div className={styles.phoneItem}>
                    <span className={styles.phoneLabel}>
                      Service commercial
                    </span>
                    <a href="tel:+33638246007" className={styles.infoLink}>
                      06 38 24 60 07
                    </a>
                  </div>
                  <div className={styles.phoneItem}>
                    <span className={styles.phoneLabel}>Service technique</span>
                    <a href="tel:+33781919805" className={styles.infoLink}>
                      07 81 91 98 05
                    </a>
                  </div>
                  <p className={styles.phoneNote}>
                    Du lundi au vendredi, 8h - 18h
                  </p>
                </div>
              </article>

              <article className={styles.infoCard}>
                <div className={styles.infoHeader}>
                  <div className={styles.infoIcon}>
                    <EmailIcon />
                  </div>
                  <h3 className={styles.infoTitle}>Email</h3>
                </div>
                <div className={styles.infoContent}>
                  <a
                    href="mailto:contact@renovezvous.fr"
                    className={styles.infoLink}
                  >
                    contact@renovezvous.fr
                  </a>
                  <p className={styles.emailNote}>
                    Réponse sous 24-48h ouvrées
                  </p>
                </div>
              </article>

              <article className={styles.infoCard}>
                <div className={styles.infoHeader}>
                  <div className={styles.infoIcon}>
                    <ClockIcon />
                  </div>
                  <h3 className={styles.infoTitle}>Horaires</h3>
                </div>
                <div className={styles.infoContent}>
                  <div className={styles.hoursList}>
                    <div className={styles.hoursItem}>
                      <span className={styles.hoursDay}>Lundi - Vendredi</span>
                      <span className={styles.hoursTime}>8h00 - 18h00</span>
                    </div>
                    <div className={styles.hoursItem}>
                      <span className={styles.hoursDay}>Samedi</span>
                      <span className={styles.hoursTime}>9h00 - 12h00</span>
                    </div>
                    <div className={styles.hoursItem}>
                      <span className={styles.hoursDay}>Dimanche</span>
                      <span className={styles.hoursTime}>Fermé</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className={styles.additionalInfo}>
            <div className={styles.aboutSection}>
              <h2 className={styles.sectionTitle}>Pourquoi nous contacter ?</h2>
              <div className={styles.featuresGrid}>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>
                    <ChatIcon />
                  </div>
                  <h4 className={styles.featureTitle}>Conseil personnalisé</h4>
                  <p className={styles.featureText}>
                    Nos experts vous accompagnent dans votre projet de
                    rénovation avec des conseils adaptés à vos besoins.
                  </p>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>
                    <DocumentIcon />
                  </div>
                  <h4 className={styles.featureTitle}>Devis gratuit</h4>
                  <p className={styles.featureText}>
                    Obtenez un devis détaillé et gratuit pour tous vos projets
                    de rénovation et d'amélioration de l'habitat.
                  </p>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>
                    <LightningIcon />
                  </div>
                  <h4 className={styles.featureTitle}>Réactivité</h4>
                  <p className={styles.featureText}>
                    Intervention rapide et efficace pour répondre à vos urgences
                    et besoins immédiats.
                  </p>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>
                    <CheckIcon />
                  </div>
                  <h4 className={styles.featureTitle}>15 ans d'expérience</h4>
                  <p className={styles.featureText}>
                    Une expertise reconnue dans tous les domaines de la
                    rénovation et de l'amélioration de l'habitat.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
