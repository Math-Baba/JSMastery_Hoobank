import styles from '../style'
import Button from './Button'

function CTA() {
  return (
    // Centre son contenu, ajoute des marges extérieures pour la séparer des autres sections,
    // applique des espaces intérieurs pour aérer le contenu,
    // affiche le texte et le bouton côte à côte sur ordinateur
    // mais les empile sur mobile,
    // et ajoute un fond dégradé noir avec des coins arrondis et une ombre
    // pour donner l'impression d'une carte importante.
    <section className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow`}>

      {/* Occupe tout l'espace disponible à gauche
      et organise les éléments verticalement. */}
      <div className='flex-1 flex flex-col'>
        <h2 className={styles.heading2}>Lets try our service now</h2>
        <p className={`${styles.paragraph} max-w-117.5 mt-5`}>Everything you need to accept card payments and grow your business anywhere on the planet</p>
      </div>

      {/* Centre le bouton dans son conteneur.
      Sur ordinateur, ajoute un espace à gauche pour le séparer du texte.
      Sur mobile, supprime cette marge et ajoute plutôt un espace au-dessus
      afin que le bouton reste bien placé sous le contenu. */}
      <div className={`${styles.flexCenter} sm:ml-10 ml-0 sm:mt-0 mt-10`}>
        <Button />
      </div>
    </section>
  )
}

export default CTA