import { clients } from '../constants'
import styles from '../style'

function Clients() {
  return (
    // Centre tout son contenu horizontalement et verticalement
    // et ajoute un espace au-dessus et en dessous pour la séparer des autres sections.
    <section className={`${styles.flexCenter} my-4`}>

      {/* Centre tous les logos,
      occupe toute la largeur disponible,
      et permet aux logos de passer automatiquement à la ligne
      lorsqu'il n'y a plus assez de place. */}
      <div className={`${styles.flexCenter} flex-wrap w-full`}>
        {clients.map((client) => (

          // Chaque logo occupe une part égale de l'espace disponible.
          // Le logo est centré dans son bloc
          // et possède une largeur minimale afin d'éviter que les logos
          // deviennent trop petits lorsque l'écran rétrécit.
          <div key={client.id} className={`flex-1 ${styles.flexCenter} sm:min-w-48 min-w-48`}>
            <img src={client.logo} alt="client" className='sm:w-48 w-25 object-contain'/>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Clients