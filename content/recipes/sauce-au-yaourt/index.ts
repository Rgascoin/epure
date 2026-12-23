import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-au-yaourt
 */
export default defineRecipe({
  slug: "sauce-au-yaourt",
  title: "Sauce au yaourt et aux herbes",
  seoTitle: "Sauce au yaourt et aux herbes, fraîche en 10 minutes",
  tagline: "Bien froide, à côté du gril.",
  description:
    "Sauce au yaourt et aux herbes pour 6 : 250 g de yaourt grec, menthe, ciboulette, aneth, citron et ail. 10 minutes de travail, 20 minutes au frais.",
  summary:
    "Pour 6 personnes, soit environ 30 cl, mélangez 250 g de yaourt grec avec 1 cuillère à soupe d’huile d’olive, 1 cuillère à soupe de jus de citron, une demi-gousse d’ail râpée et 3 cuillères à soupe d’herbes hachées. Salez, laissez 20 minutes au réfrigérateur et goûtez à nouveau. Comptez 30 minutes. Elle se garde 2 jours et accompagne grillades, légumes rôtis et poisson.",
  intro: [
    "C’est la sauce des grillades et des légumes rôtis, celle qui rafraîchit une assiette sans l’alourdir. Du yaourt grec, une poignée d’herbes, du citron, un peu d’ail. Rien ne cuit.",
    "Elle peut rater quand même. Un yaourt trop liquide coule au fond de l’assiette, et trop d’ail cru écrase tout le reste une demi-heure plus tard.",
    "Prenez du yaourt grec, épais, et une demi-gousse, pas plus. Puis laissez-la au frais vingt minutes avant de juger : les herbes et l’ail se répandent, le sel fond, et le goût change vraiment.",
  ],
  category: "Sauce",
  cuisine: "Méditerranéenne",
  keywords: [
    "sauce au yaourt",
    "sauce yaourt herbes",
    "sauce yaourt grec",
    "sauce yaourt citron menthe",
    "sauce blanche au yaourt",
    "sauce froide pour grillades",
    "sauce légère pour légumes",
    "sauce yaourt pour poisson",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 0, rest: 20 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["ete", "barbecue"],
  equipment: ["bol moyen", "râpe fine", "couteau bien affûté", "cuillère ou petit fouet"],
  ingredients: [
    {
      items: [
        { qty: 1, unit: "cas", name: "menthe", note: "feuilles hachées", step: 0.5 },
        { qty: 1, unit: "cas", name: "ciboulette", note: "ciselée", step: 0.5 },
        { qty: 1, unit: "cas", name: "aneth", note: "haché", step: 0.5 },
        { qty: 250, unit: "g", name: "yaourt grec", note: "nature, au lait entier", step: 10 },
        { qty: 1, unit: "cas", name: "huile d’olive", step: 0.5 },
        { qty: 1, unit: "cas", name: "jus de citron", step: 0.5 },
        { qty: 0.5, unit: "gousse", name: "ail", note: "dégermée", step: 0.5 },
        { qty: 3, unit: "pincee", name: "sel fin", step: 1 },
        { qty: 4, unit: "tour", name: "poivre", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Hacher les herbes",
          text: "Lavez les herbes et séchez-les bien dans un torchon. Ciselez la ciboulette, hachez la menthe et l’aneth au couteau, en quelques passages seulement : trop hachées, elles noircissent et rendent de l’eau.",
        },
        {
          title: "Détendre le yaourt",
          text: "Videz le petit-lait qui flotte sur le yaourt, puis mettez le yaourt dans le bol. Ajoutez l’huile et le citron et mélangez à la cuillère, sans battre, jusqu’à une crème lisse et brillante.",
          tip: "Ne fouettez pas fort : le gel du yaourt se casse et la sauce devient liquide.",
        },
        {
          title: "Assaisonner",
          text: "Râpez l’ail très finement au-dessus du bol. Ajoutez les herbes, le sel et le poivre, et mélangez. À ce stade, la sauce paraît un peu fade, c’est normal.",
        },
        {
          title: "Laisser au frais",
          text: "Couvrez et placez 20 minutes au réfrigérateur. Goûtez alors seulement, puis corrigez le sel ou le citron. Servez froid, avec un filet d’huile d’olive et quelques feuilles de menthe.",
          timer: { minutes: 20, label: "Repos au frais" },
          tip: "Si la sauce accompagne une viande grillée, sortez-la au dernier moment. C’est l’écart entre le chaud et le froid qui fait son intérêt.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le yaourt grec tient mieux",
      text: "Le yaourt est un gel de protéines du lait qui retient de l’eau. Le yaourt grec est égoutté ou enrichi : il contient plus de matière sèche, donc un gel plus serré. Il se dilue moins au contact du citron et des légumes chauds.",
    },
    {
      title: "Le repos change le goût",
      text: "Beaucoup d’arômes des herbes et de l’ail se dissolvent dans le gras. L’huile et le lait entier les captent peu à peu. Vingt minutes suffisent pour que la sauce ait le même goût partout.",
    },
    {
      title: "Le yaourt calme le piquant",
      text: "La capsaïcine du piment se dissout mal dans l’eau, mais bien dans le gras. Les protéines du lait la captent aussi et l’éloignent des récepteurs de la langue. D’où ce réflexe de servir du yaourt avec un plat épicé.",
    },
  ],
  tips: [
    "Pas de yaourt grec ? Égouttez 400 g de yaourt nature une heure au réfrigérateur, dans une passoire garnie d’un linge propre.",
    "Des herbes surgelées dépannent. Ajoutez-les encore gelées et prolongez un peu le repos.",
    "Faites-en un lit sous des légumes rôtis : étalez la sauce dans le plat et posez les légumes chauds dessus.",
    "Gardez la moitié du citron pour la fin. L’acidité du yaourt varie beaucoup d’une marque à l’autre.",
  ],
  mistakes: [
    "Prendre un yaourt à 0 % : la sauce est aigre et rend de l’eau. Le lait entier fait toute la différence.",
    "Mettre une gousse d’ail entière : au bout d’une demi-heure, on ne sent plus qu’elle. Ajoutez du yaourt pour rattraper.",
    "La verser dans une poêle chaude : le yaourt tranche en grains. Elle se sert froide, à côté ou par-dessus, hors du feu.",
    "La laisser sur la table du barbecue : c’est un produit laitier frais. Pas plus de 2 heures dehors, 1 heure s’il fait chaud.",
  ],
  variations: [
    {
      title: "Sans lait",
      text: "Remplacez le yaourt grec par 250 g de yaourt de soja nature non sucré, et ajoutez une demi-cuillère à soupe d’huile. La sauce est un peu plus fluide.",
    },
    {
      title: "En vinaigrette crémeuse",
      text: "Ajoutez 1 cuillère à café de moutarde et 2 cuillères à soupe d’eau. Elle devient assez coulante pour assaisonner une salade de pommes de terre ou de concombre.",
    },
    {
      title: "Au labo des sauces",
      text: "Au concombre, au cumin, au tahin, à la feta ou à la harissa : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "2 jours au réfrigérateur, dans une boîte fermée. Un peu d’eau remonte à la surface : remuez, ou videz-la. Ne la laissez pas plus de 2 heures à température ambiante, 1 heure s’il fait chaud, et jetez ce qui a passé le repas dehors. Elle ne se congèle pas, le yaourt devient granuleux.",
  pairings: [
    { slug: "brochettes-de-poulet", role: "with", why: "bien froide, à côté des brochettes brûlantes" },
    { slug: "legumes-rotis-au-four", role: "with", why: "en lit sous les légumes chauds, ou en filet dessus" },
    { slug: "saumon-au-four", role: "with", why: "froide, avec plus d’aneth, à côté du pavé" },
    { slug: "curry-de-legumes", role: "with", why: "une cuillerée dans l’assiette, pour adoucir les épices" },
    { slug: "gigot-d-agneau", role: "with", why: "froide et riche en menthe, avec les tranches" },
    { slug: "shakshuka", role: "with", why: "une cuillerée au bord de la poêle, hors du feu" },
    { slug: "pois-chiches-epinards-coco", role: "with", why: "une cuillerée froide, pour adoucir les épices" },
  ],
  lab: {
    makes: "environ 30 cl, de quoi accompagner 6 personnes",
    dial: {
      label: "Acidité",
      steps: [
        {
          id: "douce",
          label: "douce",
          set: { "jus de citron": 0.5 },
          effect:
            "Avec une demi-cuillère de citron, on sent d’abord le lait et les herbes. La sauce est aussi un peu plus épaisse.",
          use: "un curry, un plat épicé, des enfants",
        },
        {
          id: "vive",
          label: "équilibrée",
          base: true,
          effect: "1 cuillère à soupe de citron pour 250 g de yaourt : fraîche, sans faire grimacer.",
          use: "des brochettes, des légumes rôtis, un poisson",
        },
        {
          id: "acidulee",
          label: "acidulée",
          set: { "jus de citron": 2 },
          effect:
            "Avec 2 cuillères de citron, elle réveille une viande grasse. Elle est plus fluide : gardez un yaourt bien égoutté.",
          use: "un agneau grillé, un poisson gras, des falafels",
        },
      ],
    },
    additions: [
      {
        id: "concombre",
        label: "concombre",
        name: "Sauce façon tzatziki",
        items: [{ qty: 150, unit: "g", name: "concombre", note: "râpé, salé et pressé", step: 10 }],
        how: "Râpez le concombre, salez-le, laissez-le rendre son eau un quart d’heure, puis pressez-le fort avant de le mélanger.",
        effect: "Fraîche et croquante, pour des grillades ou du pain pita.",
        caution: "Elle rend de l’eau : mangez-la dans la journée.",
      },
      {
        id: "cumin",
        label: "cumin",
        name: "Sauce au yaourt et au cumin",
        items: [{ qty: 1, unit: "cac", name: "cumin moulu", step: 0.5 }],
        how: "Chauffez le cumin quelques secondes dans une poêle sèche, laissez-le refroidir, puis mélangez-le à la sauce.",
        effect: "Une note chaude, pour des carottes rôties, de l’agneau ou un curry.",
      },
      {
        id: "tahin",
        label: "tahin",
        name: "Sauce yaourt et tahin",
        items: [{ qty: 2, unit: "cas", name: "tahin", note: "purée de sésame", step: 0.5 }],
        how: "Délayez le tahin avec le citron avant d’ajouter le yaourt, puis détendez avec un peu d’eau froide si la sauce serre.",
        effect: "Plus ronde et plus épaisse, pour des légumes rôtis ou des falafels.",
        caution: "Contient du sésame, un allergène majeur.",
      },
      {
        id: "feta",
        label: "feta",
        name: "Sauce yaourt et feta",
        items: [{ qty: 80, unit: "g", name: "feta", note: "émiettée", step: 10 }],
        how: "Écrasez la feta à la fourchette avec l’huile, ajoutez le reste, et ne salez qu’après avoir goûté.",
        effect: "Salée et dense, elle devient presque une tartinade.",
      },
      {
        id: "harissa",
        label: "harissa",
        name: "Sauce au yaourt et à la harissa",
        items: [{ qty: 1, unit: "cac", name: "harissa", step: 0.5 }],
        how: "Marbrez la sauce terminée avec la harissa, sans la mélanger tout à fait.",
        effect: "Le piquant arrive par endroits et le yaourt l’adoucit aussitôt.",
      },
    ],
    blends: [
      {
        with: ["concombre", "cumin"],
        name: "Sauce façon raïta",
        text: "Concombre et cumin dans le yaourt : c’est l’esprit de la raïta indienne, servie avec un curry ou un riz épicé pour calmer le feu.",
      },
    ],
  },
  faq: [
    {
      q: "Quel yaourt choisir pour une sauce au yaourt ?",
      a: "Un yaourt grec nature au lait entier. Il est épais et peu acide. Un yaourt nature ordinaire convient s’il est égoutté une heure ; un yaourt à 0 % donne une sauce aigre et liquide.",
    },
    {
      q: "Comment épaissir une sauce au yaourt ?",
      a: "Égouttez le yaourt avant de commencer. Si elle est déjà faite, ajoutez une ou deux cuillères à soupe de yaourt grec, de fromage frais ou de tahin, puis remettez-la au froid.",
    },
    {
      q: "Combien de temps se garde une sauce au yaourt ?",
      a: "2 jours au réfrigérateur, dans une boîte fermée. Avec du concombre, mangez-la le jour même, il rend de l’eau. Jetez ce qui est resté plus de 2 heures sur la table.",
    },
    {
      q: "Quelles herbes mettre dans une sauce au yaourt ?",
      a: "Menthe, ciboulette et aneth pour l’équilibre. L’aneth seul va au poisson, la menthe à l’agneau, la coriandre aux plats épicés. Comptez toujours 3 cuillères à soupe d’herbes hachées en tout.",
    },
    {
      q: "Peut-on chauffer une sauce au yaourt ?",
      a: "Non, elle tranche : les protéines se resserrent et l’eau se sépare. Pour une sauce chaude, délayez d’abord une cuillère à café de fécule dans le yaourt froid et chauffez très doucement, sans bouillir.",
    },
  ],
  nutrition: { calories: 72, protein: 2, fat: 6.4, saturatedFat: 2.9, carbs: 1.8, sugar: 1.7, fiber: 0.1, sodium: 120 },
  annotations: { hero: "glacée, à côté du brûlant", detail: "un filet d’huile pour finir" },
  images: {
    heroAlt:
      "Sauce au yaourt épaisse dans un bol blanc, avec menthe fraîche, huile d’olive et épices, pain pita à côté",
    detailAlt: "Sauce au yaourt et aux herbes dans un bol carré, huile d’olive au centre, menthe et olives vertes",
    credits: {
      hero: {
        photographer: "Shameel mukkath",
        url: "https://www.pexels.com/photo/a-bowl-of-yogurt-with-olives-and-mint-leaves-14930619/",
      },
      detail: {
        photographer: "Shameel mukkath",
        url: "https://www.pexels.com/photo/tzatziki-in-a-ceramic-bowl-5191839/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: { accent: "#8FBF9A", onAccent: "#1B1712", ink: "#2F6340", tint: "#EFF7F1", deep: "#0B140E", focus: "58% 48%" },
});
