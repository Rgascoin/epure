/** Questions of the sauce lab page: shown on the page and in its FAQPage JSON-LD. */
export const labFaq: Array<{ q: string; a: string }> = [
  {
    q: "Qu’est-ce qu’une sauce dérivée ?",
    a: "Une sauce qu’on obtient à partir d’une autre, en lui ajoutant un ou deux ingrédients. Une béchamel avec du fromage et un jaune d’œuf devient une sauce Mornay ; une mayonnaise avec des cornichons, des câpres, de l’échalote et des herbes, une sauce tartare. Qui sait faire la sauce de base sait faire toutes ses dérivées : c’est ce que le labo montre, avec les quantités.",
  },
  {
    q: "Le labo invente-t-il des recettes ?",
    a: "Non. Chaque réglage et chaque ajout est écrit à la main dans la recette de la sauce, avec sa quantité et le moment où l’incorporer. Le labo ne fait que les combiner et recalculer les quantités pour le nombre de convives. Quand un mélange n’a pas de nom classique, il le dit, plutôt que de lui en donner un faux.",
  },
  {
    q: "Quelle différence entre le réglage et les ajouts ?",
    a: "Le réglage change les proportions de la sauce elle-même : plus ou moins de roux pour une béchamel, plus ou moins d’huile pour une vinaigrette. Elle reste la même sauce, plus épaisse ou plus vive. Les ajouts apportent autre chose : un fromage, une herbe, un condiment. Ce sont eux qui en font une autre sauce.",
  },
  {
    q: "Comment garder ou partager une sauce composée dans le labo ?",
    a: "L’adresse de la page change à chaque choix : elle contient la sauce de base, le réglage, les ajouts et le nombre de convives. Copiez-la avec le bouton « Copier le lien », ou ajoutez la page à vos favoris : elle rouvrira sur la même sauce.",
  },
  {
    q: "Pourquoi certains ajouts se grisent-ils ?",
    a: "Parce qu’ils ne vont pas avec un ajout déjà choisi. La menthe remplace l’estragon d’une béarnaise, par exemple : les deux versions ne se mélangent pas. Retirez le premier ajout pour pouvoir choisir l’autre.",
  },
];

/** What the lab does, for the page and the WebApplication JSON-LD. */
export const labFeatures: Array<[string, string]> = [
  ["Une base du carnet", "Chaque sauce du labo a sa recette complète, pas à pas, avec ses minuteurs."],
  ["Un réglage", "Plus épaisse, plus vive, plus riche : les proportions changent, les quantités se recalculent."],
  ["Des ajouts", "Un fromage, une herbe, un condiment : le labo dit quand l’incorporer et ce qu’il apporte."],
  [
    "Un nom, quand il existe",
    "Mornay, tartare, Choron, ravigote : le labo nomme la sauce obtenue, et le dit quand elle n’a pas de nom.",
  ],
];
