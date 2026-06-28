import { apple, bill, google } from '../assets'
import styles, { layout } from '../style'

function Billing() {
  return (
    // Sur ordinateur : image à gauche et texte à droite.
    // Sur mobile : les éléments sont empilés mais dans l'ordre inversé,
    // ce qui permet d'afficher le texte avant l'image sans modifier le code.
    <section id='product' className={layout.sectionReverse}>

      {/* Zone réservée à l'illustration.
      Occupe environ la moitié de la largeur, centre l'image,
      ajoute les marges nécessaires selon la taille de l'écran,
      et permet de positionner des effets lumineux autour de l'image. */}
      <div className={layout.sectionImgReverse}>

        {/* L'image occupe toute la largeur et la hauteur de son conteneur.
        Elle est placée au-dessus des effets lumineux grâce au z-index. */}
        <img src={bill} alt='billing' className="w-full h-full relative z-5"/>

        {/* color gradient */}
        <div className='absolute z-3 -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient'/>
        <div className='absolute z-0 -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient'/>
      </div>

      <div className={layout.sectionInfo} >
        <h2 className={styles.heading2}>Easily control your <br className="sm:block hidden"/> billing & invoicing.</h2>
        <p className={`${styles.paragraph} max-w-117.5 mt-5`}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore, facere perferendis aliquam nisi eveniet cupiditate ullam. Nam aliquam distinctio earum voluptas sunt nihil a nostrum cupiditate, possimus, maiores similique error.</p>

        {/* Conteneur des boutons de téléchargement.
        Place les logos sur une même ligne,
        autorise un retour à la ligne si nécessaire,
        et ajoute un espace au-dessus qui est plus grand sur ordinateur. */}
        <div className='flex flex-row flex-wrap sm:mt-10 mt-6'>
          <img src={apple} alt="app_store" className='w-32 h-10.5 object-contain mr-5 cursor-pointer'/>
          <img src={google} alt="google_play" className='w-32 h-10.5 object-contain cursor-pointer'/>
        </div>
      </div>
    </section>
  )
}

export default Billing