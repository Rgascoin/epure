import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "escalope-de-dinde-a-la-creme",
  title: "Escalopes de dinde à la crème",
  seoTitle: "Escalope de dinde à la crème et aux champignons",
  tagline: "Une seule poêle, sauce comprise.",
  description:
    "Escalopes de dinde à la crème pour 4 : viande dorée 5 minutes, champignons et sauce à la moutarde dans la même poêle. Tendres et prêtes en 30 minutes.",
  summary:
    "Pour 4 personnes, farinez légèrement 4 escalopes de dinde de 130 g et dorez-les 5 minutes en tout. Réservez-les, faites sauter 250 g de champignons et une échalote, déglacez au bouillon, versez 200 ml de crème et une cuillerée de moutarde. Remettez la viande 2 minutes, jusqu’à 74 °C à cœur. Prêt en 30 minutes.",
  intro: [
    "L’escalope de dinde a mauvaise réputation, et c’est la faute de la poêle : trop cuite, elle devient sèche en une minute. Fine et bien dorée, puis finie dans la sauce, elle reste tendre.",
    "Rien ne se perd. Les sucs laissés par la viande, le jus des champignons et un peu de bouillon donnent à la crème tout son goût.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "escalope de dinde à la crème",
    "escalope de dinde",
    "escalope dinde champignons",
    "dinde à la crème",
    "escalope à la crème et moutarde",
    "recette escalope rapide",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 20 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["grande poêle de 28 cm", "assiette creuse", "spatule en bois", "fouet"],
  ingredients: [
    {
      items: [
        { qty: 4, name: "escalope de dinde", plural: "escalopes de dinde", note: "{=130 g} chacune", step: 1 },
        { qty: 2, unit: "cas", name: "farine", step: 1 },
        { qty: 250, unit: "g", name: "champignons de Paris", step: 25 },
        { qty: 1, name: "échalote", plural: "échalotes", step: 1 },
        { qty: 200, unit: "ml", name: "crème liquide entière", step: 25 },
        { qty: 100, unit: "ml", name: "bouillon de volaille", step: 10 },
        { qty: 2, unit: "cac", name: "moutarde de Dijon", step: 1 },
        { qty: 30, unit: "g", name: "beurre", step: 5 },
        { qty: 1, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 4, unit: "brin", name: "persil plat", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La viande",
      steps: [
        {
          title: "Couper les légumes",
          text: "Essuyez les champignons et émincez-les en tranches de 4 mm. Hachez l’échalote et le persil. Mettez-les de côté avant de sortir la viande.",
        },
        {
          title: "Fariner les escalopes",
          text: "Épongez la viande sans la rincer. Si une escalope dépasse 1 cm d’épaisseur, aplatissez-la entre deux feuilles de papier cuisson. Salez, poivrez, passez-les dans la farine et secouez l’excédent. Lavez planche, couteau et mains.",
          tip: "Farinez juste avant la cuisson : une farine qui attend devient collante.",
        },
        {
          title: "Dorer la viande",
          text: "Chauffez l’huile et {15 g} de beurre à feu moyen-vif. Faites dorer les escalopes 3 minutes sur la première face et 2 minutes sur l’autre, soit 5 minutes. Réservez-les sur une assiette propre.",
          timer: { minutes: 5, label: "Escalopes dorées" },
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Sauter les champignons",
          text: "Mettez le reste du beurre et les champignons à feu vif. Laissez-les rendre leur eau et colorer pendant 6 minutes, puis ajoutez l’échalote et remuez 1 minute, soit 7 minutes en tout.",
          timer: { minutes: 7, label: "Champignons et échalote" },
        },
        {
          title: "Faire la sauce",
          text: "Versez {100 ml} de bouillon et grattez le fond de la poêle pour décoller les sucs. Laissez réduire de moitié, puis ajoutez la crème et la moutarde au fouet. Laissez frémir 4 minutes : elle nappe la cuillère.",
          timer: { minutes: 4, label: "La sauce réduit" },
        },
        {
          title: "Finir la cuisson",
          text: "Remettez les escalopes avec leur jus et laissez-les 2 minutes à feu doux, en les retournant une fois. Le centre doit être blanc, à 74 °C. Goûtez la sauce, parsemez de persil, servez.",
          timer: { minutes: 2, label: "Escalopes dans la sauce" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Le rôle de la farine",
      text: "Elle absorbe l’humidité de surface, ce qui aide la viande à dorer sans coller. L’amidon qui reste dans la poêle épaissit ensuite un peu la sauce.",
    },
    {
      title: "Pourquoi la dinde sèche si vite",
      text: "Le filet de dinde contient environ 1 % de gras et presque pas de collagène. Rien ne compense la perte d’eau au-delà de 74 °C. Une viande fine, un feu franc et une fin dans la sauce limitent les dégâts.",
    },
  ],
  tips: [
    "Choisissez des escalopes de même épaisseur, 8 mm à 1 cm.",
    "Un thermomètre fin, piqué par le côté, lève le doute.",
    "Si la sauce épaissit trop, détendez-la avec une cuillerée de bouillon.",
    "Lancez du riz ou des pâtes fraîches pendant que les champignons cuisent.",
  ],
  mistakes: [
    "Laisser la viande dans la poêle pendant toute la sauce : elle sèche. Réservez-la.",
    "Ajouter la moutarde dans une sauce qui bout fort : elle peut grainer. Baissez le feu d’abord.",
    "Mettre les champignons sur un feu doux : ils baignent dans leur eau. Il faut un feu vif.",
  ],
  variations: [
    {
      title: "Au citron",
      text: "Remplacez la moutarde par le zeste d’un citron et une cuillerée à soupe de jus, ajoutés hors du feu.",
    },
    {
      title: "Au paprika",
      text: "Ajoutez une cuillerée à soupe de paprika doux avec l’échalote, sans le laisser brûler.",
    },
    {
      title: "Avec du poulet ou du veau",
      text: "Même méthode avec des escalopes fines. Le poulet doit aussi atteindre 74 °C à cœur ; le veau se contente de 63 °C.",
    },
  ],
  storage:
    "2 jours au réfrigérateur, dans la sauce. Réchauffez à feu doux et à couvert avec une cuillerée de lait, jusqu’à ce que la viande soit bien chaude. La sauce à la crème se congèle mal, elle se sépare.",
  pairing:
    "Un mâcon-villages, blanc aux notes de fleurs et de pomme, servi à 11 °C ; ou un jus de raisin blanc bien frais. Des tagliatelles, du riz ou des haricots verts.",
  faq: [
    {
      q: "Comment garder une escalope de dinde tendre ?",
      a: "Dorez-la 5 minutes au plus, sortez-la, puis finissez-la 2 minutes dans la sauce chaude. Elle ne passe pas trop de temps sur le feu vif. Arrêtez dès que le centre atteint 74 °C.",
    },
    {
      q: "Peut-on remplacer la crème liquide ?",
      a: "Par de la crème épaisse entière, délayée avec un peu de bouillon. Une crème allégée peut trancher à l’ébullition : ajoutez-la hors du feu. Une crème de soja cuisine convient sans produit laitier, avec de l’huile à la place du beurre.",
    },
    {
      q: "Faut-il rincer la dinde avant de la cuire ?",
      a: "Non. L’eau projette les bactéries de la viande sur l’évier et le plan de travail. Épongez-la simplement avec du papier absorbant, jetez-le, puis lavez-vous les mains.",
    },
    {
      q: "Peut-on faire la recette sans farine ?",
      a: "Oui. Épongez bien la viande et dorez-la telle quelle ; la croûte sera plus fine. Laissez la sauce réduire 2 minutes de plus. Vérifiez alors aussi l’étiquette du bouillon si vous évitez le gluten.",
    },
  ],
  nutrition: { calories: 410, protein: 35, fat: 26, saturatedFat: 15, carbs: 7, sugar: 3, fiber: 1, sodium: 620 },
  annotations: { hero: "tout se passe dans une seule poêle", detail: "quatre millimètres, pas plus fin" },
  images: {
    heroAlt:
      "Escalopes de dinde et champignons dans une sauce à la crème, dans une poêle en fonte orange sur la cuisinière",
    detailAlt: "Champignons de Paris crus coupés en tranches, vus de dessus dans un bol noir",
    credits: {
      hero: {
        photographer: "Andrew Fogg",
        url: "https://commons.wikimedia.org/w/index.php?curid=136177812",
        source: "Wikimedia Commons",
        license: "CC BY 2.0",
      },
      detail: { photographer: "Engin Akyurt", url: "https://www.pexels.com/photo/sliced-mushrooms-in-a-bowl-6772641/" },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#C9954F", onAccent: "#1B1712", ink: "#815F33", tint: "#F9F2EA", deep: "#140F08", focus: "50% 50%" },
});
