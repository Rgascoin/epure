import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "fajitas-au-poulet",
  title: "Fajitas au poulet",
  seoTitle: "Fajitas au poulet maison, sans sachet d’épices",
  tagline: "Chacun roule la sienne à table.",
  description:
    "Fajitas au poulet pour 4 : 600 g de poulet épicé, poivrons et oignon grillés, avocat et tortillas chaudes. Le mélange d’épices est maison, en 30 minutes.",
  summary:
    "Pour 4 personnes, enrobez 600 g de blanc de poulet en lanières de cumin, paprika, origan et citron vert. Saisissez 2 poivrons et un oignon 7 minutes à feu vif, réservez, puis le poulet 6 minutes, jusqu’à 74 °C. Servez avec 8 tortillas chaudes, un avocat écrasé et de la crème. Comptez 30 minutes.",
  intro: [
    "Le sachet d’épices du supermarché contient surtout du sel, du sucre et du paprika. Trois pots du placard et un citron vert font mieux, en une minute.",
    "Tout arrive au milieu de la table et chacun se sert : tortilla, poulet, poivrons, avocat. Le plat garde ses contrastes, du chaud, du froid et un peu de croquant.",
  ],
  category: "Plat",
  cuisine: "Tex-mex",
  keywords: [
    "fajitas au poulet",
    "fajitas poulet",
    "recette fajitas maison",
    "épices à fajitas",
    "fajitas poulet poivrons",
    "tortillas au poulet",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 15 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "grande poêle en fonte ou en acier de 28 cm",
    "saladier",
    "planche et couteau réservés à la volaille",
    "torchon propre",
  ],
  ingredients: [
    {
      title: "Le poulet et les légumes",
      items: [
        { qty: 600, unit: "g", name: "blanc de poulet", step: 50 },
        { qty: 1, name: "poivron rouge", plural: "poivrons rouges", step: 1 },
        { qty: 1, name: "poivron vert", plural: "poivrons verts", step: 1 },
        { qty: 1, name: "oignon", plural: "oignons", note: "gros", step: 1 },
        { qty: 3, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 2, name: "citron vert", plural: "citrons verts", step: 1 },
      ],
    },
    {
      title: "Les épices",
      items: [
        { qty: 2, unit: "cac", name: "paprika doux", step: 1 },
        { qty: 2, unit: "cac", name: "cumin moulu", step: 1 },
        { qty: 1, unit: "cac", name: "origan séché", step: 1 },
        { qty: 1, unit: "pincee", name: "piment en poudre", step: 1 },
        { qty: 1.5, unit: "cac", name: "sel fin", step: 0.5 },
      ],
    },
    {
      title: "À table",
      items: [
        { qty: 8, name: "tortilla de blé", plural: "tortillas de blé", note: "de 20 cm", step: 1 },
        { qty: 1, name: "avocat", plural: "avocats", note: "mûr", step: 1 },
        { qty: 100, unit: "g", name: "crème épaisse", step: 10 },
        { qty: 8, unit: "brin", name: "coriandre fraîche", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La préparation",
      steps: [
        {
          title: "Trancher les légumes",
          text: "Coupez les poivrons en lanières de 5 mm et l’oignon en fines rondelles. Réservez-les, puis passez au poulet sur la même planche.",
        },
        {
          title: "Épicer le poulet",
          text: "Coupez le poulet en lanières de 1,5 cm, sans le rincer. Mélangez-le avec toutes les épices, le sel, {1 cuillerée à soupe} d’huile et {1 cuillerée à soupe} de jus de citron vert. Lavez la planche, le couteau et vos mains.",
          tip: "Le poulet peut attendre 2 heures au réfrigérateur ainsi. Pas davantage : le citron vert attaque sa surface.",
        },
        {
          title: "Préparer la garniture",
          text: "Écrasez l’avocat à la fourchette avec {1 cuillerée à soupe} de jus de citron vert et une pincée de sel. Versez la crème dans un bol, effeuillez la coriandre.",
        },
      ],
    },
    {
      title: "La cuisson",
      steps: [
        {
          title: "Griller les poivrons",
          text: "Chauffez {1 cuillerée à soupe} d’huile à feu vif. Faites sauter les poivrons et l’oignon 7 minutes, sans trop remuer. Ils noircissent un peu sur les bords et restent souples. Réservez-les.",
          timer: { minutes: 7, label: "Poivrons et oignon" },
        },
        {
          title: "Saisir le poulet",
          text: "Versez le reste d’huile et étalez le poulet en une couche. Laissez dorer 2 minutes, retournez, puis poursuivez 4 minutes, soit 6 minutes en tout. Aucune trace rose au centre, 74 °C à cœur.",
          timer: { minutes: 6, label: "Poulet saisi" },
        },
        {
          title: "Chauffer les tortillas",
          text: "Remettez les légumes avec le poulet, hors du feu. Passez les tortillas 20 secondes par face dans une poêle sèche et empilez-les dans un torchon plié : elles restent souples.",
        },
        {
          title: "Rouler à table",
          text: "Étalez un peu d’avocat au centre d’une tortilla, ajoutez poulet, poivrons, crème et coriandre. Repliez le bas, puis les côtés, et mangez aussitôt.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le citron vert, en petite dose",
      text: "L’acide modifie les protéines en surface et aide les épices à s’accrocher. Trop longtemps, il les serre et rend le poulet farineux. Quelques minutes suffisent, 2 heures sont un maximum.",
    },
    {
      title: "Pourquoi un feu vif",
      text: "Les traces brunes des poivrons et du poulet viennent de réactions qui démarrent vers 140 °C. Une poêle tiède ou trop pleine reste à 100 °C, tant qu’il y a de l’eau à évaporer.",
    },
  ],
  tips: [
    "Ne mélangez pas les poivrons crus et le poulet : ils n’ont pas le même temps de cuisson.",
    "Une poêle en fonte garde sa chaleur et marque mieux les légumes.",
    "Le torchon plié garde les tortillas souples une dizaine de minutes.",
    "Pressez les quartiers de citron vert restants sur le poulet, au moment de rouler.",
  ],
  mistakes: [
    "Remplir la poêle : le poulet bout dans son jus. Faites deux tournées si elle mesure moins de 28 cm.",
    "Servir les tortillas froides : elles cassent en se pliant. Vingt secondes par face suffisent.",
    "Trop garnir : la fajita se déchire. Trois cuillerées de garniture par tortilla de 20 cm.",
    "Réutiliser le saladier du poulet cru pour servir : prenez un plat propre.",
  ],
  variations: [
    {
      title: "Au bœuf",
      text: "Remplacez le poulet par 600 g de bavette en lanières coupées contre le grain, saisies 2 à 3 minutes en deux tournées.",
    },
    {
      title: "Sans viande",
      text: "Doublez les poivrons et ajoutez 250 g de haricots noirs cuits, réchauffés dans la poêle avec les épices.",
    },
    {
      title: "Avec une sauce fraîche",
      text: "Mélangez 2 tomates en petits dés, un demi-oignon rouge haché, de la coriandre et du citron vert.",
    },
  ],
  storage:
    "Poulet et poivrons se gardent 2 jours au réfrigérateur, séparés des tortillas. Réchauffez-les à la poêle, jusqu’à ce qu’ils soient brûlants. L’avocat écrasé noircit : préparez-le au dernier moment.",
  pairing:
    "Un beaujolais, rouge léger aux notes de fraise et de cerise, servi à 13 °C ; ou une citronnade au citron vert. Du riz ou une salade de maïs complètent le repas.",
  faq: [
    {
      q: "Quelle différence entre fajitas et tacos ?",
      a: "Les fajitas se servent en pièces détachées, avec des tortillas de blé souples et des lanières grillées avec des poivrons. Les tacos sont plus petits, sur des tortillas de maïs, et arrivent déjà garnis.",
    },
    {
      q: "Que mettre dans un mélange d’épices à fajitas ?",
      a: "Du paprika, du cumin, de l’origan, une pincée de piment et du sel. Pour 600 g de poulet : 2 cuillerées à café de paprika, 2 de cumin et 1 d’origan. Une pincée d’ail en poudre s’ajoute bien.",
    },
    {
      q: "Comment garder le poulet tendre ?",
      a: "Coupez-le en lanières de 1,5 cm, saisissez-le à feu vif et arrêtez dès 74 °C à cœur, après 6 minutes environ. Le blanc de poulet sèche dans la minute qui suit.",
    },
    {
      q: "Peut-on préparer les fajitas à l’avance ?",
      a: "Coupez tout le matin et épicez le poulet au plus 2 heures avant, au réfrigérateur. La cuisson ne prend qu’un quart d’heure et se fait au dernier moment.",
    },
  ],
  nutrition: { calories: 655, protein: 44, fat: 30, saturatedFat: 10, carbs: 48, sugar: 9, fiber: 6, sodium: 1230 },
  annotations: { hero: "du poulet marqué par le feu vif", detail: "une tortilla souple, roulée à table" },
  images: {
    heroAlt: "Lanières de poulet grillé sur des poivrons rouges et verts, entourées de tortillas et de bols de sauce",
    detailAlt: "Tortilla roulée sur une plaque noire avec du poulet grillé, des poivrons et de l’oignon",
    credits: {
      hero: {
        photographer: "Dave Garcia",
        url: "https://www.pexels.com/photo/mexican-cuisine-fajitas-with-tortillas-and-sauces-32375350/",
      },
      detail: {
        photographer: "Bams Awey",
        url: "https://www.pexels.com/photo/meats-and-vegetables-on-black-oval-sizzling-plate-2015191/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#DB583A", onAccent: "#1B1712", ink: "#AB452D", tint: "#FBEBE7", deep: "#160906", focus: "50% 50%" },
});
