import { useState } from 'react'
import { close, logo, menu } from '../assets'
import { navLinks } from '../constants'

const Navbar = () => {

  // Permet de gérer l'ouverture/fermeture du menu mobile.
  // false = menu caché, true = menu affiché (React re-render automatiquement le composant quand ça change)
  const [toggle, setToggle] = useState(false)

  return (
    // Crée une barre de navigation pleine largeur,
    // avec les éléments alignés sur une seule ligne :
    // logo à gauche, menu à droite, et un espacement vertical pour respirer
    <nav className='w-full flex py-6 justify-between items-center navbar'>

        {/* Affiche le logo avec une taille fixe pour éviter qu'il se déforme */}
        <img src={logo} alt="hoobank" className='w-31 h-8'/>

        {/* Menu desktop :
        invisible sur mobile, visible à partir de "sm"
        enlève les puces, aligne les liens sur une ligne,
        et pousse le menu complètement à droite */}
        <ul className='list-none sm:flex hidden justify-end items-center flex-1'>

          {navLinks.map((nav, index) => (
            <li
              // Identifiant unique pour React afin de gérer efficacement la liste
              key={nav.id} 

              // Texte en blanc avec police personnalisée,
              // rend les éléments cliquables,
              // ajoute un espacement entre chaque lien sauf le dernier pour éviter un décalage inutile
              className={`font-poppins font-normal cursor-pointer text-4 ${index === navLinks.length - 1 ? 'mr-0' : 'mr-10'} text-white`}
            >
              <a href={`#${nav.id}`}>
                {nav.title}
              </a>
            </li>
          ))}

        </ul>

        {/* Zone du menu mobile :
          visible uniquement sur petit écran,
          et pousse l’icône complètement à droite   */}
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img 
            src={toggle ? close : menu} 
            alt='menu'
            className='w-7 h-7 object-contain'
            onClick={() => setToggle((prev) => !prev)}
            // Inverse l'état du menu à chaque clic :
            // ouvre si fermé, ferme si ouvert
          />

          {/* Menu mobile déroulant :
            apparaît uniquement quand toggle = true,
            flotte par-dessus le contenu (position absolute),
            placé en haut à droite sous la navbar,
            avec un fond dégradé et des coins arrondis pour un effet "popup" */}
          <div className={`${toggle ? 'flex' : 'hidden'} p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-35 rounded-xl sidebar`} >

            {/* Liste verticale des liens dans le menu mobile */}
            <ul className='list-none justify-end items-center flex-1 flex-col'>
              {navLinks.map((nav, index) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-normal cursor-pointer text-4 ${index === navLinks.length - 1 ? 'mr-0' : 'mb-4'} text-white`}
                  // Même style que le menu desktop,
                  // mais espacement vertical entre les éléments au lieu d’horizontal
                >
                  <a href={`#${nav.id}`}>
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
    </nav>
  )
}

export default Navbar