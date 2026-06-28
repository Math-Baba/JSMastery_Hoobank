const styles = {
  // Crée un conteneur responsive qui prend toute la largeur disponible,
  // mais limite sa taille maximale à 1280px sur les très grands écrans
  // afin que le contenu ne soit pas trop étiré.
  boxWidth: "xl:max-w-[1280px] w-full",

  // Utilise la police Poppins en semi-gras, du texte blanc,
  // augmente la taille sur les écrans un peu plus grands,
  // ajuste l'espacement vertical entre les lignes,
  // et occupe toute la largeur disponible.
  heading2: "font-poppins font-semibold xs:text-[48px] text-[40px] text-white xs:leading-[76.8px] leading-[66.8px] w-full",

  // Texte légèrement grisé pour réduire l'agressivité visuelle,
  // taille confortable pour la lecture,
  // et espacement important entre les lignes pour améliorer la lisibilité.
  paragraph: "font-poppins font-normal text-dimWhite text-[18px] leading-[30.8px]",

  // Place les éléments sur une ligne ou colonne Flexbox
  // et les centre parfaitement horizontalement et verticalement.
  flexCenter: "flex justify-center items-center",

  // Centre les éléments horizontalement,
  // mais les aligne en haut verticalement.
  // Souvent utilisé pour du texte à côté d'une image.
  flexStart: "flex justify-center items-start",

  // Ajoute un espace intérieur à gauche et à droite.
  // Plus l'écran est grand, plus les marges latérales augmentent
  // afin que le contenu ne colle pas aux bords.
  paddingX: "sm:px-16 px-6",

  // Ajoute un espace intérieur en haut et en bas.
  // Sur grand écran les sections respirent davantage.
  paddingY: "sm:py-16 py-6",

  // Combine des marges intérieures horizontales et verticales.
  // Sert à créer une zone de contenu bien espacée
  // quelle que soit la taille de l'écran.
  padding: "sm:px-16 px-6 sm:py-12 py-4",

  // Ajoute un espace extérieur à gauche et à droite.
  // Utilisé pour éloigner un bloc des bords de la page.
  marginX: "sm:mx-16 mx-6",

  // Ajoute un espace extérieur au-dessus et en dessous.
  // Permet de séparer visuellement les sections.
  marginY: "sm:my-16 my-6",
};

export const layout = {
  // Crée une section responsive.
  // Sur mobile : les éléments sont empilés verticalement.
  // Sur ordinateur : les éléments sont placés côte à côte.
  // Ajoute également un espacement vertical autour de la section.
  section: `flex md:flex-row flex-col ${styles.paddingY}`,

  // Même principe que section,
  // mais sur mobile l'ordre est inversé.
  // Très pratique lorsqu'on veut afficher une image avant un texte
  // sans modifier le HTML.
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY}`,

  // Conteneur d'image occupant la moitié de l'espace disponible.
  // Centre l'image dans sa zone.
  // Sur mobile ajoute un espace au-dessus pour séparer l'image du texte.
  // Sur ordinateur ajoute un espace à droite.
  // Position relative pour permettre de placer des éléments décoratifs
  // en position absolue à l'intérieur.
  sectionImgReverse: `flex-1 flex ${styles.flexCenter} md:mr-10 mr-0 md:mt-0 mt-10 relative`,

  // Même rôle que sectionImgReverse,
  // mais l'espace est placé à gauche au lieu de la droite.
  // Utilisé lorsque l'image est située à droite du texte.
  sectionImg: `flex-1 flex ${styles.flexCenter} md:ml-10 ml-0 md:mt-0 mt-10 relative`,

  // Zone de texte occupant la moitié de la section.
  // Organise le contenu verticalement (titre, paragraphe, bouton...)
  // tout en gardant les éléments alignés proprement.
  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
};

export default styles;