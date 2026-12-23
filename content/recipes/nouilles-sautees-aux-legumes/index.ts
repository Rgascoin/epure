import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "nouilles-sautees-aux-legumes",
  title: "Nouilles sautées aux légumes",
  seoTitle: "Nouilles sautées aux légumes, au wok en 25 minutes",
  tagline: "Des légumes encore croquants.",
  description:
    "Nouilles sautées aux légumes pour 4 : 300 g de nouilles de blé, poivrons, carotte, gingembre et sésame, saisis au wok à feu vif. Prêt en 25 minutes.",
  summary:
    "Pour 4 personnes, faites cuire 300 g de nouilles de blé une minute de moins que prévu, rincez-les à l’eau froide et huilez-les. Saisissez au wok 2 poivrons et une carotte en lanières, 5 minutes à feu vif, puis ajoutez ail, gingembre, nouilles et une sauce à base de 4 cuillerées à soupe de sauce soja. Le tout prend 25 minutes et se termine par du sésame grillé.",
  intro: [
    "Le plat des soirs où il reste deux poivrons et un paquet de nouilles. Les légumes passent vite sur un feu très vif, les nouilles suivent, la sauce arrive en dernier.",
    "La cuisson est si rapide que tout doit être coupé avant d’allumer. Une fois le wok chaud, il n’y a plus le temps de chercher un couteau.",
  ],
  category: "Plat",
  cuisine: "Asiatique",
  keywords: [
    "nouilles sautées",
    "nouilles sautées aux légumes",
    "wok de nouilles",
    "nouilles chinoises aux légumes",
    "nouilles sauce soja",
    "nouilles végétariennes",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 10 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["wok de 32 cm ou grande sauteuse", "casserole de 3 l", "passoire", "petit bol"],
  ingredients: [
    {
      title: "Le wok",
      items: [
        { qty: 300, unit: "g", name: "nouilles de blé sèches", note: "avec ou sans œuf", step: 25 },
        { qty: 1, name: "poivron rouge", plural: "poivrons rouges", step: 1 },
        { qty: 1, name: "poivron vert", plural: "poivrons verts", step: 1 },
        { qty: 1, name: "carotte", plural: "carottes", note: "environ {100 g}", step: 1 },
        { qty: 6, name: "oignon nouveau", plural: "oignons nouveaux", step: 1 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 20, unit: "g", name: "gingembre frais", step: 5 },
        { qty: 3, unit: "cas", name: "huile neutre", note: "arachide ou tournesol", step: 1 },
        { qty: 1, unit: "cas", name: "graines de sésame", step: 1 },
      ],
    },
    {
      title: "La sauce",
      items: [
        { qty: 4, unit: "cas", name: "sauce soja", step: 1 },
        { qty: 1, unit: "cas", name: "vinaigre de riz", note: "ou jus de citron vert", step: 1 },
        { qty: 2, unit: "cac", name: "sucre", step: 1 },
        { qty: 1, unit: "cas", name: "huile de sésame", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Avant d’allumer",
      steps: [
        {
          title: "Tailler les légumes",
          text: "Coupez les poivrons en lanières de 5 mm et la carotte en bâtonnets fins. Émincez les oignons nouveaux, le blanc et le vert séparés. Hachez l’ail et râpez le gingembre. Rangez tout près du feu, dans l’ordre où vous l’utiliserez.",
          tip: "Des morceaux de même taille cuisent ensemble : la carotte, plus dure, se coupe plus fin que le poivron.",
        },
        {
          title: "Mélanger la sauce",
          text: "Dans le bol, remuez {4 cuillerées à soupe} de sauce soja, le vinaigre et le sucre jusqu’à ce qu’il soit dissous. L’huile de sésame attendra : elle perd son parfum sur un feu vif.",
        },
        {
          title: "Cuire les nouilles",
          text: "Plongez les nouilles dans l’eau bouillante non salée une minute de moins que sur le paquet, soit 3 minutes le plus souvent. Égouttez, rincez à l’eau froide et égouttez à fond. Mêlez-les à {1 cuillerée à soupe} d’huile neutre.",
          timer: { minutes: 3, label: "Nouilles encore fermes" },
          tip: "Rincées puis huilées, elles ne forment pas un bloc en attendant le wok.",
        },
        {
          title: "Griller le sésame",
          text: "Faites dorer les graines de sésame à sec dans le wok, à feu moyen, 1 à 2 minutes en remuant. Versez-les sur une assiette dès qu’elles blondissent.",
          timer: { minutes: 2, label: "Sésame doré" },
        },
      ],
    },
    {
      title: "Au wok",
      steps: [
        {
          title: "Saisir les légumes",
          text: "Montez à feu vif et versez {2 cuillerées à soupe} d’huile neutre. Quand elle ondule, ajoutez la carotte, les poivrons et le blanc des oignons. Faites sauter 4 à 5 minutes : ils colorent par endroits et restent croquants.",
          timer: { minutes: 5, label: "Légumes au wok" },
        },
        {
          title: "Parfumer",
          text: "Poussez les légumes sur les bords, mettez l’ail et le gingembre au centre et remuez 30 secondes, juste le temps qu’ils embaument sans brunir.",
        },
        {
          title: "Réunir les nouilles",
          text: "Ajoutez les nouilles et la sauce. Soulevez et retournez 2 minutes à feu vif, jusqu’à ce que le liquide ait disparu et que les nouilles brillent.",
          timer: { minutes: 2, label: "Nouilles et sauce" },
        },
        {
          title: "Finir au sésame",
          text: "Hors du feu, ajoutez l’huile de sésame, le vert des oignons et les graines grillées. Mélangez, goûtez, servez.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi un feu très vif",
      text: "Les légumes sont pleins d’eau. Sur un feu vif, elle s’évapore à mesure qu’elle sort et la surface dore. Sur un feu moyen, elle s’accumule au fond du wok et les légumes cuisent à la vapeur, sans couleur.",
    },
    {
      title: "Le rinçage à l’eau froide",
      text: "Il arrête la cuisson et enlève l’amidon resté en surface, celui qui colle les nouilles entre elles. C’est un geste à éviter pour des pâtes en sauce, mais utile ici.",
    },
  ],
  tips: [
    "Sortez tout avant d’allumer : la cuisson au wok dure moins de 10 minutes.",
    "Dans une poêle de moins de 28 cm, faites les légumes en deux fois.",
    "Égouttez les nouilles à fond : l’eau qui reste refroidit le wok et dilue la sauce.",
    "Ne salez pas avant d’avoir goûté, la sauce soja s’en charge.",
    "Le sésame est un allergène : demandez aux invités avant d’en mettre.",
  ],
  mistakes: [
    "Remplir le wok à ras bord : la température chute et les légumes rendent leur eau. Travaillez en deux fois.",
    "Cuire les nouilles jusqu’au bout dans l’eau : elles s’écrasent dans le wok. Arrêtez une minute plus tôt.",
    "Mettre l’ail dès le début : il brûle et devient amer avant que les carottes soient cuites.",
    "Verser l’huile de sésame sur le feu : son parfum s’en va. Elle s’ajoute à la fin.",
  ],
  variations: [
    {
      title: "Avec du tofu",
      text: "Coupez 250 g de tofu ferme en dés, épongez-les et faites-les dorer 6 minutes à la poêle avant les légumes. Remettez-les avec les nouilles.",
    },
    {
      title: "Avec des œufs",
      text: "Battez 3 œufs, brouillez-les une minute dans le wok huilé, réservez-les puis ajoutez-les à la fin, le temps de les réchauffer à cœur.",
    },
    {
      title: "Avec d’autres légumes",
      text: "Chou émincé, brocoli en petits bouquets, pois gourmands ou champignons conviennent. Gardez environ 500 g de légumes pour 300 g de nouilles.",
    },
  ],
  storage:
    "2 jours au réfrigérateur dans une boîte fermée. Réchauffez à la poêle avec une cuillerée d’eau, jusqu’à ce que tout soit brûlant. Les légumes seront plus tendres. Le plat ne se congèle pas bien.",
  pairing:
    "Un riesling sec d’Alsace, blanc aux arômes d’agrumes, servi à 10 °C ; ou un thé vert au jasmin. Quelques feuilles de coriandre et un quartier de citron vert suffisent à côté.",
  faq: [
    {
      q: "Quelles nouilles choisir pour un wok ?",
      a: "Des nouilles de blé, avec ou sans œuf, vendues sèches au rayon asiatique. Elles restent souples et supportent d’être remuées. Des spaghetti fins dépannent. Les nouilles de riz conviennent aussi, mais elles se trempent au lieu de se cuire à l’eau bouillante.",
    },
    {
      q: "Comment éviter que les nouilles collent ?",
      a: "Rincez-les à l’eau froide dès la fin de la cuisson, égouttez-les bien et mélangez-les à une cuillerée d’huile. Elles attendent ainsi une dizaine de minutes sans former de bloc.",
    },
    {
      q: "Peut-on faire ce plat sans wok ?",
      a: "Oui, avec une grande poêle ou une sauteuse d’au moins 28 cm, bien chaude. Faites sauter les légumes en deux fois pour qu’ils dorent au lieu de rendre leur eau.",
    },
    {
      q: "Comment le faire sans gluten ?",
      a: "Prenez des nouilles de riz, trempées selon le paquet, et une sauce tamari étiquetée sans gluten. La sauce soja classique contient du blé.",
    },
  ],
  nutrition: { calories: 435, protein: 12, fat: 15, saturatedFat: 2, carbs: 62, sugar: 10, fiber: 5, sodium: 1080 },
  annotations: { hero: "poivrons saisis, encore croquants", detail: "sésame ajouté hors du feu" },
  images: {
    heroAlt:
      "Plat blanc de nouilles sautées aux poivrons rouges et verts, parsemées de sésame, avec des baguettes, sur une table en bois",
    detailAlt: "Nouilles brunes sautées avec des lanières de poivron et des graines de sésame, vues de près",
    credits: {
      hero: { photographer: "Engin Akyurt", url: "https://www.pexels.com/photo/stir-fry-noodles-in-bowl-2347311/" },
      detail: { photographer: "Engin Akyurt", url: "https://www.pexels.com/photo/stir-fry-noodles-in-bowl-2347383/" },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#D9822B", onAccent: "#1B1712", ink: "#94581D", tint: "#FAF0E6", deep: "#160D04", focus: "50% 50%" },
});
