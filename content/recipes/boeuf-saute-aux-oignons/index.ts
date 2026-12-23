import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "boeuf-saute-aux-oignons",
  title: "Bœuf sauté aux oignons",
  seoTitle: "Bœuf sauté aux oignons, façon wok, en 30 minutes",
  tagline: "Une minute de feu vif par tournée.",
  description:
    "Bœuf sauté aux oignons pour 4 : 500 g de rumsteck en lamelles, trois oignons, une carotte et une sauce au soja. Saisi au wok, prêt en 30 minutes.",
  summary:
    "Pour 4 personnes, coupez 500 g de rumsteck en lamelles de 3 mm contre le grain et enrobez-les de sauce soja et de fécule. Saisissez-les en deux tournées d’une minute, réservez, puis faites dorer 3 oignons et une carotte 6 minutes. Remettez la viande avec la sauce et des oignons nouveaux. Prêt en 30 minutes, à servir avec du riz.",
  intro: [
    "Dans les restaurants asiatiques, il arrive fumant, avec des oignons à peine fondus et une sauce brune qui colle au riz. À la maison, il tient à deux gestes : la coupe et le feu.",
    "Les lamelles se taillent fines, contre le grain de la viande. Elles passent ensuite très peu de temps au wok, par petites quantités, sans quoi elles bouillent et durcissent.",
  ],
  category: "Plat",
  cuisine: "Chinoise",
  keywords: [
    "bœuf sauté aux oignons",
    "bœuf aux oignons",
    "bœuf aux oignons chinois",
    "émincé de bœuf sauté",
    "wok de bœuf",
    "bœuf sauce soja oignons",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 18, cook: 12 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["wok de 32 cm ou grande sauteuse", "couteau bien aiguisé", "saladier", "petit bol"],
  ingredients: [
    {
      title: "La viande",
      items: [
        { qty: 500, unit: "g", name: "rumsteck", note: "ou bavette, en un morceau", step: 50 },
        { qty: 1, unit: "cas", name: "sauce soja", step: 1 },
        { qty: 1, unit: "cas", name: "fécule de maïs", step: 1 },
      ],
    },
    {
      title: "La garniture",
      items: [
        { qty: 3, name: "oignon", plural: "oignons", note: "environ {350 g}", step: 1 },
        { qty: 1, name: "carotte", plural: "carottes", step: 1 },
        { qty: 4, name: "oignon nouveau", plural: "oignons nouveaux", step: 1 },
        { qty: 20, unit: "g", name: "gingembre frais", step: 5 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 3, unit: "cas", name: "huile neutre", note: "arachide ou tournesol", step: 1 },
      ],
    },
    {
      title: "La sauce",
      items: [
        { qty: 2, unit: "cas", name: "sauce soja", step: 1 },
        { qty: 2, unit: "cas", name: "sauce d’huître", step: 1 },
        { qty: 1, unit: "cac", name: "sucre", step: 1 },
        { qty: 80, unit: "ml", name: "eau", step: 10 },
      ],
    },
  ],
  method: [
    {
      title: "La viande et la sauce",
      steps: [
        {
          title: "Trancher contre le grain",
          text: "Repérez le sens des fibres et coupez la viande perpendiculairement, en lamelles de 3 mm. Mélangez-la avec {1 cuillerée à soupe} de sauce soja et la fécule. Laissez-la attendre pendant la découpe des légumes.",
          tip: "Un passage de 20 minutes au congélateur raffermit la viande : les tranches sont plus fines et plus régulières.",
        },
        {
          title: "Couper les oignons",
          text: "Coupez les oignons en quartiers, puis séparez les couches. Taillez la carotte en bâtonnets fins et les oignons nouveaux en tronçons de 4 cm. Hachez le gingembre et l’ail.",
        },
        {
          title: "Mélanger la sauce",
          text: "Remuez dans le bol le reste de sauce soja, la sauce d’huître, le sucre et {80 ml} d’eau.",
        },
      ],
    },
    {
      title: "Au wok",
      steps: [
        {
          title: "Saisir le bœuf",
          text: "Chauffez {1 cuillerée à soupe} d’huile à feu très vif, jusqu’à la voir fumer légèrement. Étalez la moitié de la viande, laissez-la 30 secondes, remuez 30 secondes, puis sortez-la. Recommencez avec le reste et {1 cuillerée à soupe} d’huile.",
          tip: "Elle doit être brune dehors et encore rosée dedans : elle finira de cuire dans la sauce.",
        },
        {
          title: "Dorer les oignons",
          text: "Baissez à feu vif et versez le reste d’huile. Faites sauter les oignons et la carotte 6 minutes. Les bords brunissent, le cœur reste un peu ferme.",
          timer: { minutes: 6, label: "Oignons dorés" },
        },
        {
          title: "Lier et finir",
          text: "Ajoutez le gingembre et l’ail, remuez 20 secondes, puis remettez la viande avec son jus et versez la sauce. Laissez bouillir 2 minutes : elle nappe la viande. Coupez le feu et mêlez-y les oignons nouveaux.",
          timer: { minutes: 2, label: "La sauce nappe" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Couper contre le grain",
      text: "Les fibres du bœuf sont longues et résistantes. Tranchées en travers, elles ne mesurent plus que 3 mm et la dent les sépare sans effort. Coupée dans l’autre sens, la même viande semble dure.",
    },
    {
      title: "Des oignons doux sans sucre ajouté",
      text: "La chaleur détruit les composés soufrés piquants de l’oignon cru et concentre ses sucres. En brunissant sur les bords, ils prennent aussi des notes grillées qui donnent sa profondeur à la sauce.",
    },
  ],
  tips: [
    "Sortez la viande du réfrigérateur 15 minutes avant et épongez-la.",
    "Aérez la cuisine : un wok bien chaud fume.",
    "Goûtez avant de saler, sauce soja et sauce d’huître suffisent en général.",
    "Lancez le riz en premier, il attend mieux que la viande.",
  ],
  mistakes: [
    "Mettre toute la viande d’un coup : elle rend son jus et bout. Deux tournées sont nécessaires.",
    "Couper dans le sens des fibres : même un bon morceau devient filandreux.",
    "Laisser la viande dans le wok pendant la cuisson des oignons : elle durcit. Réservez-la à part.",
    "Utiliser une viande à mijoter, comme le paleron : elle n’a pas le temps de s’attendrir.",
  ],
  variations: [
    {
      title: "Au poivre noir",
      text: "Ajoutez 2 cuillerées à café de poivre concassé et un poivron vert en lanières avec les oignons.",
    },
    {
      title: "Au brocoli",
      text: "Remplacez la carotte par 300 g de brocoli en petits bouquets, plongés 2 minutes dans l’eau bouillante avant le wok.",
    },
    {
      title: "Sans sauce d’huître",
      text: "Mettez 1 cuillerée à soupe de sauce soja en plus et une demi-cuillerée à café de fécule. Utile en cas d’allergie aux mollusques.",
    },
  ],
  storage:
    "2 jours au réfrigérateur. Réchauffez rapidement à la poêle, jusqu’à ce que ce soit brûlant : la viande sera plus ferme. Vous pouvez aussi congeler la viande crue déjà tranchée, si elle n’a jamais été congelée.",
  pairing:
    "Un côtes-du-rhône rouge, aux notes de fruits noirs et d’épices, servi à 16 °C ; ou un thé noir fumé. Du riz blanc, et rien d’autre qu’un peu de chou croquant au vinaigre.",
  faq: [
    {
      q: "Quel morceau de bœuf choisir pour un sauté ?",
      a: "Du rumsteck, de la bavette, de la poire ou du merlan : des morceaux tendres, qui cuisent en une minute. Les morceaux à braiser, comme le paleron ou le gîte, restent durs avec une cuisson aussi courte.",
    },
    {
      q: "Pourquoi mon bœuf sauté est-il dur ?",
      a: "Trois causes possibles : une coupe dans le sens des fibres, un wok pas assez chaud ou trop plein, une cuisson trop longue. Coupez fin en travers et saisissez en deux fois.",
    },
    {
      q: "Peut-on se passer de wok ?",
      a: "Oui. Une grande poêle en acier ou en fonte, bien chaude, convient. Faites alors la viande en trois tournées.",
    },
    {
      q: "La viande peut-elle rester rosée ?",
      a: "Oui, pour des lamelles coupées dans un morceau entier. Les femmes enceintes la mangent bien cuite, à cause de la toxoplasmose : laissez alors bouillir 2 minutes de plus dans la sauce.",
    },
    {
      q: "Que contient la sauce d’huître ?",
      a: "De l’extrait d’huître, du sucre, du sel et de la fécule, souvent du blé. Elle donne une sauce brune et ronde. Elle est à éviter en cas d’allergie aux mollusques.",
    },
  ],
  nutrition: { calories: 310, protein: 30, fat: 14, saturatedFat: 3, carbs: 13, sugar: 8, fiber: 2, sodium: 1040 },
  annotations: { hero: "saisi une minute, pas plus", detail: "des lamelles coupées contre le grain" },
  images: {
    heroAlt:
      "Bœuf sauté aux oignons et à la carotte, parsemé d’oignon nouveau, dans une assiette à motifs bleu et blanc",
    detailAlt: "Lamelles de bœuf en sauce avec des tronçons d’oignon nouveau et des tranches de carotte, vues de près",
    credits: {
      hero: {
        photographer: "Collab Media",
        url: "https://www.pexels.com/photo/meat-with-vegetables-on-a-plate-15059694/",
      },
      detail: {
        photographer: "NeoBatfreak",
        url: "https://commons.wikimedia.org/wiki/File:Ginger_and_Onion_Beef_%E8%96%91%E8%94%A5%E7%89%9B%E8%82%89_(Golden_Dynasty_Chinese_Restaurant).jpg",
        source: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#C4703A", onAccent: "#1B1712", ink: "#95552C", tint: "#F8EEE7", deep: "#140B06", focus: "50% 50%" },
});
