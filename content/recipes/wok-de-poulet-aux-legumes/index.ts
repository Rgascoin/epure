import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "wok-de-poulet-aux-legumes",
  title: "Wok de poulet aux légumes",
  seoTitle: "Wok de poulet aux légumes, sauce soja et gingembre",
  tagline: "Tout se coupe avant d’allumer.",
  description:
    "Wok de poulet aux légumes pour 4 : 600 g de blanc de poulet, carottes et courgettes en dés, gingembre et sauce soja. Tendre, brillant, prêt en 30 minutes.",
  summary:
    "Pour 4 personnes, coupez 600 g de blanc de poulet en dés et enrobez-les de sauce soja et de fécule. Saisissez-les 5 minutes au wok, réservez, puis faites sauter 2 carottes et 2 courgettes avec ail et gingembre. Remettez le poulet avec la sauce, une minute, à 74 °C à cœur. Le plat demande 30 minutes, dont 20 de découpe.",
  intro: [
    "Le wok va vite, la planche à découper beaucoup moins. Une fois le poulet et les légumes en dés de même taille, il reste 10 minutes de cuisson, sans pause.",
    "Un peu de fécule sur le poulet change sa texture : elle le protège de la chaleur vive et donne à la sauce son brillant. Le blanc reste tendre au lieu de sécher.",
  ],
  category: "Plat",
  cuisine: "Chinoise",
  keywords: [
    "wok de poulet",
    "wok de poulet aux légumes",
    "poulet sauté aux légumes",
    "poulet au wok sauce soja",
    "poulet gingembre",
    "sauté de poulet chinois",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 10 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["wok de 32 cm ou grande sauteuse", "saladier", "petit bol", "planche et couteau réservés à la volaille"],
  ingredients: [
    {
      title: "Le poulet",
      items: [
        { qty: 600, unit: "g", name: "blanc de poulet", step: 50 },
        { qty: 2, unit: "cas", name: "sauce soja", step: 1 },
        { qty: 1, unit: "cas", name: "fécule de maïs", step: 1 },
      ],
    },
    {
      title: "Les légumes",
      items: [
        { qty: 3, name: "carotte", plural: "carottes", note: "environ {300 g}", step: 1 },
        { qty: 2, name: "courgette", plural: "courgettes", note: "environ {400 g}", step: 1 },
        { qty: 20, unit: "g", name: "gingembre frais", step: 5 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 3, unit: "cas", name: "huile neutre", note: "arachide ou tournesol", step: 1 },
        { qty: 2, name: "piment séché", plural: "piments séchés", step: 1, optional: true },
      ],
    },
    {
      title: "La sauce",
      items: [
        { qty: 3, unit: "cas", name: "sauce soja", step: 1 },
        { qty: 1, unit: "cas", name: "miel", step: 1 },
        { qty: 1, unit: "cas", name: "vinaigre de riz", note: "ou jus de citron vert", step: 1 },
        { qty: 1, unit: "cac", name: "fécule de maïs", step: 1 },
        { qty: 100, unit: "ml", name: "eau", step: 10 },
      ],
    },
  ],
  method: [
    {
      title: "Avant d’allumer",
      steps: [
        {
          title: "Couper les légumes",
          text: "Taillez les carottes en dés de 7 à 8 mm et les courgettes en dés de 1,5 cm. Hachez l’ail et le gingembre. Commencez par les légumes : la planche passera ensuite au poulet.",
          tip: "La carotte, plus dure, se coupe deux fois plus petit que la courgette. Elles seront prêtes ensemble.",
        },
        {
          title: "Enrober le poulet",
          text: "Coupez le poulet en dés de 2 cm, sans le rincer. Mélangez-le avec {2 cuillerées à soupe} de sauce soja et {1 cuillerée à soupe} de fécule. Lavez la planche, le couteau et vos mains au savon.",
        },
        {
          title: "Mélanger la sauce",
          text: "Dans le bol, délayez le reste de fécule avec {100 ml} d’eau, puis ajoutez le reste de sauce soja, le miel et le vinaigre. Posez-le près du feu avec une cuillère.",
        },
      ],
    },
    {
      title: "Au wok",
      steps: [
        {
          title: "Saisir le poulet",
          text: "Chauffez {2 cuillerées à soupe} d’huile à feu vif. Étalez le poulet, laissez-le une minute sans y toucher, puis remuez, 5 minutes en tout. Il est doré et blanc au centre. Réservez sur une assiette propre.",
          timer: { minutes: 5, label: "Poulet doré" },
          tip: "En dessous de 30 cm de diamètre, faites deux tournées.",
        },
        {
          title: "Sauter les légumes",
          text: "Versez le reste d’huile. Faites sauter les carottes et les piments 2 minutes, puis ajoutez les courgettes, l’ail et le gingembre pour 2 minutes, soit 4 minutes en tout. Les légumes restent fermes sous la dent.",
          timer: { minutes: 4, label: "Légumes sautés" },
        },
        {
          title: "Napper de sauce",
          text: "Remettez le poulet et son jus. Remuez la sauce, la fécule tombe au fond, et versez-la. Laissez bouillir une minute en mélangeant : elle épaissit et brille. Le poulet doit être à 74 °C à cœur.",
          timer: { minutes: 1, label: "La sauce épaissit" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Ce que fait la fécule",
      text: "Elle forme autour de chaque morceau une pellicule qui retient le jus et dore vite. Dans la sauce, elle gonfle vers 70 °C et l’épaissit en quelques secondes, sans crème ni longue réduction.",
    },
    {
      title: "Pourquoi cuire en deux temps",
      text: "Le poulet et les légumes rendent chacun de l’eau. Ensemble, ils refroidissent le wok et mijotent. L’un après l’autre, ils ont assez de place et de chaleur pour colorer.",
    },
  ],
  tips: [
    "Le blanc de poulet se coupe mieux après 20 minutes au congélateur.",
    "Mélangez la sauce juste avant de la verser, la fécule se dépose au fond.",
    "Servez avec du riz, lancé avant de commencer la découpe.",
    "Retirez les piments séchés avant de servir : ils ne se mangent pas.",
  ],
  mistakes: [
    "Tout cuire ensemble : le poulet bout et les légumes ramollissent. Procédez en deux temps.",
    "Remettre le poulet cuit dans le bol du poulet cru : c’est le plus court chemin vers une intoxication. Prenez une assiette propre.",
    "Verser la fécule sèche dans le wok : elle fait des grumeaux. Délayez-la à l’eau froide.",
  ],
  variations: [
    {
      title: "Aux noix de cajou",
      text: "Ajoutez 80 g de noix de cajou grillées à la fin. Prévenez vos invités, c’est un allergène.",
    },
    {
      title: "Au tofu",
      text: "Remplacez le poulet par 500 g de tofu ferme en dés, épongé, enrobé de la même façon et doré 6 minutes.",
    },
    {
      title: "Avec les légumes de saison",
      text: "Brocoli et champignons en hiver, poivron et haricots verts précuits en été. Gardez environ 700 g de légumes pour quatre.",
    },
  ],
  storage:
    "2 jours au réfrigérateur, mis au froid dans les 2 heures. Réchauffez à la poêle avec un filet d’eau, jusqu’à ce que tout soit brûlant. Les courgettes ramollissent à la congélation, évitez-la.",
  pairing:
    "Un gewurztraminer d’Alsace, blanc aux notes de rose et de litchi, servi à 10 °C ; ou un thé glacé au gingembre, sans alcool. Du riz jasmin absorbe la sauce.",
  faq: [
    {
      q: "Comment garder le poulet tendre au wok ?",
      a: "Enrobez-le de sauce soja et de fécule, saisissez-le à feu vif 5 minutes, puis sortez-le pendant que les légumes cuisent. Il ne revient qu’une minute dans la sauce, et n’a pas le temps de sécher.",
    },
    {
      q: "Peut-on utiliser des hauts de cuisse ?",
      a: "Oui, désossés et sans peau. Ils sont plus gras et plus tendres. Coupez-les en dés de 2 cm et comptez 2 minutes de plus. La température à cœur reste de 74 °C.",
    },
    {
      q: "Par quoi remplacer la sauce soja ?",
      a: "Par du tamari étiqueté sans gluten si vous évitez le blé. Une sauce soja allégée en sel convient aussi. Le bouillon ne la remplace pas : il apporte peu de goût.",
    },
    {
      q: "Peut-on préparer ce plat à l’avance ?",
      a: "La découpe, oui : légumes et poulet enrobé attendent 12 heures au réfrigérateur, dans des boîtes séparées. La cuisson se fait au dernier moment, elle prend 10 minutes.",
    },
  ],
  nutrition: { calories: 320, protein: 39, fat: 11, saturatedFat: 1, carbs: 15, sugar: 11, fiber: 3, sodium: 1190 },
  annotations: { hero: "des dés de même taille", detail: "une sauce courte et brillante" },
  images: {
    heroAlt:
      "Assiette de dés de poulet, de carottes et de courgettes sautés avec du piment, des baguettes posées sur le bord",
    detailAlt: "Dés de poulet et de légumes en sauce vus de près, avec des baguettes et du gingembre à côté",
    credits: {
      hero: {
        photographer: "Mariam Antadze",
        url: "https://www.pexels.com/photo/chopped-vegetable-dish-and-chopsticks-on-the-plate-18968671/",
      },
      detail: {
        photographer: "Mariam Antadze",
        url: "https://www.pexels.com/photo/chopped-vegetable-dish-and-chopsticks-on-the-plate-18968670/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#E07B2C", onAccent: "#1B1712", ink: "#98541E", tint: "#FBEFE6", deep: "#160C04", focus: "50% 50%" },
});
