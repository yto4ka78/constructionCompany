import { useState } from "react";
import styles from "./Actualites.module.scss";

const Actualites = () => {
  const imageUrl =
    "https://s0.rbk.ru/v6_top_pics/resized/590xH/media/img/7/72/756389649257727.jpg";

  const [actualites] = useState([
    {
      id: 1,
      title: "Retrouvez le stand Renov & Vous au E.Leclerc Châteaudun (28) !",
      date: "5 novembre 2025",
      category: "Événement",
      image: imageUrl,
      excerpt:
        "Venez nous rencontrer au stand Renov & Vous dans la galerie marchande du E.Leclerc de Châteaudun. Nos experts seront présents pour répondre à toutes vos questions sur la rénovation de votre habitat.",
    },
    {
      id: 2,
      title:
        "Rénovation complète de toiture à Saint-Arnoult-en-Yvelines (78) – Un chantier signé Renov & Vous",
      date: "29 octobre 2025",
      category: "Réalisation",
      image: imageUrl,
      excerpt:
        "Découvrez notre dernière réalisation : une rénovation complète de toiture dans les Yvelines. Un projet d'envergure qui témoigne de notre savoir-faire et de notre engagement envers la qualité.",
    },
    {
      id: 3,
      title:
        "Rénovation complète de salle de bain à Semoy (45) – Une réalisation haut de gamme signée Renov & Vous",
      date: "22 octobre 2025",
      category: "Réalisation",
      image: imageUrl,
      excerpt:
        "Transformation complète d'une salle de bain avec des matériaux haut de gamme. Un espace moderne et fonctionnel qui allie esthétique et confort.",
    },
    {
      id: 4,
      title:
        "Nettoyage de toiture à Rouen (76) – Intervention Renov & Vous avec pulvérisation enzymatique et contrôle par drone",
      date: "8 octobre 2025",
      category: "Intervention",
      image: imageUrl,
      excerpt:
        "Utilisation de techniques innovantes pour le nettoyage de toiture : pulvérisation enzymatique et contrôle par drone pour un résultat optimal et respectueux de l'environnement.",
    },
    {
      id: 5,
      title:
        "Ravalement de façade à Épernon (28) : une maison rénovée avec Renov & Vous",
      date: "3 octobre 2025",
      category: "Réalisation",
      image: imageUrl,
      excerpt:
        "Ravalement complet d'une façade avec des matériaux de qualité. Un nouveau souffle pour cette maison qui retrouve toute son élégance.",
    },
    {
      id: 6,
      title:
        "Rénovation de salle de bain à Saran (45) : transformation d'une baignoire en douche par Renov & Vous",
      date: "3 octobre 2025",
      category: "Réalisation",
      image: imageUrl,
      excerpt:
        "Transformation réussie d'une baignoire en douche moderne. Un projet qui améliore le confort quotidien tout en optimisant l'espace disponible.",
    },
  ]);

  const categories = ["Tous", "Événement", "Réalisation", "Intervention"];
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredActualites =
    selectedCategory === "Tous"
      ? actualites
      : actualites.filter((a) => a.category === selectedCategory);

  return (
    <div className={styles.actualites}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Nos Actualités</h1>
          <p className={styles.subtitle}>
            Découvrez nos dernières réalisations, événements et actualités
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
          {filteredActualites.map((actualite) => (
            <article key={actualite.id} className={styles.card}>
              <div className={styles.cardImage}>
                <img src={actualite.image} alt={actualite.title} />
                <span className={styles.category}>{actualite.category}</span>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.date}>{actualite.date}</span>
                <h2 className={styles.cardTitle}>{actualite.title}</h2>
                <p className={styles.excerpt}>{actualite.excerpt}</p>
                <button className={styles.readMore}>Lire la suite →</button>
              </div>
            </article>
          ))}
        </div>

        {filteredActualites.length === 0 && (
          <div className={styles.noResults}>
            <p>Aucune actualité trouvée pour cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Actualites;
