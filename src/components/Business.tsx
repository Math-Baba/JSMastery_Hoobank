import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";

const FeatureCard = ({ icon, title, content, index }) => (
  // Place l'icône et le texte sur une même ligne,
  // ajoute de l'espace intérieur pour aérer le contenu,
  // arrondit les coins pour un aspect moderne,
  // et ajoute un espace sous la carte sauf pour la dernière.
  <div className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? "mb-6" : "mb-0"} feature-card`}>

    {/* Conteneur circulaire de l'icône.
    Crée un cercle bleu,
    centre parfaitement l'image à l'intérieur,
    et lui donne une taille fixe afin que toutes les cartes restent cohérentes. */}
    <div className={`w-16 h-16 rounded-full ${styles.flexCenter} bg-dimBlue`}>
      <img src={icon} alt="star" className="w-[50%] h-[50%] object-contain" />
    </div>

    {/* Occupe tout l'espace restant à droite de l'icône,
    organise les textes verticalement,
    et ajoute un espace entre l'icône et le texte. */}
    <div className="flex-1 flex flex-col ml-3">
      <h4 className="font-poppins font-semibold text-white text-[18px] leading-[23.4px] mb-1">
        {title}
      </h4>
      <p className="font-poppins font-normal text-dimWhite text-[16px] leading-6">
        {content}
      </p>
    </div>
  </div>
);

const Business = () =>  (
  // Sur mobile : texte puis cartes empilés verticalement.
  // Sur ordinateur : texte à gauche et cartes à droite.
  <section id="features" className={layout.section}>

    {/* Colonne de gauche.
    Contient le titre, la description et le bouton.
    Occupe environ la moitié de l'espace disponible. */}
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        You do the business, <br className="sm:block hidden" /> we’ll handle
        the money.
      </h2>
      <p className={`${styles.paragraph} max-w-117.5 mt-5`}>
        With the right credit card, you can improve your financial life by
        building credit, earning rewards and saving money. But with hundreds
        of credit cards on the market.
      </p>

      <Button styles={`mt-10`} />
    </div>

    {/* Colonne de droite.
    Contient toutes les cartes de fonctionnalités.
    Les cartes sont empilées verticalement.
    Cette colonne occupe environ la moitié de la largeur disponible. */}
    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
);

export default Business;