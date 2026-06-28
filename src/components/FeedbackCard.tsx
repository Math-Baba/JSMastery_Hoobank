import { quotes } from '../assets'

function FeedbackCard({content, name, title, img}) {
  return (
    // Organise son contenu du haut vers le bas,
    // répartit les éléments sur toute la hauteur pour équilibrer la mise en page,
    // ajoute un grand espace intérieur, limite sa largeur pour garder une taille uniforme,
    // ajoute un espacement à droite entre les cartes, et un espace vertical pour les séparer si elles passent à la ligne.
    <div className="flex justify-between flex-col px-10 py-12 rounded-[20px] max-w-92.5 md:mr-10 sm:mr-5 mr-0 my-5 feedback-card">
      
      {/* Affiche l'icône des guillemets avec une taille fixe.
      L'image conserve ses proportions sans être déformée. */}
      <img src={quotes} alt="double_quotes" className="w-10.5 h-6.75 object-contain" />

      {/* Augmente l'espacement entre les lignes pour faciliter la lecture,
      ajoute un grand espace au-dessus et en dessous, et utilise une couleur blanche pour attirer l'attention. */}
      <p className='font-poppins font-normal text-[18px] leading-8 text-white my-10'>{content}</p>

      {/* Place la photo et les informations côte à côtesur une ligne. */}
      <div className='flex flex-row'>

        {/* Affiche la photo de profil avec une taille fixe et la transforme en avatar circulaire. */}
        <img src={img} alt={name} className='w-12 h-12 rounded-full'/>

        {/* Place le nom et le poste l'un sous l'autre et ajoute un espace entre la photo et le texte. */}
        <div className='flex flex-col ml-4'>
          <h4 className='font-poppins font-semibold text-[20px] leading-8 text-white '>{name}</h4>
          <p className='font-poppins font-normal text-[16px] leading-6 text-dimWhite'>{title}</p>
        </div>
      </div>
    </div>
  )
}

export default FeedbackCard