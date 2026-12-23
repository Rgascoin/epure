import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "saumon-poele",
  title: "Saumon poêlé",
  seoTitle: "Saumon poêlé : peau croustillante, chair nacrée",
  tagline: "Presque tout se passe côté peau.",
  description:
    "Saumon poêlé pour 4 : pavés de 150 g cuits surtout côté peau, puis arrosés de beurre et de citron. Le temps par épaisseur, en 20 minutes.",
  summary:
    "Pour 4 personnes, séchez bien 4 pavés de saumon de 150 g, salez-les et posez-les côté peau dans une poêle chaude huilée. Laissez-les 6 minutes sans les bouger, retournez-les, comptez 2 minutes de plus avec du beurre et du citron. La chair est nacrée au centre et la peau craque. L’ensemble prend 20 minutes.",
  intro: [
    "Une peau qui craque, une chair qui se détache en feuillets : le saumon à la poêle demande deux choses, une surface sèche et un peu de sang-froid.",
    "Une fois posé côté peau, on n’y touche plus pendant 6 minutes. La chaleur monte, la chair pâlit depuis le bas, et l’on voit la cuisson avancer sur la tranche.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "saumon poêlé",
    "pavé de saumon à la poêle",
    "cuisson saumon poêle",
    "saumon peau croustillante",
    "temps de cuisson saumon poêle",
    "saumon beurre citron",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 10 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "poêle antiadhésive ou en inox de 28 cm",
    "spatule large et fine",
    "papier absorbant",
    "cuillère à soupe",
  ],
  ingredients: [
    {
      items: [
        { qty: 4, name: "pavé de saumon", plural: "pavés de saumon", note: "{=150 g} chacun, avec la peau", step: 1 },
        { qty: 1, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 30, unit: "g", name: "beurre", step: 5 },
        { qty: 1, name: "citron", plural: "citrons", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Avant la cuisson",
      steps: [
        {
          title: "Sécher les pavés",
          text: "Sortez le saumon du réfrigérateur et retirez les arêtes à la pince. Pressez chaque face, surtout la peau, avec du papier absorbant, deux fois plutôt qu’une. Coupez le citron en deux : une moitié à presser, l’autre en quartiers.",
          tip: "Raclez la peau avec le dos d’un couteau : il en sort encore de l’eau.",
        },
        {
          title: "Saler au dernier moment",
          text: "Salez les deux faces juste avant la cuisson. Le poivre attendra la fin, il brûle dans une poêle chaude.",
        },
      ],
    },
    {
      title: "À la poêle",
      steps: [
        {
          title: "Poser côté peau",
          text: "Chauffez l’huile à feu moyen-vif jusqu’à ce qu’elle ondule. Posez les pavés côté peau, en les éloignant de vous. Appuyez 20 secondes avec la spatule pour que la peau reste à plat.",
        },
        {
          title: "Cuire sans bouger",
          text: "Baissez à feu moyen et laissez cuire 6 minutes. La chair s’éclaircit en partant du bas. Quand les deux tiers de l’épaisseur sont opaques, la peau se décolle d’elle-même.",
          timer: { minutes: 6, label: "Côté peau" },
        },
        {
          title: "Retourner et arroser",
          text: "Retournez les pavés, ajoutez le beurre et laissez 2 minutes en les arrosant de beurre mousseux à la cuillère. Le centre reste nacré ; pour une chair cuite partout, comptez une minute de plus.",
          timer: { minutes: 2, label: "Côté chair" },
        },
        {
          title: "Citronner et servir",
          text: "Hors du feu, versez {1 cuillerée à soupe} de jus de citron dans le beurre et poivrez. Servez la peau vers le haut, pour qu’elle reste croustillante, avec le jus autour et les quartiers de citron.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi la peau accroche",
      text: "L’eau en surface forme de la vapeur et empêche la peau de dorer. Les protéines encore crues, elles, se lient au métal. Une peau sèche dans une huile chaude se fige vite, et finit par se détacher seule.",
    },
    {
      title: "Le blanc qui sort du saumon",
      text: "C’est de l’albumine, une protéine qui coagule et suinte quand la chair est chauffée fort. Elle se mange sans problème. S’il y en a beaucoup, le feu est trop vif ou la cuisson trop longue.",
    },
  ],
  tips: [
    "Demandez des pavés pris dans le milieu du filet : ils ont la même épaisseur partout.",
    "Comptez environ 3 minutes par centimètre d’épaisseur, surtout côté peau.",
    "Avec un thermomètre, le centre est nacré à 50 °C et complètement cuit à 60 °C.",
    "Ne couvrez jamais la poêle : la vapeur ramollit la peau.",
  ],
  mistakes: [
    "Poser un poisson humide : il colle et la peau reste molle. Séchez-le deux fois.",
    "Le bouger au bout d’une minute : la peau se déchire. Attendez qu’elle se décolle toute seule.",
    "Le cuire autant des deux côtés : la chair sèche. Trois quarts du temps se passent côté peau.",
    "Servir la peau contre la sauce : elle ramollit aussitôt.",
  ],
  variations: [
    {
      title: "Laqué au soja",
      text: "Remplacez le beurre et le citron par 2 cuillerées à soupe de sauce soja et 1 de miel, versées pour les 2 dernières minutes. Salez moins le poisson. La sauce soja contient du blé.",
    },
    {
      title: "Aux herbes",
      text: "Ajoutez 2 brins de thym et une gousse d’ail écrasée dans le beurre mousseux, puis arrosez.",
    },
    {
      title: "Sans la peau",
      text: "Commencez par le côté le plus joli, 4 minutes, puis 3 minutes sur l’autre. La chair dore, elle est un peu moins protégée.",
    },
  ],
  storage:
    "2 jours au réfrigérateur. Mangez-le froid, émietté dans une salade ou des pâtes : réchauffé, il sèche et sent plus fort. Du saumon cru décongelé ne se recongèle pas.",
  pairing:
    "Un sancerre blanc, sec, aux arômes d’agrumes et de pierre à fusil, servi à 10 °C ; ou une eau pétillante au citron. Avec des haricots verts, des poireaux fondus ou du riz.",
  faq: [
    {
      q: "Combien de temps cuire un pavé de saumon à la poêle ?",
      a: "8 minutes en tout pour un pavé de 150 g et de 2,5 à 3 cm d’épaisseur : 6 minutes côté peau, puis 2 minutes côté chair. Ajoutez une minute si vous l’aimez cuit jusqu’au centre.",
    },
    {
      q: "Faut-il commencer par la peau ?",
      a: "Oui. Elle protège la chair, qui cuit doucement, et a le temps de devenir croustillante. On ne retourne le pavé que pour finir le dessus.",
    },
    {
      q: "Comment savoir si le saumon est cuit ?",
      a: "Regardez la tranche : la chair cuite est rose pâle et opaque, le centre reste plus foncé et brillant. Pressez du doigt, les feuillets doivent commencer à se séparer.",
    },
    {
      q: "Peut-on manger le saumon rosé au centre ?",
      a: "Oui, s’il est très frais. Un centre nacré n’est pas assez chaud pour détruire les parasites : utilisez alors un poisson congelé au moins 24 heures à −20 °C, ou d’élevage. Femmes enceintes, jeunes enfants et personnes fragiles le mangent cuit à cœur.",
    },
    {
      q: "Quelle poêle utiliser ?",
      a: "Une poêle antiadhésive est la plus simple. En inox ou en fonte, la peau croustille encore mieux, mais il faut une huile bien chaude et attendre qu’elle se décolle.",
    },
  ],
  nutrition: { calories: 395, protein: 30, fat: 30, saturatedFat: 8, carbs: 0, sugar: 0, fiber: 0, sodium: 470 },
  annotations: { hero: "bien doré, encore nacré au centre", detail: "une peau dorée et sèche" },
  images: {
    heroAlt: "Tranche de saumon poêlée bien dorée, avec un quartier de citron, dans une assiette blanche",
    detailAlt: "Pavé de saumon à la peau dorée, garni d’herbes et de tomates cerises, dans une assiette noire",
    credits: {
      hero: { photographer: "Krisztina Papp", url: "https://www.pexels.com/photo/cooked-fish-on-plate-2374946/" },
      detail: {
        photographer: "Nano Erdozain",
        url: "https://www.pexels.com/photo/gourmet-salmon-dish-with-fresh-vegetables-29149758/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#E8794A", onAccent: "#1B1712", ink: "#995031", tint: "#FCEFE9", deep: "#170C07", focus: "50% 50%" },
});
