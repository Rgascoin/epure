import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pois-chiches-epinards-coco",
  title: "Pois chiches aux épinards et au lait de coco",
  seoTitle: "Curry de pois chiches, épinards et lait de coco",
  tagline: "Deux boîtes, une cocotte, du riz.",
  description:
    "Curry de pois chiches aux épinards et au lait de coco pour 4, avec 2 boîtes de pois chiches et 300 g d’épinards frais. Prêt en 30 minutes avec le riz.",
  summary:
    "Pour 4 personnes, faites fondre un oignon avec ail et gingembre, ajoutez 2 cuillerées à soupe de curry, puis 500 g de pois chiches égouttés et 400 ml de lait de coco. Laissez mijoter 10 minutes, incorporez 300 g d’épinards frais et finissez au citron vert. Pendant ce temps, 250 g de riz basmati cuisent à côté. Comptez 30 minutes en tout.",
  intro: [
    "Presque tout vient du placard : deux boîtes de pois chiches, une brique de lait de coco, du curry. Les épinards frais arrivent à la fin et fondent en deux minutes.",
    "Le parfum vient d’un geste court, les épices chauffées dans le gras avant le liquide. Il prend une minute et change le goût du plat.",
  ],
  category: "Plat",
  cuisine: "Indienne",
  keywords: [
    "curry de pois chiches",
    "pois chiches épinards",
    "pois chiches lait de coco",
    "curry pois chiches épinards coco",
    "curry végétarien",
    "recette pois chiches en boîte",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 20 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["sauteuse ou cocotte de 26 cm", "casserole avec couvercle", "passoire"],
  ingredients: [
    {
      title: "Le curry",
      items: [
        { qty: 500, unit: "g", name: "pois chiches cuits", note: "poids égoutté, soit 2 boîtes", step: 25 },
        { qty: 300, unit: "g", name: "jeunes pousses d’épinards", step: 10 },
        { qty: 400, unit: "ml", name: "lait de coco", step: 10 },
        { qty: 1, name: "oignon", plural: "oignons", step: 1 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 20, unit: "g", name: "gingembre frais", step: 5 },
        { qty: 2, unit: "cas", name: "curry en poudre", step: 1 },
        { qty: 1, unit: "cas", name: "concentré de tomate", step: 1 },
        { qty: 2, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 1, name: "citron vert", plural: "citrons verts", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
      ],
    },
    { title: "Pour servir", items: [{ qty: 250, unit: "g", name: "riz basmati", step: 25 }] },
  ],
  method: [
    {
      title: "Le riz et la base",
      steps: [
        {
          title: "Lancer le riz",
          text: "Rincez le riz jusqu’à ce que l’eau soit claire. Mettez-le dans la casserole avec {375 ml} d’eau et une pincée de sel, portez à ébullition, couvrez et baissez au minimum. Laissez 12 minutes, puis gardez-le couvert hors du feu.",
          timer: { minutes: 12, label: "Cuisson du riz" },
        },
        {
          title: "Préparer la base",
          text: "Pendant ce temps, hachez l’oignon et l’ail, râpez le gingembre. Rincez les pois chiches et égouttez-les.",
        },
      ],
    },
    {
      title: "Le curry",
      steps: [
        {
          title: "Faire fondre l’oignon",
          text: "Chauffez l’huile dans la sauteuse à feu moyen. Faites revenir l’oignon avec le sel 5 minutes, jusqu’à ce qu’il soit tendre et à peine doré.",
          timer: { minutes: 5, label: "Oignon fondant" },
        },
        {
          title: "Réveiller les épices",
          text: "Ajoutez l’ail, le gingembre, le curry et le concentré de tomate. Remuez une minute à feu doux : le mélange fonce et sent fort, sans brûler.",
          timer: { minutes: 1, label: "Épices chauffées" },
          tip: "S’il accroche, versez une cuillerée d’eau. Des épices brûlées rendent tout le plat amer.",
        },
        {
          title: "Mijoter les pois chiches",
          text: "Versez {400 ml} de lait de coco et les pois chiches. Portez à frémissement et laissez cuire 10 minutes à découvert. Écrasez quelques pois chiches contre la paroi pour épaissir la sauce.",
          timer: { minutes: 10, label: "Le curry mijote" },
        },
        {
          title: "Ajouter les épinards",
          text: "Incorporez les épinards par poignées, en attendant que chacune tombe avant la suivante. Comptez 2 minutes : ils doivent être fondus et rester bien verts.",
          timer: { minutes: 2, label: "Épinards tombés" },
        },
        {
          title: "Réveiller au citron",
          text: "Hors du feu, pressez la moitié du citron vert, goûtez et rectifiez en sel. Servez sur le riz, avec le reste du citron en quartiers.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Les épices aiment le gras",
      text: "Une bonne partie des arômes du curry se dissout dans l’huile, pas dans l’eau. Chauffées une minute dans le gras, les épices parfument toute la sauce. Ajoutées après le lait de coco, elles gardent un goût de poudre.",
    },
    {
      title: "Une sauce qui épaissit seule",
      text: "L’amidon des pois chiches écrasés passe dans le liquide et le lie. Pas besoin de farine ni de crème.",
    },
  ],
  tips: [
    "Prenez un lait de coco avec au moins 60 % d’extrait de coco : la sauce est plus ronde.",
    "Secouez la brique avant de l’ouvrir, le gras remonte à la surface.",
    "Avec des épinards à grandes feuilles, retirez les côtes et coupez-les grossièrement.",
    "Rincez les pois chiches : leur jus sale la sauce et ternit son goût.",
  ],
  mistakes: [
    "Ajouter les épinards trop tôt : ils deviennent gris et filandreux. Deux minutes à la fin suffisent.",
    "Faire bouillir le lait de coco à gros bouillons : il tranche et l’huile se sépare. Un frémissement suffit.",
    "Verser le curry dans le liquide : il reste poudreux. Chauffez-le une minute dans l’huile.",
  ],
  variations: [
    {
      title: "Avec des épinards surgelés",
      text: "Comptez 300 g d’épinards en feuilles surgelés, ajoutés encore gelés avec les pois chiches. Prolongez la cuisson de 5 minutes pour évaporer leur eau.",
    },
    {
      title: "Avec du poulet",
      text: "Faites dorer 400 g de blanc de poulet en dés avant l’oignon, puis remettez-le avec les pois chiches. Il doit atteindre 74 °C à cœur.",
    },
    {
      title: "Plus relevé",
      text: "Ajoutez un piment vert épépiné et haché avec le gingembre, ou une pincée de piment en poudre avec le curry.",
    },
  ],
  storage:
    "Le curry se garde 3 jours au réfrigérateur et se congèle 3 mois, sans le riz. Réchauffez à feu doux avec un peu d’eau. Le riz cuit va au froid dans les 2 heures, se mange dans les 24 heures et ne se réchauffe qu’une fois, brûlant.",
  pairing:
    "Un viognier du Languedoc, blanc aux notes d’abricot, servi à 11 °C ; ou un lassi salé à la menthe, sans alcool. Du riz basmati, ou des pains plats chauds pour la sauce.",
  faq: [
    {
      q: "Peut-on utiliser des pois chiches secs ?",
      a: "Oui. Faites tremper 220 g de pois chiches secs 12 heures, puis cuisez-les environ une heure dans de l’eau non salée, jusqu’à ce qu’ils s’écrasent sous le doigt. Vous obtenez à peu près 500 g de pois chiches cuits.",
    },
    {
      q: "Comment épaissir la sauce ?",
      a: "Écrasez une louche de pois chiches et laissez mijoter 5 minutes de plus à découvert. L’amidon lie la sauce. La crème épaisse du dessus de la boîte de coco fonctionne aussi.",
    },
    {
      q: "Le lait de coco peut-il être remplacé ?",
      a: "Oui, par 200 ml de crème liquide et 200 ml d’eau. Le plat est moins parfumé et contient alors du lait. Une crème d’amande convient pour une version sans produit laitier.",
    },
    {
      q: "Peut-on préparer ce curry à l’avance ?",
      a: "Oui, jusqu’aux épinards. Gardez la base 2 jours au réfrigérateur, réchauffez-la à frémissement et ajoutez les épinards au dernier moment pour qu’ils restent verts.",
    },
    {
      q: "Ce plat est-il sans gluten ?",
      a: "Oui, avec un curry en poudre dont l’étiquette ne mentionne pas de blé. Certains mélanges d’épices en contiennent.",
    },
  ],
  nutrition: { calories: 660, protein: 19, fat: 29, saturatedFat: 18, carbs: 78, sugar: 6, fiber: 12, sodium: 820 },
  annotations: { hero: "une sauce coco dorée au curry", detail: "les épinards tombent en deux minutes" },
  images: {
    heroAlt: "Bol blanc de pois chiches au curry et aux épinards dans une sauce jaune orangé, sur une table en bois",
    detailAlt: "Pois chiches et feuilles d’épinards dans une sauce coco au curry, remués à la cuillère en bois",
    credits: {
      hero: {
        photographer: "Scott Teresi",
        url: "https://www.flickr.com/photos/35903175@N02/4105752173",
        source: "Flickr",
        license: "CC BY-SA 2.0",
      },
      detail: {
        photographer: "Maggie Hoffman",
        url: "https://www.flickr.com/photos/8830972@N08/3327792229",
        source: "Flickr",
        license: "CC BY 2.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#E0A02E", onAccent: "#1B1712", ink: "#825D1B", tint: "#FBF4E6", deep: "#161005", focus: "50% 50%" },
});
