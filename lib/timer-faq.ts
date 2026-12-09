/** Questions of the timer page: shown on the page and in its FAQPage JSON-LD. */
export const timerFaq: Array<{ q: string; a: string }> = [
  {
    q: "Le minuteur sonne-t-il si je change d’onglet ?",
    a: "Oui, tant que l’onglet reste ouvert. La sonnerie est programmée au moment où vous lancez le minuteur : elle se déclenche à l’heure même si vous lisez autre chose, dure une minute si personne ne l’arrête, et le titre de l’onglet clignote. Sur téléphone, le système peut couper le son si l’écran se verrouille ou si vous quittez le navigateur : gardez la page à l’écran, elle empêche la mise en veille tant qu’un minuteur tourne.",
  },
  {
    q: "Peut-on lancer plusieurs minuteurs en même temps ?",
    a: "Oui, autant qu’il y a de casseroles. Donnez un nom à chacun avant de le lancer (« riz », « four », « pâte ») pour savoir lequel sonne. Chaque minuteur se met en pause, se rallonge d’une minute ou repart de zéro sans toucher aux autres.",
  },
  {
    q: "Que se passe-t-il si je recharge ou ferme la page ?",
    a: "Les minuteurs sont gardés dans votre navigateur et reprennent là où ils en étaient, le temps écoulé compris. Après un rechargement, le navigateur garde la page muette tant que vous ne l’avez pas touchée : un bandeau vous le signale, et un appui n’importe où réactive la sonnerie. Si un minuteur s’est terminé pendant que la page était fermée, il s’affiche comme terminé à la réouverture, mais il n’a pas pu sonner.",
  },
  {
    q: "Faut-il installer une application ou créer un compte ?",
    a: "Non. Le minuteur fonctionne dans le navigateur, sur téléphone comme sur ordinateur, sans inscription ni publicité. Les durées restent sur votre appareil : rien n’est envoyé à un serveur.",
  },
  {
    q: "Combien de temps pour un œuf à la coque, mollet ou dur ?",
    a: "Pour un œuf sorti du réfrigérateur et plongé dans l’eau bouillante : 3 minutes à la coque, 6 minutes mollet, 10 minutes dur. Plongez-le ensuite dans l’eau froide pour arrêter la cuisson. Les trois durées sont dans le minuteur, à lancer d’un geste.",
  },
];

/** What the timer does, for the page and the WebApplication JSON-LD. */
export const timerFeatures: Array<[string, string]> = [
  [
    "Plusieurs à la fois",
    "Un minuteur par cuisson, chacun avec son nom, en pause ou rallongé sans toucher aux autres.",
  ],
  [
    "Il vous suit",
    "Lancé ici ou dans une étape de recette, il reste en bas de l’écran sur toutes les pages du site et sonne à l’heure.",
  ],
  [
    "Il n’oublie pas",
    "Une page rechargée par mégarde ne perd rien : les comptes à rebours reprennent où ils en étaient. Touchez la page pour retrouver la sonnerie.",
  ],
  ["L’écran reste allumé", "Tant qu’un minuteur tourne sur cette page, le téléphone ne se met pas en veille."],
];
