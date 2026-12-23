import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "gnocchis-poeles-aux-champignons",
  title: "Gnocchis poêlés aux champignons",
  seoTitle: "Gnocchis poêlés aux champignons, prêts en 25 minutes",
  tagline: "Dorés à la poêle, jamais bouillis.",
  description:
    "Gnocchis poêlés aux champignons pour 4 : 800 g de gnocchis frais dorés au beurre, 500 g de champignons, thym et citron. Prêts en 25 minutes.",
  summary:
    "Pour 4 personnes, faites dorer 500 g de champignons à feu vif sans les remuer trop, réservez-les, puis poêlez 800 g de gnocchis frais 8 minutes dans l’huile et le beurre, sans les faire bouillir. Remettez les champignons avec l’échalote, l’ail et le thym, et finissez d’un filet de citron. Un plat complet en 25 minutes.",
  intro: [
    "Les gnocchis frais du commerce sont déjà cuits. À la poêle, ils prennent une croûte dorée et restent tendres au milieu, un peu comme des pommes de terre sautées qui n’auraient besoin d’aucune épluchure.",
    "Les champignons cuisent seuls d’abord, au large. Mis en même temps que les gnocchis, ils les mouilleraient et rien ne dorerait.",
  ],
  category: "Plat",
  cuisine: "Italienne",
  keywords: [
    "gnocchis poêlés",
    "gnocchis aux champignons",
    "gnocchis à la poêle",
    "gnocchis poêlés champignons",
    "recette gnocchis rapide",
    "gnocchis beurre et thym",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 15 },
  difficulty: "Facile",
  cost: "€",
  season: ["Automne", "Hiver"],
  tags: ["automne"],
  equipment: ["grande poêle antiadhésive de 28 cm", "brosse ou torchon humide", "assiette pour réserver"],
  ingredients: [
    {
      items: [
        { qty: 800, unit: "g", name: "gnocchis de pommes de terre frais", note: "du rayon frais", step: 50 },
        { qty: 500, unit: "g", name: "champignons de Paris", note: "ou un mélange", step: 25 },
        { qty: 1, name: "échalote", plural: "échalotes", step: 1 },
        { qty: 1, unit: "gousse", name: "ail", step: 1 },
        { qty: 50, unit: "g", name: "beurre", step: 5 },
        { qty: 2, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 4, unit: "brin", name: "thym", step: 1 },
        { qty: 6, unit: "brin", name: "persil plat", step: 1 },
        { qty: 0.5, name: "citron", plural: "citrons", step: 0.5 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Les champignons",
      steps: [
        {
          title: "Nettoyer et couper",
          text: "Brossez les champignons ou essuyez-les avec un torchon humide, puis coupez-les en quatre ou en tranches épaisses. Hachez finement l’échalote, l’ail et le persil, sans les mélanger.",
          tip: "Un rinçage rapide sous l’eau passe aussi, à condition de bien les sécher.",
        },
        {
          title: "Saisir les champignons",
          text: "Chauffez {1 cuillerée à soupe} d’huile à feu vif. Étalez les champignons et laissez-les 2 minutes sans y toucher, puis remuez de temps en temps, 6 minutes en tout. Leur eau s’évapore, ils brunissent.",
          timer: { minutes: 6, label: "Champignons dorés" },
        },
        {
          title: "Ajouter les aromates",
          text: "Baissez à feu moyen. Ajoutez {20 g} de beurre, l’échalote, l’ail et le thym effeuillé, et la moitié du sel. Remuez une minute, puis versez le tout sur l’assiette.",
          timer: { minutes: 1, label: "Échalote et ail" },
        },
      ],
    },
    {
      title: "Les gnocchis",
      steps: [
        {
          title: "Dorer les gnocchis",
          text: "Essuyez la poêle, remettez le reste d’huile et {15 g} de beurre à feu moyen-vif. Étalez les gnocchis en une couche, séparés, et faites-les cuire 8 minutes en les retournant toutes les 2 minutes. Ils doivent être dorés sur deux faces au moins.",
          timer: { minutes: 8, label: "Gnocchis à la poêle" },
          tip: "Si la poêle est trop petite, faites deux tournées : entassés, ils collent.",
        },
        {
          title: "Réunir et finir",
          text: "Remettez les champignons et le reste du beurre. Mélangez une minute, le temps que le beurre mousse et enrobe tout. Hors du feu, ajoutez le persil, le poivre et {1 cuillerée à soupe} de jus de citron. Goûtez, salez, servez.",
          timer: { minutes: 1, label: "Beurre moussant" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi ne pas les faire bouillir",
      text: "Ces gnocchis sont précuits et contiennent déjà assez d’eau. Bouillis, ils s’en gorgent et leur surface devient collante. Directement dans le gras chaud, elle sèche, puis l’amidon forme une croûte dorée.",
    },
    {
      title: "Des champignons au large",
      text: "Un champignon contient plus de 90 % d’eau. Étalés sur un feu vif, ils la perdent vite et dorent. Serrés, ils baignent dans leur jus, et la température reste bloquée à 100 °C.",
    },
  ],
  tips: [
    "Séparez les gnocchis collés avant de les mettre dans la poêle.",
    "Ne salez les champignons qu’une fois dorés : le sel fait sortir leur eau.",
    "Mélangez plusieurs champignons, comme des pleurotes et des shiitakés, pour plus de goût.",
    "Le citron s’ajoute hors du feu, il allège le beurre.",
  ],
  mistakes: [
    "Faire bouillir les gnocchis avant de les poêler : ils collent et s’écrasent. Mettez-les directement dans la poêle.",
    "Remuer sans arrêt : la croûte n’a pas le temps de se former. Laissez-les 2 minutes entre deux tours.",
    "Ajouter l’ail au début : il brûle pendant que les champignons rendent leur eau.",
  ],
  variations: [
    {
      title: "À la crème",
      text: "Ajoutez 150 ml de crème entière avec les champignons à la fin et laissez réduire 2 minutes. Le croustillant s’adoucit, la sauce nappe.",
    },
    { title: "Avec du fromage", text: "Râpez 40 g de comté ou de parmesan au moment de servir, et salez moins." },
    {
      title: "Avec des épinards",
      text: "Jetez 150 g de jeunes pousses d’épinards dans la poêle avec les champignons : elles tombent en une minute.",
    },
  ],
  storage:
    "2 jours au réfrigérateur. Réchauffez à la poêle, à feu moyen, avec une noix de beurre : les gnocchis retrouvent un peu de leur croûte. Le micro-ondes les ramollit. La congélation ne leur convient pas une fois cuits.",
  pairing:
    "Un pinot noir d’Alsace, rouge léger aux notes de cerise et de sous-bois, servi à 14 °C ; ou un jus de pomme trouble bien frais. Une salade de mâche aux noix accompagne bien.",
  faq: [
    {
      q: "Faut-il cuire les gnocchis à l’eau avant de les poêler ?",
      a: "Non, pour les gnocchis frais du commerce : ils sont déjà précuits et dorent directement à la poêle, en 8 minutes environ. Des gnocchis maison crus, eux, se pochent d’abord dans l’eau frémissante jusqu’à ce qu’ils remontent.",
    },
    {
      q: "Peut-on utiliser des gnocchis surgelés ?",
      a: "Oui, s’ils sont prévus pour la poêle. Mettez-les encore gelés dans le gras chaud et comptez 3 ou 4 minutes de plus. Ne les décongelez pas avant, ils colleraient.",
    },
    {
      q: "Pourquoi mes gnocchis collent-ils à la poêle ?",
      a: "Le plus souvent, la poêle n’est pas assez chaude ou ils sont trop serrés. Attendez que le beurre mousse, étalez-les en une seule couche et ne les bougez pas pendant 2 minutes.",
    },
    {
      q: "Quels champignons choisir ?",
      a: "Les champignons de Paris bruns ont plus de goût que les blancs et se trouvent toute l’année. Pleurotes et shiitakés conviennent aussi. Les champignons des bois se cuisent bien et ne se cueillent que si on les fait identifier.",
    },
  ],
  nutrition: { calories: 515, protein: 11, fat: 18, saturatedFat: 8, carbs: 74, sugar: 4, fiber: 6, sodium: 1300 },
  annotations: { hero: "une croûte dorée sur chaque face", detail: "directement dans la poêle, sans eau" },
  images: {
    heroAlt: "Assiette de petits gnocchis poêlés avec des champignons sautés, parsemés de jeunes pousses vertes",
    detailAlt: "Gnocchis dorés versés d’une poêle dans une assiette avec une spatule en bois",
    credits: {
      hero: {
        photographer: "avlxyz",
        url: "https://www.flickr.com/photos/10559879@N00/1039310463",
        source: "Flickr",
        license: "CC BY-SA 2.0",
      },
      detail: {
        photographer: "Kaboompics",
        url: "https://www.pexels.com/photo/a-person-transferring-food-from-the-pan-to-a-ceramic-plate-6659685/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#B5894E", onAccent: "#1B1712", ink: "#7F6037", tint: "#F6F1EA", deep: "#120E08", focus: "50% 50%" },
});
