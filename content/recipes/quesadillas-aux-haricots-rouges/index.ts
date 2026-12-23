import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "quesadillas-aux-haricots-rouges",
  title: "Quesadillas aux haricots rouges",
  seoTitle: "Quesadillas aux haricots rouges et au fromage",
  tagline: "Croustillantes dehors, filantes au milieu.",
  description:
    "Quesadillas pour 4 : 6 tortillas de blé, haricots rouges écrasés, poivron, fromage fondu et citron vert. Dorées à la poêle et prêtes en 30 minutes.",
  summary:
    "Pour 4 personnes, garnissez 6 tortillas de blé avec 250 g de haricots rouges écrasés aux épices, un poivron rouge fondu et 200 g de fromage râpé. Pliez-les en deux et faites-les dorer 2 minutes par face dans une poêle à peine huilée. Coupez en triangles et servez avec du citron vert et de la coriandre. Comptez 30 minutes.",
  intro: [
    "Une tortilla pliée sur du fromage et passée à la poêle : la quesadilla mexicaine tient en une phrase. Celle-ci ajoute des haricots rouges écrasés, qui en font un repas.",
    "Le fromage sert de colle. Il faut qu’il touche la tortilla en haut et en bas, sinon la garniture s’échappe à la première bouchée.",
  ],
  category: "Plat",
  cuisine: "Mexicaine",
  keywords: [
    "quesadillas",
    "quesadillas végétariennes",
    "quesadillas haricots rouges",
    "recette quesadillas fromage",
    "tortillas garnies à la poêle",
    "dîner mexicain rapide",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 12, cook: 18 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["grande poêle de 28 cm", "bol et fourchette", "spatule large", "planche et grand couteau"],
  ingredients: [
    {
      items: [
        { qty: 6, name: "tortilla de blé", plural: "tortillas de blé", note: "de 25 cm", step: 1 },
        { qty: 250, unit: "g", name: "haricots rouges cuits", note: "poids égoutté, soit 1 boîte", step: 25 },
        { qty: 200, unit: "g", name: "fromage râpé", note: "cheddar, emmental ou mimolette", step: 10 },
        { qty: 1, name: "poivron rouge", plural: "poivrons rouges", step: 1 },
        { qty: 1, name: "oignon", plural: "oignons", step: 1 },
        { qty: 1, unit: "cac", name: "cumin moulu", step: 1 },
        { qty: 1, unit: "cac", name: "paprika fumé", step: 1 },
        { qty: 2, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 1, name: "citron vert", plural: "citrons verts", step: 1 },
        { qty: 6, unit: "brin", name: "coriandre fraîche", step: 1 },
        { qty: 1, unit: "pincee", name: "sel fin", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La garniture",
      steps: [
        {
          title: "Couper la garniture",
          text: "Épépinez le poivron et coupez-le en petits dés. Émincez l’oignon. Rincez les haricots et égouttez-les bien.",
        },
        {
          title: "Fondre poivron et oignon",
          text: "Chauffez {1 cuillerée à soupe} d’huile dans la poêle à feu moyen-vif. Faites revenir le poivron et l’oignon 6 minutes, jusqu’à ce qu’ils soient tendres et dorés par endroits.",
          timer: { minutes: 6, label: "Poivron et oignon" },
        },
        {
          title: "Écraser les haricots",
          text: "Dans le bol, écrasez les haricots à la fourchette avec le cumin, le paprika, le sel et {1 cuillerée à soupe} de jus de citron vert. Gardez des morceaux. Mêlez-y le poivron et l’oignon, puis essuyez la poêle.",
        },
      ],
    },
    {
      title: "Les quesadillas",
      steps: [
        {
          title: "Garnir et plier",
          text: "Sur la moitié de chaque tortilla, étalez une couche de fromage, une couche de haricots, puis encore un peu de fromage. Laissez un bord libre de 1 cm. Rabattez l’autre moitié et appuyez avec la paume.",
          tip: "Une garniture de 1 cm d’épaisseur suffit : au-delà, le centre reste froid.",
        },
        {
          title: "Dorer à la poêle",
          text: "Huilez très légèrement la poêle et chauffez-la à feu moyen. Faites cuire les quesadillas par deux, 2 minutes de chaque côté, soit 4 minutes par tournée. La tortilla est tachée de brun et le fromage coule.",
          timer: { minutes: 4, label: "Une tournée" },
          tip: "Tenez la première tournée au chaud dans le four à 100 °C, sur une grille : elle reste croustillante.",
        },
        {
          title: "Couper et servir",
          text: "Attendez une minute pour que le fromage se fige un peu, puis coupez chaque quesadilla en deux ou trois triangles. Parsemez de coriandre et servez avec des quartiers de citron vert.",
          timer: { minutes: 1, label: "Le fromage se fige" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Le bon feu",
      text: "À feu moyen, la chaleur a le temps de traverser la tortilla et de faire fondre le fromage pendant que l’extérieur dore. À feu vif, la surface brûle et le cœur reste froid.",
    },
    {
      title: "Pourquoi écraser les haricots",
      text: "Leur amidon forme une pâte qui tient le poivron et l’oignon en place. Entiers, ils roulent et tombent quand on coupe.",
    },
  ],
  tips: [
    "Mettez du fromage dessous et dessus : c’est lui qui tient la garniture.",
    "Égouttez soigneusement les haricots, l’eau ramollit la tortilla.",
    "Râpez le fromage vous-même si possible, il fond mieux que le sachet.",
    "Coupez avec un grand couteau, d’un seul coup, sans scier.",
  ],
  mistakes: [
    "Trop garnir : la quesadilla s’ouvre et ne chauffe pas à cœur. Un centimètre d’épaisseur suffit.",
    "Mettre beaucoup d’huile : la tortilla devient grasse au lieu de croustiller. La poêle doit juste briller.",
    "Couper dès la sortie du feu : le fromage liquide coule sur la planche. Attendez une minute.",
  ],
  variations: [
    {
      title: "Avec du poulet",
      text: "Ajoutez 200 g de poulet déjà cuit, effiloché, et retirez autant de haricots. Vérifiez que le centre est brûlant.",
    },
    {
      title: "Avec du maïs",
      text: "Remplacez 100 g de haricots par du maïs en grains bien égoutté. C’est plus doux, les enfants aiment souvent.",
    },
    {
      title: "Au four",
      text: "Rangez les quesadillas sur une plaque huilée et cuisez 10 minutes à 200 °C en les retournant à mi-cuisson. Pratique pour huit.",
    },
  ],
  storage:
    "La garniture se prépare la veille et se garde 2 jours au réfrigérateur. Les quesadillas cuites se gardent 2 jours aussi ; réchauffez-les à la poêle, à feu doux, pour retrouver le croustillant. Évitez le micro-ondes, qui les ramollit.",
  pairing:
    "Un grenache rosé du Languedoc, sec, aux notes de fruits rouges, servi à 10 °C ; ou une eau pétillante au citron vert. Une salade croquante et un avocat en tranches complètent l’assiette.",
  faq: [
    {
      q: "Quel fromage mettre dans des quesadillas ?",
      a: "Un fromage qui fond et file : cheddar, emmental, mimolette jeune ou mozzarella bien égouttée. Au Mexique, on prend souvent du fromage d’Oaxaca, proche d’une mozzarella ferme. Évitez les fromages secs, qui ne coulent pas.",
    },
    {
      q: "Tortillas de blé ou de maïs ?",
      a: "De blé pour cette recette : elles sont grandes et se plient sans casser. Celles de maïs sont plus petites et plus fragiles ; chauffez-les 20 secondes avant de les plier. Elles conviennent à un repas sans gluten si l’étiquette le confirme.",
    },
    {
      q: "Comment garder les quesadillas croustillantes ?",
      a: "Posez-les sur une grille dans le four à 100 °C pendant que les autres cuisent. Sur une assiette, la vapeur ramollit le dessous.",
    },
    {
      q: "Peut-on les préparer à l’avance ?",
      a: "Oui, garnies et pliées, 2 heures avant au réfrigérateur, séparées par du papier cuisson. Au-delà, la garniture humidifie la tortilla. Faites-les dorer juste avant de servir.",
    },
  ],
  nutrition: { calories: 600, protein: 27, fat: 26, saturatedFat: 13, carbs: 61, sugar: 7, fiber: 8, sodium: 900 },
  annotations: { hero: "dorées deux minutes par face", detail: "le fromage tient la garniture" },
  images: {
    heroAlt:
      "Triangles de quesadillas dorées avec de la coriandre et des quartiers de citron vert sur une planche en bois",
    detailAlt: "Quesadillas coupées en triangles, garnies de poivron et de fromage fondu, sur du papier blanc",
    credits: {
      hero: {
        photographer: "Roman Odintsov",
        url: "https://www.pexels.com/photo/quesadillas-on-a-brown-wooden-board-with-sliced-limes-4955213/",
      },
      detail: {
        photographer: "Roman Odintsov",
        url: "https://www.pexels.com/photo/sliced-tortilla-wrap-on-white-paper-4955219/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#DB5D36", onAccent: "#1B1712", ink: "#A64729", tint: "#FBECE7", deep: "#160905", focus: "50% 50%" },
});
