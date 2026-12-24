import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "creme-patissiere",
  title: "Crème pâtissière",
  seoTitle: "Crème pâtissière à la vanille : lisse, sans grumeaux",
  tagline: "Une minute d’ébullition, sans discuter.",
  description:
    "Crème pâtissière à la vanille : 50 cl de lait, 5 jaunes, 100 g de sucre, 45 g de fécule. Lisse, sans grumeaux, pour une tarte ou 12 éclairs.",
  summary:
    "Pour 8 personnes, soit environ 650 g de crème, faites infuser une gousse de vanille dans 50 cl de lait, versez-le sur 5 jaunes fouettés avec 100 g de sucre et 45 g de fécule de maïs, puis laissez bouillir 1 minute en fouettant. Ajoutez 25 g de beurre, filmez au contact et refroidissez 2 heures. Comptez 2 h 35 en tout, dont 20 minutes aux fourneaux.",
  intro: [
    "Elle remplit les éclairs, tapisse les tartes aux fruits et sert de base à la crème diplomate comme à la mousseline. On la fait en dix minutes, avec un fouet et une casserole.",
    "On a souvent peur de la faire bouillir à cause des jaunes. C’est l’inverse qu’il faut craindre : la fécule protège les œufs, et une crème qui n’a pas bouilli se liquéfie quelques heures plus tard au réfrigérateur.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "crème pâtissière",
    "recette crème pâtissière",
    "crème pâtissière vanille",
    "crème pâtissière maïzena",
    "crème pâtissière sans grumeaux",
    "crème pour éclairs",
    "crème pour tarte aux fruits",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 10, rest: 135 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["casserole à fond épais de 2 l", "fouet", "saladier", "plat large et film alimentaire"],
  ingredients: [
    {
      items: [
        { qty: 50, unit: "cl", name: "lait entier", step: 1 },
        { qty: 1, name: "gousse de vanille", plural: "gousses de vanille", step: 1 },
        { qty: 5, name: "jaune d’œuf", plural: "jaunes d’œufs", note: "environ {100 g}", step: 1 },
        { qty: 100, unit: "g", name: "sucre en poudre", step: 10 },
        { qty: 45, unit: "g", name: "fécule de maïs", step: 5 },
        { qty: 25, unit: "g", name: "beurre doux", note: "en dés", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "La crème",
      steps: [
        {
          title: "Infuser la vanille",
          text: "Fendez la gousse et grattez les graines. Portez le lait au frémissement avec la gousse et les graines, coupez le feu, couvrez et laissez infuser 15 minutes. Retirez la gousse.",
          timer: { minutes: 15, label: "Infusion de la vanille" },
        },
        {
          title: "Fouetter les jaunes",
          text: "Dans le saladier, fouettez les jaunes et le sucre juste assez pour les mélanger. Ajoutez la fécule et fouettez jusqu’à ce qu’il ne reste aucun grumeau. Il est inutile de faire blanchir le mélange.",
          tip: "Ne laissez pas le sucre posé sur les jaunes sans mélanger : il les dessèche et forme de petits grains.",
        },
        {
          title: "Verser le lait chaud",
          text: "Réchauffez le lait. Versez-en un tiers sur les jaunes en fouettant, puis le reste. Remettez le tout dans la casserole.",
        },
        {
          title: "Faire bouillir une minute",
          text: "Chauffez à feu moyen sans cesser de fouetter, en passant bien dans les angles. La crème épaissit d’un coup. Quand les premières grosses bulles éclatent, comptez 1 minute d’ébullition, toujours en fouettant.",
          timer: { minutes: 1, label: "Ébullition" },
          tip: "Des grumeaux apparaissent ? Retirez du feu et fouettez fort. S’ils résistent, passez la crème au tamis tant qu’elle est chaude.",
        },
      ],
    },
    {
      title: "Le refroidissement",
      steps: [
        {
          title: "Ajouter le beurre",
          text: "Hors du feu, incorporez le beurre au fouet jusqu’à ce que la crème soit lisse et brillante. Versez-la aussitôt dans un plat large, sur 2 à 3 cm d’épaisseur.",
        },
        {
          title: "Refroidir au contact",
          text: "Posez le film directement sur la crème, sans bulle d’air. Dès qu’elle ne fume plus, mettez-la au réfrigérateur pour 2 heures, jusqu’à ce qu’elle soit bien froide.",
          timer: { minutes: 120, label: "Crème au froid" },
        },
        {
          title: "Lisser avant l’emploi",
          text: "Froide, elle est prise en bloc : c’est normal. Fouettez-la quelques secondes, juste assez pour la rendre souple, puis garnissez.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi les œufs ne tournent pas",
      text: "Seuls, les jaunes coagulent vers 65 à 70 °C, et une crème anglaise tranche si on la fait bouillir. Ici, les grains de fécule gonflent et gênent les protéines, qui ne peuvent plus s’agglutiner. La crème supporte donc l’ébullition.",
    },
    {
      title: "Pourquoi il faut la faire bouillir",
      text: "Le jaune d’œuf contient une enzyme, l’amylase, qui découpe l’amidon. Si elle survit à la cuisson, la crème se liquéfie peu à peu au froid. Une minute d’ébullition la détruit et finit de cuire la fécule, qui perd son goût farineux.",
    },
  ],
  tips: [
    "Refroidissez vite : un plat large fait mieux qu’un bol profond, et c’est plus sûr pour une crème aux œufs.",
    "Prenez une casserole à fond épais ; la crème attache dans les angles, là où le fouet passe mal.",
    "Pas de gousse ? Ajoutez une cuillerée à café d’extrait de vanille avec le beurre, hors du feu.",
    "Fouettez brièvement la crème froide : trop travaillée, elle devient coulante.",
  ],
  mistakes: [
    "Arrêter la cuisson dès que la crème épaissit : elle garde un goût de farine et se liquéfie au froid.",
    "Laisser refroidir sans film : une peau se forme et fait des morceaux dans la crème.",
    "Verser tout le lait bouillant d’un coup sur les jaunes : ceux du bord cuisent en filaments.",
    "Garder la casserole sur le feu pendant qu’on cherche le beurre : le fond brûle en quelques secondes.",
  ],
  variations: [
    {
      title: "Au chocolat",
      text: "Ajoutez 100 g de chocolat noir haché en même temps que le beurre et mélangez jusqu’à ce qu’il soit fondu. La crème est plus ferme une fois froide.",
    },
    {
      title: "Crème diplomate",
      text: "Fouettez 20 cl de crème entière bien froide et incorporez-la délicatement à la crème pâtissière froide et lissée. Pour un entremets à découper, il faut ajouter de la gélatine.",
    },
    {
      title: "Crème mousseline",
      text: "Fouettez 150 g de beurre mou, puis incorporez la crème pâtissière à la même température, vers 20 °C. C’est la crème du fraisier.",
    },
    {
      title: "À la farine",
      text: "Remplacez la fécule par 50 g de farine. La crème est plus dense et tient mieux à la cuisson, mais elle contient alors du gluten.",
    },
  ],
  storage:
    "La crème pâtissière se garde 24 heures au réfrigérateur, à 4 °C au plus, filmée au contact. Une fois dans un gâteau, ne la laissez pas plus de 2 heures à température ambiante. Elle ne se congèle pas : elle rend de l’eau et devient granuleuse.",
  faq: [
    {
      q: "Pourquoi ma crème pâtissière est-elle liquide ?",
      a: "Le plus souvent, elle n’a pas bouilli assez longtemps. Remettez-la dans la casserole et portez-la à ébullition 1 minute en fouettant. Si elle s’est liquéfiée après une nuit au froid, mieux vaut la refaire.",
    },
    {
      q: "Maïzena ou farine ?",
      a: "La fécule de maïs donne une crème plus légère et plus lisse, sans gluten. La farine donne une crème plus dense, qui se tient mieux au four. Un mélange moitié-moitié fonctionne aussi.",
    },
    {
      q: "Peut-on utiliser du lait demi-écrémé ?",
      a: "Oui. La crème prend de la même façon, mais elle est moins ronde en bouche. Le lait entier fait une vraie différence quand la crème se mange presque seule, comme dans un éclair.",
    },
    {
      q: "Quelle quantité pour une tarte aux fruits ?",
      a: "Une couche de 1,5 cm dans un moule de 24 à 26 cm demande 500 à 650 g de crème, donc la recette entière. Pour 12 éclairs de taille moyenne, comptez la même quantité.",
    },
    {
      q: "Une femme enceinte peut-elle en manger ?",
      a: "Oui, si elle est bien cuite : une minute d’ébullition dépasse largement la température qui cuit les jaunes. Il faut la refroidir vite, la garder au réfrigérateur et la manger dans les 24 heures.",
    },
  ],
  nutrition: { calories: 170, protein: 4, fat: 8, saturatedFat: 4, carbs: 21, sugar: 16, fiber: 0, sodium: 40 },
  annotations: { hero: "lissée au fouet, juste avant", detail: "les angles de la casserole aussi" },
  images: {
    heroAlt: "Crème pâtissière jaune pâle, lisse et épaisse, en volutes dans une coupelle blanche",
    detailAlt: "Un fouet soulève une crème pâtissière épaisse au-dessus d’un saladier en métal",
    credits: {
      hero: {
        photographer: "SKopp",
        url: "https://commons.wikimedia.org/wiki/File:Pastry_cream.jpg",
        source: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
      },
      detail: {
        photographer: "Nano Erdozain",
        url: "https://www.pexels.com/photo/whisk-in-action-with-creamy-custard-33775651/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#E8B83A", onAccent: "#1B1712", ink: "#79601E", tint: "#FCF6E7", deep: "#171206", focus: "52% 50%" },
});
