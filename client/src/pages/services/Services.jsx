import { useState } from "react";
import styles from "./Services.module.scss";

const Services = () => {
  const imageUrl =
    "https://s0.rbk.ru/v6_top_pics/resized/590xH/media/img/7/72/756389649257727.jpg";

  const [services] = useState([
    {
      id: 1,
      title: "Rénovation de toiture",
      category: "Toiture",
      image:
        "https://www.viving.fr/wp-content/uploads/2016/12/toit-en-tuile.jpg",
      description:
        "Rénovation complète de votre toiture avec des matériaux de qualité. Nous intervenons pour la réparation, le remplacement ou la rénovation complète de votre couverture.",
      features: [
        "Réparation de fuites",
        "Remplacement de tuiles",
        "Isolation de toiture",
        "Traitement anti-mousse",
      ],
      price: "Sur devis",
    },
    {
      id: 2,
      title: "Traitement de façade",
      category: "Façade",
      image:
        "https://rhconseil-travaux.com/wp-content/uploads/2019/10/traitement-de-facade-service-rh-conseil.jpg",
      description:
        "Ravalement et traitement de votre façade pour redonner tout son éclat à votre habitation. Protection durable contre les intempéries et les agressions extérieures.",
      features: [
        "Ravalement complet",
        "Hydrofugation",
        "Peinture de façade",
        "Nettoyage haute pression",
      ],
      price: "Sur devis",
    },
    {
      id: 3,
      title: "Isolation thermique",
      category: "Isolation",
      image:
        "https://f.hubspotusercontent00.net/hubfs/7525458/Blog%20Particuliers%20-%20Images/isolation-thermique-maison.jpeg",
      description:
        "Amélioration de l'isolation de votre habitation pour réduire vos factures énergétiques et améliorer votre confort. Isolation des murs, combles et sols.",
      features: [
        "Isolation des combles",
        "Isolation des murs",
        "Isolation des sols",
        "Ventilation optimisée",
      ],
      price: "Sur devis",
    },
    {
      id: 4,
      title: "Rénovation de salle de bain",
      category: "Intérieur",
      image:
        "https://www.illico-travaux.com/wp-content/uploads/2018/01/Salle-de-bains.jpg",
      description:
        "Transformation complète de votre salle de bain avec des matériaux haut de gamme. Création d'un espace moderne, fonctionnel et esthétique.",
      features: [
        "Carrelage et faïence",
        "Plomberie complète",
        "Électricité",
        "Aménagement sur mesure",
      ],
      price: "Sur devis",
    },
    {
      id: 5,
      title: "Gouttières aluminium",
      category: "Extérieur",
      image:
        "https://www.sudalugouttiere.com/public/img/big/010A58E054A14B659FCAB4456C311A38jpeg_604a5ebcb336b.jpeg",
      description:
        "Installation et remplacement de gouttières en aluminium de qualité. Protection efficace de votre habitation contre les infiltrations d'eau.",
      features: [
        "Gouttières aluminium",
        "Pose professionnelle",
        "Entretien et réparation",
        "Diverses couleurs disponibles",
      ],
      price: "Sur devis",
    },
    {
      id: 6,
      title: "Aménagement extérieur",
      category: "Extérieur",
      image:
        "https://www.illico-travaux.com/wp-content/uploads/2019/11/AdobeStock_288511184-1280x885.jpeg",
      description:
        "Création et aménagement de vos espaces extérieurs : terrasses, allées, clôtures. Valorisation de votre patrimoine avec des matériaux durables.",
      features: [
        "Terrasses et dallages",
        "Clôtures et portails",
        "Aménagement paysager",
        "Éclairage extérieur",
      ],
      price: "Sur devis",
    },
  ]);

  const categories = [
    "Tous",
    "Toiture",
    "Façade",
    "Isolation",
    "Intérieur",
    "Extérieur",
  ];
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredServices =
    selectedCategory === "Tous"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className={styles.services}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Nos Services</h1>
          <p className={styles.subtitle}>
            Découvrez notre gamme complète de services pour l'amélioration et la
            rénovation de votre habitat
          </p>
        </header>

        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${
                selectedCategory === category ? styles.active : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredServices.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.cardImage}>
                <img src={service.image} alt={service.title} />
                <span className={styles.category}>{service.category}</span>
              </div>
              <div className={styles.cardContent}>
                <h2 className={styles.cardTitle}>{service.title}</h2>
                <p className={styles.description}>{service.description}</p>
                <div className={styles.features}>
                  <h4 className={styles.featuresTitle}>Nos prestations :</h4>
                  <ul className={styles.featuresList}>
                    {service.features.map((feature, index) => (
                      <li key={index} className={styles.featureItem}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>{service.price}</span>
                  <button className={styles.contactButton}>
                    Contactez-nous
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className={styles.noResults}>
            <p>Aucun service trouvé pour cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
