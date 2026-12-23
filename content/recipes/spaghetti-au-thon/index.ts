import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "spaghetti-au-thon",
  title: "Spaghetti au thon et à la tomate",
  seoTitle: "Spaghetti au thon, tomates, olives et câpres",
  tagline: "Le placard fait la sauce.",
  description:
    "Spaghetti au thon pour 4 : 2 boîtes de thon, tomates cerises, olives noires et câpres. La sauce cuit pendant les pâtes, le plat est prêt en 25 minutes.",
  summary:
    "Pour 4 personnes, faites éclater 400 g de tomates cerises à la poêle avec oignon, ail et concentré de tomate, ajoutez 60 g d’olives, des câpres et 220 g de thon égoutté en gros morceaux. Mélangez avec 400 g de spaghetti et un peu d’eau de cuisson. Le thon ne fait que se réchauffer. Tout est prêt en 25 minutes.",
  intro: [
    "Deux boîtes de thon, un fond de bocal de câpres, quelques olives : c’est le dîner des soirs sans courses. Les tomates cerises éclatent dans la poêle et font la sauce.",
    "Le thon en boîte est déjà cuit. Il entre à la fin, en gros morceaux, et ressort moelleux. Remué dix minutes dans la tomate, il finit en miettes sèches.",
  ],
  category: "Plat",
  cuisine: "Italienne",
  keywords: [
    "spaghetti au thon",
    "pâtes au thon",
    "pâtes thon tomate",
    "spaghetti thon olives câpres",
    "recette pâtes au thon en boîte",
    "pâtes au thon rapides",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 15 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["grande casserole de 4 à 5 l", "grande sauteuse de 28 cm", "pince de cuisine"],
  ingredients: [
    {
      items: [
        { qty: 400, unit: "g", name: "spaghetti", step: 25 },
        { qty: 220, unit: "g", name: "thon à l’huile d’olive", note: "poids égoutté, soit 2 boîtes", step: 10 },
        { qty: 400, unit: "g", name: "tomates cerises", step: 25 },
        { qty: 60, unit: "g", name: "olives noires", note: "dénoyautées", step: 10 },
        { qty: 2, unit: "cas", name: "câpres", note: "égouttées", step: 1 },
        { qty: 1, name: "oignon", plural: "oignons", step: 1 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 1, unit: "cas", name: "concentré de tomate", step: 1 },
        { qty: 3, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 40, unit: "g", name: "jeunes pousses d’épinards", note: "ou basilic", step: 10 },
        { qty: 1, unit: "pincee", name: "piment en flocons", step: 1, optional: true },
        { qty: 30, unit: "g", name: "gros sel", note: "pour l’eau des pâtes", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Tout couper",
          text: "Portez {=4 l} d’eau à ébullition. Émincez l’oignon et l’ail. Coupez la moitié des tomates cerises en deux, laissez les autres entières. Rincez les câpres et coupez les olives en rondelles.",
        },
        {
          title: "Fondre l’oignon",
          text: "Chauffez l’huile à feu moyen dans la sauteuse. Faites revenir l’oignon 4 minutes, puis ajoutez l’ail, le concentré de tomate et le piment. Remuez encore une minute, soit 5 minutes en tout.",
          timer: { minutes: 5, label: "Oignon et ail" },
        },
        {
          title: "Éclater les tomates",
          text: "Ajoutez les tomates et {100 ml} d’eau. Laissez cuire 8 minutes à feu moyen-vif, en écrasant quelques tomates avec le dos de la cuillère. La sauce est courte et brillante.",
          timer: { minutes: 8, label: "Tomates éclatées" },
        },
        {
          title: "Cuire les spaghetti",
          text: "Dès que les tomates sont dans la sauteuse, salez l’eau avec {=30 g} de gros sel et plongez les pâtes. Retirez-les une minute avant la fin indiquée, après 8 minutes environ. Gardez {200 ml} d’eau de cuisson.",
          timer: { minutes: 8, label: "Spaghetti al dente" },
        },
      ],
    },
    {
      title: "Les pâtes",
      steps: [
        {
          title: "Réchauffer le thon",
          text: "Baissez à feu doux. Ajoutez les olives, les câpres et le thon égoutté en gros morceaux. Laissez une minute, sans presque remuer.",
          timer: { minutes: 1, label: "Le thon tiédit" },
        },
        {
          title: "Mélanger et servir",
          text: "Ajoutez les spaghetti et un peu d’eau de cuisson. Soulevez à la pince jusqu’à ce que la sauce les enrobe. Goûtez avant de saler : câpres et olives le sont déjà. Finissez avec les pousses d’épinards.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le thon entre à la fin",
      text: "Il a été cuit dans sa boîte à plus de 110 °C pour la conservation. Le chauffer longtemps ne fait que resserrer ses fibres et chasser le reste de jus. Une minute suffit à le tiédir.",
    },
    {
      title: "L’eau de cuisson lie la sauce",
      text: "Elle contient l’amidon des pâtes. Remuée avec l’huile et le jus des tomates, elle forme une émulsion qui s’accroche aux spaghetti au lieu de couler au fond de l’assiette.",
    },
  ],
  tips: [
    "Prenez du thon à l’huile d’olive, plus moelleux que le thon au naturel.",
    "Une cuillerée de l’huile de la boîte peut remplacer une partie de l’huile d’olive.",
    "Rincez les câpres au sel sous l’eau, puis goûtez avant d’assaisonner.",
    "Des tomates en conserve conviennent hors saison : 400 g de tomates concassées, 10 minutes de cuisson.",
  ],
  mistakes: [
    "Mettre le thon avec les tomates : il s’émiette et sèche. Ajoutez-le une minute avant les pâtes.",
    "Saler la sauce trop tôt : olives, câpres et thon apportent déjà beaucoup de sel.",
    "Égoutter les pâtes sans garder d’eau : la sauce reste sèche. Prélevez-en un verre avant.",
  ],
  variations: [
    {
      title: "Sans tomate",
      text: "Remplacez les tomates par le zeste et le jus d’un citron, ajoutés hors du feu avec un filet d’huile d’olive. La sauce est plus vive et prête en 15 minutes.",
    },
    {
      title: "Avec des anchois",
      text: "Faites fondre 4 filets d’anchois dans l’huile avec l’oignon et supprimez les câpres.",
    },
    {
      title: "En salade",
      text: "Avec des pâtes courtes rincées à l’eau froide, le même mélange se mange froid. Gardez-le au réfrigérateur jusqu’au repas.",
    },
  ],
  storage:
    "2 jours au réfrigérateur dans une boîte fermée. Réchauffez à la poêle avec un peu d’eau, jusqu’à ce que ce soit bien chaud. La sauce sans le thon se congèle 3 mois.",
  pairing:
    "Un côtes-de-provence rosé, sec, aux notes d’agrumes et de pêche, servi à 10 °C ; ou une eau pétillante au romarin. Une salade verte suffit à côté, sans fromage dans les pâtes si l’on suit l’usage italien.",
  faq: [
    {
      q: "Thon à l’huile ou au naturel ?",
      a: "À l’huile d’olive de préférence : il reste moelleux dans la sauce. Le thon au naturel convient, mais il est plus sec ; ajoutez alors une cuillerée à soupe d’huile d’olive en fin de cuisson.",
    },
    {
      q: "Peut-on mettre du fromage râpé ?",
      a: "Oui, si vous aimez. En Italie, on évite le plus souvent le fromage avec le poisson, car il en couvre le goût. De la chapelure dorée à l’huile d’olive apporte du croquant sans cet inconvénient.",
    },
    {
      q: "Combien de thon par personne ?",
      a: "Environ 55 g égoutté, soit une petite boîte pour deux. C’est assez pour un plat de pâtes, et les 100 g de spaghetti par personne en font un repas.",
    },
    {
      q: "Peut-on le faire en hiver ?",
      a: "Oui, avec 400 g de tomates concassées en conserve à la place des tomates cerises. Laissez-les cuire 10 minutes pour qu’elles perdent leur eau.",
    },
  ],
  nutrition: { calories: 590, protein: 29, fat: 17, saturatedFat: 3, carbs: 77, sugar: 8, fiber: 6, sodium: 880 },
  annotations: { hero: "le thon reste en gros morceaux", detail: "câpres et olives salent la sauce" },
  images: {
    heroAlt:
      "Assiette ovale de spaghetti à la tomate et au thon, avec tomates cerises, rondelles d’olive noire et feuilles d’épinard",
    detailAlt: "Spaghetti au thon vus de près, avec des morceaux de tomate, une olive et des câpres",
    credits: {
      hero: {
        photographer: "Andy Li",
        url: "https://commons.wikimedia.org/w/index.php?curid=154750258",
        source: "Wikimedia Commons",
        license: "CC0",
      },
      detail: {
        photographer: "orchidgalore",
        url: "https://www.flickr.com/photos/25609635@N03/6922437695",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#D85A32", onAccent: "#1B1712", ink: "#A84627", tint: "#FAEBE6", deep: "#160905", focus: "50% 50%" },
});
