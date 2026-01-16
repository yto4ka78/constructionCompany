import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.scss";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoUrl = "https://www.youtube.com/embed/kzyWYhJZSXk";
  const imageUrl =
    "https://s0.rbk.ru/v6_top_pics/resized/590xH/media/img/7/72/756389649257727.jpg";

  const slides = [
    {
      type: "image",
      url: "https://uploads-ssl.webflow.com/62bc38e97ee419579a261cd9/63c67a932bf1850ac144a754_Ou%CC%80%20mettre%20le%20canape%CC%81%20dans%20un%20salon%20_.webp",
      title: "Excellence et Qualité",
      subtitle: "Votre partenaire de confiance pour tous vos projets",
    },
    {
      type: "image",
      url: "https://www.demeures-cote-dargent.com/wp-content/uploads/2023/06/defis-renovation-maison-scaled.jpeg",
      title: "Excellence et Qualité",
      subtitle: "Votre partenaire de confiance pour tous vos projets",
    },
    {
      type: "image",
      url: "https://f.hubspotusercontent00.net/hubfs/7525458/Blog%20Copropri%C3%A9t%C3%A9s%20-%20Images/isolation-sous-toiture-professionnel.jpeg",
      title: "Innovation et Tradition",
      subtitle: "Des solutions modernes pour un patrimoine préservé",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const services = [
    {
      id: 1,
      title: "Rénovation de toiture",
      category: "Toiture",
      image:
        "https://www.viving.fr/wp-content/uploads/2016/12/toit-en-tuile.jpg",
    },
    {
      id: 2,
      title: "Traitement de façade",
      category: "Façade",
      image:
        "https://rhconseil-travaux.com/wp-content/uploads/2019/10/traitement-de-facade-service-rh-conseil.jpg",
    },
    {
      id: 3,
      title: "Rénovation de salle de bain",
      category: "Intérieur",
      image:
        "https://www.illico-travaux.com/wp-content/uploads/2018/01/Salle-de-bains.jpg",
    },
  ];

  return (
    <div className={styles.home}>
      {/* Hero Slider */}
      <section className={styles.hero}>
        <div className={styles.slider}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`${styles.slide} ${
                index === currentSlide ? styles.active : ""
              }`}
            >
              {slide.type === "video" ? (
                <div className={styles.videoContainer}>
                  <iframe
                    src={slide.embedUrl}
                    title={slide.title}
                    className={styles.video}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    frameBorder="0"
                  />
                  <div className={styles.videoOverlay} />
                </div>
              ) : (
                <div className={styles.imageContainer}>
                  <img
                    src={slide.url}
                    alt={slide.title}
                    className={styles.image}
                  />
                  <div className={styles.imageOverlay} />
                </div>
              )}
              <div className={styles.slideContent}>
                <h1 className={styles.heroTitle}>{slide.title}</h1>
                <p className={styles.heroSubtitle}>{slide.subtitle}</p>
              </div>
            </div>
          ))}
          <button className={styles.prevButton} onClick={prevSlide}>
            ‹
          </button>
          <button className={styles.nextButton} onClick={nextSlide}>
            ›
          </button>
          <div className={styles.dots}>
            {slides.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${
                  index === currentSlide ? styles.active : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <div className={styles.aboutImage}>
              <img src={imageUrl} alt="Renov & Vous - le siège social" />
            </div>
            <div className={styles.aboutText}>
              <h2 className={styles.sectionTitle}>À propos de nous</h2>
              <p>
                Avec ses 15 ans d'expérience, Renov&Vous est spécialiste dans
                l'embellissement et l'amélioration de vos maisons.
              </p>
              <p>
                Acteur incontournable dans les travaux de toitures, traitements
                des façades, isolation, dessous de toit, gouttières aluminium,
                chauffage, aménagement extérieur.
              </p>
              <p className={styles.highlight}>
                <strong>
                  Nous nous engageons à vous livrer un chantier de qualité
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.actualites}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nos Services</h2>
          <div className={styles.actualitesGrid}>
            {services.map((service) => (
              <article key={service.id} className={styles.actualiteCard}>
                <div className={styles.actualiteImage}>
                  <img src={service.image} alt={service.title} />
                </div>
                <div className={styles.actualiteContent}>
                  <span className={styles.actualiteDate}>
                    {service.category}
                  </span>
                  <h3 className={styles.actualiteTitle}>{service.title}</h3>
                  <Link to="/services" className={styles.readMore}>
                    En savoir plus →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.actualitesLink}>
            <Link to="/services" className={styles.viewAll}>
              Voir tous nos services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
