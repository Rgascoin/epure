import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t pesto
 */
export default defineRecipe({
  slug: "pesto",
  title: "Pesto au basilic",
  seoTitle: "Pesto au basilic maison, au mortier ou au mixeur",
  tagline: "Le pilon écrase, la lame coupe.",
  description:
    "Pesto au basilic maison pour 4 : 60 g de feuilles, 30 g de pignons, 50 g de parmesan, 10 cl d’huile d’olive. En 20 minutes, au mortier ou au mixeur.",
  summary:
    "Pour 4 personnes, soit environ 200 g, pilez une demi-gousse d’ail avec une pincée de gros sel, puis 30 g de pignons, puis 60 g de feuilles de basilic en tournant. Ajoutez 50 g de parmesan râpé et 10 cl d’huile d’olive douce en filet. Comptez 20 minutes au mortier, 10 au mixeur par à-coups. Le pesto se garde 3 jours au réfrigérateur, couvert d’huile, et 3 mois au congélateur.",
  intro: [
    "Le pesto vient de Ligurie, et son nom de l’italien « pestare », piler. Basilic, pignons, ail, fromage, huile d’olive : cinq ingrédients crus, écrasés jusqu’à former une pâte verte et parfumée.",
    "Il rate surtout par excès de zèle. Un mixeur qui tourne trop longtemps chauffe les feuilles : le vert vire au kaki et le goût à l’amer.",
    "Le mortier reste la meilleure façon de faire. Il demande dix minutes de bras. Le mixeur marche aussi, à condition d’y aller par petits coups.",
  ],
  category: "Sauce",
  cuisine: "Italienne",
  keywords: [
    "pesto",
    "pesto maison",
    "recette pesto",
    "pesto au basilic",
    "pesto au mortier",
    "pesto au mixeur",
    "pesto genovese",
    "conserver le pesto",
    "congeler le pesto",
    "pesto sans pignons",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 0 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Printemps", "Été"],
  tags: ["ete"],
  equipment: [
    "mortier d’environ 15 cm et son pilon, ou petit mixeur",
    "râpe fine",
    "essoreuse ou torchon propre",
    "bocal de 25 cl",
  ],
  ingredients: [
    {
      items: [
        { qty: 0.5, unit: "gousse", name: "ail", note: "dégermée", step: 0.5 },
        { qty: 1, unit: "pincee", name: "gros sel", step: 1 },
        { qty: 30, unit: "g", name: "pignons de pin", note: "fruit à coque", step: 5 },
        { qty: 60, unit: "g", name: "feuilles de basilic", note: "2 gros bouquets, sans les tiges", step: 5 },
        { qty: 50, unit: "g", name: "parmesan râpé", note: "râpé fin, au dernier moment", step: 5 },
        { qty: 10, unit: "cl", name: "huile d’olive", note: "douce et fruitée", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Le pesto au mortier",
      steps: [
        {
          title: "Laver et sécher",
          text: "Détachez les feuilles de basilic, rincez-les à l’eau froide et séchez-les bien, à l’essoreuse puis dans un torchon, sans les froisser. La moindre goutte d’eau les ferait noircir. Râpez le parmesan.",
        },
        {
          title: "Piler l’ail et les pignons",
          text: "Dans le mortier, écrasez l’ail avec le gros sel jusqu’à une pommade. Ajoutez les pignons et pilez-les : vous devez obtenir une pâte crémeuse, encore un peu granuleuse.",
        },
        {
          title: "Écraser le basilic",
          text: "Ajoutez les feuilles par petites poignées. Tournez le pilon contre la paroi, en frottant plutôt qu’en frappant, environ 5 minutes. Les feuilles rendent leur jus et se défont en une pâte vert vif.",
          timer: { minutes: 5, label: "Basilic au pilon" },
          tip: "Le gros sel sert de râpe. Si les feuilles glissent, ajoutez-en trois ou quatre grains.",
        },
        {
          title: "Ajouter fromage et huile",
          text: "Incorporez le parmesan à la cuillère, puis versez l’huile en filet en mélangeant. Le pesto est prêt quand il tombe de la cuillère en paquet souple. Goûtez avant de saler, le fromage l’est déjà.",
          tip: "Au mixeur : pignons, ail et la moitié de l’huile d’abord, puis le basilic par impulsions courtes. Fromage et reste d’huile à la cuillère.",
        },
        {
          title: "Couvrir et réserver",
          text: "Utilisez-le tout de suite, ou tassez-le dans un bocal propre, sans bulles d’air, et couvrez-le d’un doigt d’huile. Fermez et mettez au réfrigérateur.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Écraser ou couper",
      text: "Le parfum du basilic est contenu dans de minuscules glandes à la surface des feuilles. Le pilon les écrase et les mêle à l’huile, qui retient leurs arômes. La lame d’un mixeur coupe net, chauffe et incorpore de l’air, ce qui accélère l’oxydation.",
    },
    {
      title: "Pourquoi il noircit",
      text: "Quand la feuille est abîmée, des enzymes réagissent avec l’oxygène et forment des pigments bruns, comme sur une pomme coupée. L’huile limite le contact avec l’air, et le froid ralentit la réaction. Un pesto foncé en surface reste bon.",
    },
    {
      title: "Une pâte plus qu’une émulsion",
      text: "Dans le pesto, l’huile entoure des morceaux de feuilles, de pignons et de fromage. Rien ne la lie vraiment, et elle remonte au repos : il suffit de remuer. C’est l’eau de cuisson des pâtes, pleine d’amidon, qui en fait une sauce crémeuse.",
    },
  ],
  tips: [
    "Choisissez des bouquets à petites feuilles tendres. Les grandes feuilles épaisses ont parfois un goût de menthe.",
    "Goûtez un pignon avant de commencer : rance, il gâcherait tout.",
    "Pour les pâtes, délayez le pesto avec un peu d’eau de cuisson, hors du feu, dans un saladier.",
    "Remplacez un tiers du parmesan par du pecorino pour un goût plus vif et plus salé.",
  ],
  mistakes: [
    "Chauffer le pesto : il brunit, et le fromage fait des fils. Il s’ajoute toujours hors du feu.",
    "Mixer jusqu’à une crème lisse : il devient tiède, terne et amer. Arrêtez-vous quand il reste de petits morceaux.",
    "Un basilic mal séché : le pesto noircit et se garde mal. Si vous avez un doute, étalez les feuilles sur un torchon quelques instants de plus.",
    "Utiliser une huile très ardente : son amertume couvre le basilic. Une huile fruitée douce, ou à moitié coupée d’huile neutre, passe mieux.",
  ],
  variations: [
    {
      title: "Sans fruits à coque",
      text: "Remplacez les pignons par 30 g de graines de tournesol grillées à sec. Le goût est plus terreux et la texture la même.",
    },
    {
      title: "Sans fromage",
      text: "Supprimez le parmesan, passez à 50 g de pignons et ajoutez 2 cuillères à soupe de levure maltée en paillettes. Salez un peu plus.",
    },
    {
      title: "Au labo des sauces",
      text: "Épais ou coulant, aux noix, à la pistache, à la roquette ou aux tomates séchées : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "3 jours au réfrigérateur, dans un bocal propre, couvert d’huile. Remettez une fine couche d’huile chaque fois que vous en prenez. 3 mois au congélateur, en bac à glaçons. Ne le gardez jamais à température ambiante : l’ail et les herbes crus sous l’huile présentent un risque de botulisme.",
  pairings: [
    { slug: "pates-au-pesto", role: "base", why: "délayé à l’eau de cuisson, il fait toute la sauce" },
    { slug: "gnocchis-maison", role: "with", why: "hors du feu, à la place du beurre de sauge" },
    { slug: "minestrone", role: "with", why: "une cuillerée au centre du bol, au moment de servir" },
    { slug: "carpaccio-de-boeuf", role: "with", why: "détendu d’un filet d’huile, à la place du citron" },
    { slug: "saumon-au-four", role: "with", why: "froid, une cuillerée sur le pavé sorti du four" },
    { slug: "gnocchis-poeles-aux-champignons", role: "with", why: "une cuillerée hors du feu, à la place du citron" },
  ],
  lab: {
    makes: "environ 200 g, de quoi napper 400 g de pâtes",
    dial: {
      label: "Fluidité",
      steps: [
        {
          id: "epais",
          label: "épais",
          set: { "huile d’olive": 7 },
          effect:
            "Avec 7 cl d’huile, il se tartine et ne coule pas. Au mixeur, raclez souvent les bords : il a peu de liquide pour tourner.",
          use: "des tartines, un sandwich, une farce",
        },
        {
          id: "classique",
          label: "classique",
          base: true,
          effect:
            "10 cl d’huile : il tombe de la cuillère en paquet souple et se délaie facilement à l’eau de cuisson.",
          use: "des pâtes, des gnocchis, une soupe",
        },
        {
          id: "coulant",
          label: "coulant",
          set: { "huile d’olive": 14 },
          effect: "Avec 14 cl d’huile, il se verse en filet. Remuez avant de servir, l’huile remonte.",
          use: "un carpaccio, des légumes grillés, un poisson",
        },
      ],
    },
    additions: [
      {
        id: "noix",
        label: "noix",
        name: "Pesto aux noix",
        items: [{ qty: 30, unit: "g", name: "cerneaux de noix", step: 5 }],
        replaces: ["pignons de pin"],
        how: "Pilez les noix à la place des pignons, après l’ail, en frottant d’abord leur peau dans un torchon.",
        effect: "Plus rustique, moins cher, avec une légère amertume.",
        caution: "Contient des fruits à coque.",
        excludes: ["pistaches"],
      },
      {
        id: "pistaches",
        label: "pistaches",
        name: "Pesto à la pistache",
        items: [{ qty: 40, unit: "g", name: "pistaches non salées", note: "décortiquées", step: 5 }],
        replaces: ["pignons de pin"],
        how: "Pilez les pistaches à la place des pignons, jusqu’à une pâte grossière, avant d’ajouter le basilic.",
        effect: "Plus doux et plus gras, très bon avec des gnocchis ou un poisson.",
        caution: "Contient des fruits à coque.",
        excludes: ["noix"],
      },
      {
        id: "roquette",
        label: "roquette",
        name: "Pesto de roquette",
        items: [{ qty: 60, unit: "g", name: "roquette", note: "lavée et bien séchée", step: 5 }],
        replaces: ["feuilles de basilic"],
        how: "Pilez ou mixez la roquette à la place du basilic, en deux fois : elle prend beaucoup de volume.",
        effect: "Poivré et un peu amer, pour une viande froide ou des pâtes courtes.",
      },
      {
        id: "tomates-sechees",
        label: "tomates séchées",
        name: "Pesto aux tomates séchées",
        items: [{ qty: 60, unit: "g", name: "tomates séchées à l’huile", note: "égouttées, hachées", step: 10 }],
        how: "Ajoutez-les avant le fromage et pilez-les avec le basilic. Goûtez avant de saler.",
        effect: "Un pesto rouge sombre, sucré et salé, plus corsé.",
      },
      {
        id: "citron",
        label: "zeste de citron",
        name: "Pesto au citron",
        items: [
          { qty: 1, name: "citron non traité", plural: "citrons non traités", note: "le zeste seulement", step: 1 },
        ],
        how: "Râpez le zeste dans le pesto terminé. Évitez le jus, l’acidité ternit le vert du basilic.",
        effect: "Plus frais, pour un poisson ou des pâtes d’été.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Combien de temps se garde le pesto maison ?",
      a: "3 jours au réfrigérateur, tassé dans un bocal propre et couvert d’huile. Au congélateur, 3 mois. Ne le laissez pas à température ambiante : des herbes et de l’ail crus sous l’huile, au chaud, peuvent permettre au botulisme de se développer.",
    },
    {
      q: "Faut-il griller les pignons pour le pesto ?",
      a: "Non, dans la version ligure ils sont crus, et le pesto reste plus doux. Grillés 2 à 3 minutes à sec, ils donnent un goût de noisette plus marqué. Laissez-les alors refroidir avant de les piler.",
    },
    {
      q: "Peut-on faire du pesto sans pignons ?",
      a: "Oui, avec des noix, des pistaches, des amandes ou des noix de cajou, en même quantité. En cas d’allergie aux fruits à coque, prenez des graines de tournesol.",
    },
    {
      q: "Le pesto est-il végétarien ?",
      a: "Non, pas au sens strict avec du vrai parmesan, fait avec de la présure animale. Choisissez un fromage à pâte dure à la présure végétale ou microbienne, et il le devient.",
    },
    {
      q: "Avec quoi manger du pesto, à part des pâtes ?",
      a: "Des gnocchis, un minestrone, un poisson au four, un carpaccio, des tomates à la mozzarella, une omelette ou un sandwich. Ajoutez-le toujours à la fin, sans le cuire.",
    },
  ],
  nutrition: {
    calories: 312,
    protein: 6,
    fat: 31.6,
    saturatedFat: 5.8,
    carbs: 1.2,
    sugar: 0.4,
    fiber: 0.8,
    sodium: 260,
  },
  annotations: { hero: "un doigt d’huile par-dessus", detail: "encore un peu grumeleux" },
  images: {
    heroAlt:
      "Pesto au basilic dans un bocal en verre avec une cuillère, entouré de feuilles de basilic et de gousses d’ail",
    detailAlt: "Bocal de pesto vu de dessus, à la texture grumeleuse, avec du basilic frais et deux gousses d’ail",
    credits: {
      hero: {
        photographer: "thea a",
        url: "https://www.pexels.com/photo/pesto-sauce-in-clear-glass-jar-with-basil-leaves-5604816/",
      },
      detail: {
        photographer: "thea a",
        url: "https://www.pexels.com/photo/pesto-sauce-in-glass-jar-with-basil-leaves-5604824/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: { accent: "#7FA03C", onAccent: "#1B1712", ink: "#455F14", tint: "#F2F6E6", deep: "#0F140A", focus: "60% 45%" },
});
