import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t cote-de-boeuf
 */
export default defineRecipe({
  slug: "cote-de-boeuf",
  title: "Côte de bœuf",
  seoTitle: "Côte de bœuf : cuisson inversée et température à cœur",
  tagline: "Le four d’abord, la poêle ensuite.",
  description:
    "Côte de bœuf pour 4 en cuisson inversée : four à 120 °C jusqu’à 48 °C à cœur, puis 4 minutes de poêle brûlante. Saignante d’un bord à l’autre. 2 h 10.",
  summary:
    "Pour 4 personnes, salez une côte de bœuf de 1,3 kg et de 5 cm d’épaisseur 45 minutes à l’avance. Enfournez-la à 120 °C, 50 à 65 minutes, jusqu’à 48 °C à cœur, laissez-la reposer 10 minutes, puis saisissez-la 4 minutes en tout dans une poêle fumante. Elle arrive à table entre 52 et 54 °C, saignante. Comptez 2 h 10, dont 10 minutes de travail.",
  intro: [
    "Une côte de bœuf, c’est une grosse pièce avec son os, à partager. Elle coûte cher et intimide, parce que la méthode classique donne souvent un bord gris et trop cuit autour d’un cœur froid.",
    "La cuisson inversée règle ce problème. On commence par un four doux, qui amène toute l’épaisseur à la même température, et on finit par une poêle brûlante, juste pour la croûte. La viande est rosée presque d’un bord à l’autre.",
    "Il faut un thermomètre à sonde. Le temps dépend de l’épaisseur, du four, de l’os : aucune minute ne remplace un chiffre lu au centre.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "côte de bœuf",
    "cuisson côte de bœuf",
    "côte de bœuf au four",
    "côte de bœuf cuisson inversée",
    "température à cœur côte de bœuf",
    "côte de bœuf à la poêle",
    "côte de bœuf saignante",
    "côte de bœuf au barbecue",
    "côte de bœuf pour 4 personnes",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 65, rest: 55 },
  difficulty: "Intermédiaire",
  cost: "€€€",
  season: ["Toute l’année"],
  tags: ["barbecue", "fete-des-peres"],
  equipment: [
    "thermomètre à sonde",
    "grille posée sur une plaque à rebord",
    "grande poêle en fonte ou en acier de 30 cm",
    "pince de cuisine",
    "planche à rigole",
  ],
  ingredients: [
    {
      items: [
        {
          qty: 1.3,
          unit: "kg",
          name: "côte de bœuf",
          note: "une seule pièce avec l’os, 5 cm d’épaisseur",
          step: 0.1,
        },
        { qty: 2, unit: "cac", name: "gros sel", step: 0.5 },
        { qty: 1, unit: "cas", name: "huile de tournesol", step: 0.5 },
        { qty: 30, unit: "g", name: "beurre doux", step: 5 },
        { qty: 3, unit: "gousse", name: "ail", note: "écrasées, avec leur peau", step: 1 },
        { qty: 3, unit: "brin", name: "thym", step: 1 },
        { qty: 6, unit: "tour", name: "poivre", step: 1 },
        { name: "fleur de sel", note: "pour servir" },
      ],
    },
  ],
  method: [
    {
      title: "Le four doux",
      steps: [
        {
          title: "Sécher et saler",
          text: "Épongez la côte sur toutes ses faces avec du papier absorbant. Frottez-la de gros sel, posez-la sur la grille et laissez-la 45 minutes à température ambiante. Le sel fait d’abord perler un peu de jus, puis la viande le réabsorbe.",
          timer: { minutes: 45, label: "Sel sur la viande" },
          tip: "Vous pouvez la saler la veille et la laisser à découvert au réfrigérateur : la surface sèche mieux et la croûte y gagne.",
        },
        {
          title: "Préchauffer le four",
          text: "Un quart d’heure avant la fin, préchauffez le four à 120 °C, chaleur statique. Piquez la sonde par le côté, au centre de la partie la plus épaisse, sans toucher l’os : il fausserait la mesure.",
        },
        {
          title: "Cuire au four doux",
          text: "Enfournez à mi-hauteur, 50 à 65 minutes, jusqu’à 48 °C à cœur pour une viande saignante. Commencez à vérifier à 50 minutes. Pour une cuisson à point, attendez 53 °C. À ce stade, la côte est grisâtre et peu engageante, c’est normal.",
          timer: { minutes: 50, label: "Premier contrôle à la sonde" },
        },
        {
          title: "Laisser reposer",
          text: "Sortez la côte et laissez-la 10 minutes sur sa grille, sans la couvrir. Épongez la surface si elle est humide. Pendant ce temps, ouvrez la fenêtre et sortez le beurre, l’ail et le thym.",
          timer: { minutes: 10, label: "Repos avant la poêle" },
        },
      ],
    },
    {
      title: "La croûte",
      steps: [
        {
          title: "Chauffer la poêle",
          text: "Faites chauffer la poêle à feu vif 3 à 4 minutes, à sec, puis ajoutez l’huile. Elle doit fumer légèrement.",
          timer: { minutes: 4, label: "Chauffe de la poêle" },
        },
        {
          title: "Saisir partout",
          text: "Posez la côte et saisissez-la 4 minutes en tout, en la retournant toutes les 30 secondes et en dressant la bande de gras contre la poêle. Elle est prête quand une croûte brune la couvre entièrement.",
          timer: { minutes: 4, label: "Saisie, toutes faces" },
          tip: "Retourner souvent garde le bord fin : la chaleur n’a pas le temps d’entrer d’un côté pendant que l’autre dore.",
        },
        {
          title: "Arroser au beurre",
          text: "Baissez à feu moyen. Ajoutez le beurre, l’ail et le thym, inclinez la poêle et arrosez la viande quelques instants avec le beurre mousseux. Vérifiez la sonde : 52 à 54 °C pour saignant, 57 à 60 °C pour à point.",
        },
        {
          title: "Trancher et servir",
          text: "Posez la côte sur la planche. Détachez l’os en le longeant, puis coupez des tranches de 1,5 cm en travers des fibres. Poivrez, ajoutez la fleur de sel et servez tout de suite sur des assiettes chaudes, avec le jus de la planche.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi commencer par le four",
      text: "Dans une poêle, la surface est à plus de 150 °C et le centre à peine tiède : entre les deux, une large bande grise trop cuite. À 120 °C, la chaleur entre lentement et l’écart reste faible. Presque toute l’épaisseur arrive à la bonne cuisson en même temps.",
    },
    {
      title: "Une surface sèche brunit vite",
      text: "La réaction de Maillard, qui donne la croûte et son goût, ne démarre bien qu’une fois l’eau de surface évaporée. Le passage au four a déjà séché la viande. La poêle n’a donc plus besoin que de quelques minutes, et le cœur ne bouge presque pas.",
    },
    {
      title: "Ce que disent les degrés",
      text: "Vers 50 °C, la myosine, une protéine du muscle, commence à se resserrer : la viande devient ferme et juteuse. Au-delà de 60 à 65 °C, d’autres protéines se contractent et chassent le jus. La couleur passe du rouge au rosé, puis au gris.",
    },
  ],
  tips: [
    "Demandez au boucher une côte maturée, bien persillée, et de 5 cm au moins. Plus fine, elle se cuit directement à la poêle.",
    "Comptez 300 à 350 g par personne, os compris. L’os pèse environ un cinquième du poids.",
    "Si les invités sont en retard, laissez la côte dans le four éteint et entrouvert après la première cuisson, une vingtaine de minutes, sonde en place. Saisissez-la à leur arrivée.",
    "Servez-la avec une béarnaise ou une sauce au poivre, et des frites : elle n’a pas besoin de plus.",
  ],
  mistakes: [
    "Se fier au temps sans sonde : selon le four et l’os, l’écart peut dépasser un quart d’heure. Un thermomètre coûte bien moins cher que la viande.",
    "Un four trop chaud : à 180 °C, le bord cuit deux fois plus vite que le cœur, et la cuisson inversée perd son intérêt.",
    "Saisir une viande humide : elle siffle, rend de la vapeur et reste grise. Épongez-la juste avant la poêle.",
    "Piquer la sonde contre l’os ou dans le gras : le chiffre est faux. Visez le centre de la noix, par le côté.",
    "La poêler trop longtemps pour foncer la croûte : le cœur grimpe vite. Arrêtez-vous à 54 °C, même si un coin est plus clair.",
  ],
  variations: [
    {
      title: "Au barbecue",
      text: "Poussez les braises d’un côté. Cuisez la côte à l’opposé, couvercle fermé, vers 120 °C, jusqu’à 48 °C à cœur. Finissez au-dessus des braises vives, 1 à 2 minutes par face, sans laisser le gras s’enflammer.",
    },
    {
      title: "Tout à la poêle",
      text: "Pour une côte de 3 à 4 cm, saisissez-la 2 minutes par face à feu vif, puis poursuivez à feu moyen en la retournant chaque minute, jusqu’à 50 °C à cœur. Laissez-la reposer 10 minutes avant de trancher.",
    },
    {
      title: "Bleue ou à point",
      text: "Pour une viande bleue, sortez-la du four à 43 °C et visez 48 °C après la poêle. Pour une viande à point, sortez-la à 53 °C et visez 57 à 60 °C.",
    },
  ],
  storage:
    "Les restes se gardent 2 jours au réfrigérateur, en boîte fermée, rangés dans les deux heures qui suivent le repas. Mangez-les froids, tranchés fin, en salade ou en sandwich : réchauffée, la viande passe vite au gris. Vous pouvez aussi les passer quelques secondes dans une poêle très chaude.",
  pairing: "Un rouge charpenté : saint-julien, madiran ou cornas, ouvert une heure avant.",
  faq: [
    {
      q: "Quelle température à cœur pour une côte de bœuf ?",
      a: "48 °C pour bleue, 52 à 54 °C pour saignante, 57 à 60 °C pour à point, au moment de servir. En cuisson inversée, sortez-la du four 4 à 6 degrés plus tôt : la poêle fait le reste.",
    },
    {
      q: "Combien de temps cuire une côte de bœuf au four ?",
      a: "50 à 65 minutes à 120 °C pour une pièce de 1,3 kg et de 5 cm d’épaisseur, puis 4 minutes de poêle. C’est l’épaisseur qui compte, plus que le poids. Fiez-vous à la sonde : 48 °C à la sortie du four pour une viande saignante.",
    },
    {
      q: "Quel poids de côte de bœuf pour 4 personnes ?",
      a: "Entre 1,2 et 1,4 kg avec l’os. Une fois l’os retiré, il reste environ 250 g de viande crue par personne. Pour de gros appétits ou des accompagnements légers, montez à 1,6 kg.",
    },
    {
      q: "Faut-il laisser reposer la côte de bœuf après la poêle ?",
      a: "Non, pas en cuisson inversée : elle a déjà reposé 10 minutes entre le four et la poêle, et l’écart de température dans la viande est faible. Tranchez-la tout de suite, tant que la croûte est croustillante.",
    },
    {
      q: "Peut-on manger une côte de bœuf saignante enceinte ?",
      a: "Non, sauf avis de votre médecin : une viande rosée ne protège pas de la toxoplasmose. Faites cuire votre part à cœur, au-delà de 70 °C, sans trace de rose. Le même conseil vaut pour les personnes immunodéprimées.",
    },
    {
      q: "Quelle sauce servir avec une côte de bœuf ?",
      a: "Une béarnaise, la plus classique, ou une sauce au poivre. Avec une belle viande maturée, la fleur de sel et le beurre à l’ail de la poêle suffisent très bien.",
    },
  ],
  nutrition: {
    calories: 580,
    protein: 52,
    fat: 41,
    saturatedFat: 18,
    carbs: 0.6,
    sugar: 0,
    fiber: 0.1,
    sodium: 620,
  },
  annotations: { hero: "fermez la porte, ouvrez la fenêtre", detail: "l’os fausse la sonde" },
  images: {
    heroAlt: "Côte de bœuf grillée avec son os, à la croûte brune et quadrillée, posée sur une planche en bois",
    detailAlt: "Côte de bœuf vue de dessus sur une planche, avec romarin, tomates grillées, pommes de terre et sauce",
    credits: {
      hero: {
        photographer: "Mohamed Olwy",
        url: "https://www.pexels.com/photo/juicy-grilled-steak-on-wooden-board-36829396/",
      },
      detail: {
        photographer: "Dadan Ramdani",
        url: "https://www.pexels.com/photo/grilled-meat-on-a-cutting-board-27772885/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#B5532F",
    onAccent: "#FFFFFF",
    ink: "#8C3A1C",
    tint: "#FAEEE8",
    deep: "#180D09",
    focus: "50% 58%",
  },
});
