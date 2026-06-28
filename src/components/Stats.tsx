import { stats } from '../constants'
import styles from '../style';

function Stats() {
  return (
    // Centre son contenu dans la page,
    // affiche les statistiques sur une même ligne,
    // autorise le retour à la ligne si l'écran devient trop petit,
    // ajoute un espace sous la section pour la séparer du contenu suivant,
    // et une petite marge tout autour.
    <section className={`${styles.flexCenter} flex-row flex-wrap sm:mb-20 mb-6 m-3`}>

      {/* Parcourt chaque statistique du tableau stats */}
      {stats.map((stat) => (

        // Chaque statistique occupe une part égale de l'espace disponible.
        // Le nombre et son libellé sont affichés sur la même ligne,
        // alignés verticalement au centre,
        // et positionnés à gauche de leur zone.
        <div key={stat.id} className={`flex-1 flex justify-start items-center`}>

          {/* Affiche la valeur principale de la statistique.
          Utilise une grande taille de texte, une police semi-grasse,
          et une couleur blanche pour attirer immédiatement l'attention. */}
          <h4 className='font-poppins font-semibold xs:text-[40px] text-[30px] xs:leading-13.25 leading-10.75 text-white'>{stat.value}</h4>

          {/* Affiche le descriptif de la statistique.
          Utilise un dégradé de couleur pour le mettre en valeur,
          transforme automatiquement le texte en majuscules,
          et ajoute un espace entre le nombre et le texte. */}
          <p className='font-poppins font-normal xs:text-[15px] text-[30px] xs:leading-6.5 leading-5.25 text-gradient uppercase ml-3'>{stat.title}</p>
        </div>
      ))}
    </section>
  );
};

export default Stats