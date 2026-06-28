import styles from "../style";
import { discount, robot } from "../assets";
import GetStarted from "./GetStarted";

const Hero = () => {
  return (
    // Section principale du Hero.
    // Sur mobile les éléments sont empilés verticalement (texte puis image),
    // sur ordinateur ils sont placés côte à côte.
    // Ajoute également de l'espace au-dessus et en dessous de la section.
    <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>

      {/* Colonne de gauche contenant tout le contenu textuel.
      Occupe environ la moitié de la largeur disponible.
      Organise les éléments du haut vers le bas.
      Ajoute des marges intérieures horizontales adaptées à la taille de l'écran. */}
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>

        {/* Petit bandeau promotionnel. Place l'icône et le texte sur la même ligne,
        les aligne verticalement, ajoute un fond dégradé,
        des espaces intérieurs, des coins arrondis,
        et un petit espace sous le bandeau. */}
        <div className="flex flex-row items-center py-1.5 px-4 bg-discount-gradient rounded-[10px] mb-2">
          <img src={discount} alt="discount" className="w-8 h-8" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">20%</span> Discount For{" "}
            <span className="text-white">1 Month</span> Account
          </p>
        </div>

        {/* Les deux éléments sont placés aux extrémités de la ligne. */}
        <div className="flex flex-row justify-between items-center w-full">

          {/* Titre principal très imposant.
          Devient plus grand sur les écrans larges.
          Occupe tout l'espace disponible afin de repousser le bouton à droite. */}
          <h1 className="flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100.8px] leading-18.75">
            The Next <br className="sm:block hidden" />{" "} 
            <span className="text-gradient">Generation</span>{" "}
          </h1>

          {/* Affiche le bouton GetStarted uniquement sur les écrans moyens et grands.
          Cache complètement le bouton sur mobile.
          Ajoute un petit espace à droite du titre. */}
          <div className="ss:flex hidden md:mr-4 mr-0">
            <GetStarted />
          </div>
        </div>

        <h1 className="font-poppins font-semibold ss:text-[68px] text-[52px] text-white ss:leading-[100.8px] leading-18.75 w-full">
          Payment Method.
        </h1>

        {/* Largeur limitée pour éviter que les lignes deviennent trop longues.
        Ajoute un espace au-dessus afin de séparer le texte du titre. */}
        <p className={`${styles.paragraph} max-w-117.5 mt-5`}>
          Our team of experts uses a methodology to identify the credit cards
          most likely to fit your needs. We examine annual percentage rates,
          annual fees.
        </p>
      </div>

      {/* Colonne de droite 
      Centre l'image horizontalement et verticalement.
      Ajoute de l'espace autour sur mobile.
      Position relative pour permettre aux effets lumineux de se positionner par-dessus l'image. */}
      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>

        {/* L'image remplit entièrement sa colonne.
        z-5 la place au-dessus des effets lumineux. */}
        <img src={robot} alt="billing" className="w-full h-full relative z-5" />

        {/* gradient start */}
        <div className="absolute z-0 w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-1 w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-1 w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
        {/* gradient end */}
      </div>

      {/* Deuxième bouton GetStarted.
      Celui-ci est affiché uniquement sur mobile.
      Il remplace celui caché dans le titre afin d'améliorer l'ergonomie. */}
      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;