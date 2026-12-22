import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t coulis-de-fruits-rouges
 */
export default defineRecipe({
  slug: "coulis-de-fruits-rouges",
  title: "Coulis de fruits rouges",
  seoTitle: "Coulis de fruits rouges, frais ou surgelés, en 15 min",
  tagline: "Trois ingrédients et une passoire fine.",
  description:
    "Coulis de fruits rouges pour 6 : 500 g de fruits frais ou surgelés, 80 g de sucre, du citron, 5 minutes de cuisson. Pour panna cotta et cheesecake.",
  summary:
    "Pour 6 personnes, soit environ 40 cl, portez à ébullition 500 g de fruits rouges, frais ou surgelés, avec 80 g de sucre et laissez bouillonner 5 minutes. Mixez, filtrez au-dessus d’un bol en pressant bien les pépins, puis ajoutez 1 cuillère à soupe de jus de citron. Comptez 15 minutes, plus le refroidissement. Il se garde 3 jours au réfrigérateur et épaissit en refroidissant.",
  intro: [
    "Un coulis, ce sont des fruits, du sucre et une passoire. Il réveille une panna cotta, un cheesecake ou un gâteau au chocolat, et il se fait toute l’année : les fruits surgelés conviennent aussi bien que les frais.",
    "Le nôtre cuit quelques minutes. La cuisson donne une couleur profonde et un coulis qui nappe sans rendre d’eau. Et elle est nécessaire avec des fruits surgelés, qui peuvent porter des virus que le froid ne détruit pas.",
    "Ce qui le rate, c’est de trop cuire : le goût vire à la confiture. Cinq minutes, pas plus, et le citron à la fin, hors du feu.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "coulis de fruits rouges",
    "recette coulis de fruits rouges",
    "coulis fruits rouges surgelés",
    "coulis de framboises",
    "coulis pour panna cotta",
    "coulis pour cheesecake",
    "coulis de fruits maison",
    "coulis sans pépins",
    "coulis de fraises",
  ],
  diet: ["vegetarian", "vegan", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 5 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["ete"],
  equipment: ["casserole moyenne", "mixeur plongeant", "passoire fine", "louche ou maryse", "bocal de 50 cl"],
  ingredients: [
    {
      items: [
        {
          qty: 500,
          unit: "g",
          name: "fruits rouges",
          note: "framboises, fraises, groseilles, mûres, frais ou surgelés",
          step: 50,
        },
        { qty: 80, unit: "g", name: "sucre en poudre", step: 5 },
        { qty: 1, unit: "cas", name: "jus de citron", step: 0.5 },
      ],
    },
  ],
  method: [
    {
      title: "Le coulis",
      steps: [
        {
          title: "Préparer les fruits",
          text: "Rincez rapidement les fruits frais et égouttez-les. Équeutez les fraises après les avoir lavées, égrappez les groseilles. Surgelés, ils vont directement dans la casserole, sans décongeler.",
        },
        {
          title: "Cuire à gros bouillons",
          text: "Mettez les fruits et le sucre dans la casserole. Chauffez à feu moyen en remuant, jusqu’à une vraie ébullition, puis laissez bouillonner 5 minutes. Les fruits s’effondrent, le jus devient brillant et nappe légèrement la cuillère.",
          timer: { minutes: 5, label: "Cuisson des fruits" },
          tip: "Avec des fruits surgelés, ne comptez les minutes qu’à partir de l’ébullition de toute la casserole, pas des premières bulles au bord.",
        },
        {
          title: "Mixer brièvement",
          text: "Retirez du feu et laissez les bulles se calmer. Mixez par courtes impulsions, le pied du mixeur bien au fond pour éviter les éclaboussures brûlantes, jusqu’à une purée fluide.",
          tip: "Ne mixez pas longtemps : les pépins cassés passent à travers la passoire et donnent un goût amer.",
        },
        {
          title: "Filtrer et citronner",
          text: "Versez la purée dans la passoire posée sur un bol et pressez avec le dos de la louche, en raclant aussi le dessous. Arrêtez-vous quand il ne reste que des pépins secs. Ajoutez le citron, goûtez, puis laissez refroidir et mettez au réfrigérateur.",
        },
      ],
    },
  ],
  science: [
    {
      title: "La pectine épaissit au froid",
      text: "Les fruits rouges contiennent de la pectine, surtout les groseilles. La cuisson la libère ; en présence de sucre et d’acide, elle forme un réseau léger en refroidissant. Un coulis qui paraît trop liquide dans la casserole nappe souvent très bien une fois froid.",
    },
    {
      title: "Le citron ravive le rouge",
      text: "La couleur vient de pigments, les anthocyanes, sensibles à l’acidité. En milieu acide, ils sont rouge vif ; quand l’acidité baisse, ils tirent vers le violet. Une cuillère de citron relève donc la couleur autant que le goût.",
    },
    {
      title: "Pourquoi cuire les fruits surgelés",
      text: "La congélation arrête les microbes sans les détruire. Des fruits rouges surgelés ont déjà été en cause dans des infections par des norovirus et par le virus de l’hépatite A. Une ébullition franche de quelques minutes les inactive.",
    },
  ],
  tips: [
    "Mélangez les fruits : la framboise donne le parfum, la fraise la douceur, la groseille l’acidité et la tenue.",
    "Goûtez froid avant de resucrer : le froid atténue la sensation de sucre, mais l’acidité s’arrondit aussi.",
    "Trop épais en sortant du réfrigérateur ? Une cuillère à soupe d’eau suffit à le détendre.",
    "Pour des cercles nets sur l’assiette, mettez-le dans un flacon souple à bec fin.",
  ],
  mistakes: [
    "Le laisser réduire longtemps : il prend un goût de confiture et une teinte brune. Cinq minutes d’ébullition suffisent.",
    "Utiliser des fruits surgelés sans les cuire : le froid ne tue pas les virus. Faites toujours bouillir.",
    "Laisser la moitié de la pulpe dans la passoire : le coulis est trop liquide. Pressez et raclez, c’est là que se trouve la matière.",
    "Mixer à pleine puissance pendant une minute : les pépins se brisent et le coulis devient amer et granuleux.",
  ],
  variations: [
    {
      title: "Cru, avec des fruits frais",
      text: "Seulement avec des fruits frais, bien lavés. Mixez 500 g de framboises ou de fraises avec 60 g de sucre glace et le citron, puis filtrez. Plus vif et plus liquide, il se garde 24 heures au réfrigérateur.",
    },
    {
      title: "Un seul fruit",
      text: "Avec des framboises seules, gardez 80 g de sucre. Avec des fraises mûres, descendez à 50 g. Avec des groseilles, montez à 110 g.",
    },
    {
      title: "Au labo des sauces",
      text: "Acidulé ou doux, à la vanille, à la menthe, au citron vert ou au kirsch : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "3 jours au réfrigérateur, dans un bocal propre et fermé. Fait avec des fruits frais, il se congèle 3 mois : versez-le dans un bac à glaçons, puis décongelez au réfrigérateur la quantité voulue. Un coulis décongelé ne se recongèle pas.",
  pairings: [
    { slug: "panna-cotta", role: "with", why: "froid, versé juste avant de servir" },
    { slug: "cheesecake", role: "with", why: "froid, en nappe sur la part" },
    { slug: "gateau-au-fromage-blanc", role: "with", why: "à côté de la part, pour son acidité" },
    { slug: "fondant-au-chocolat", role: "with", why: "froid, autour du fondant encore tiède" },
    { slug: "riz-au-lait", role: "with", why: "une cuillerée froide au milieu du bol" },
    { slug: "pancakes", role: "with", why: "tiède, à la place du sirop d’érable" },
    { slug: "beignets", role: "with", why: "froid, pour y tremper les beignets tièdes" },
  ],
  lab: {
    makes: "environ 40 cl, de quoi napper 6 desserts",
    dial: {
      label: "Sucre",
      steps: [
        {
          id: "acidule",
          label: "acidulé",
          set: { "sucre en poudre": 50 },
          effect:
            "Avec 50 g de sucre, l’acidité du fruit passe devant. Il est aussi un peu plus fluide, le sucre participe à la tenue.",
          use: "un dessert déjà sucré, un fondant au chocolat, une meringue",
        },
        {
          id: "equilibre",
          label: "équilibré",
          base: true,
          effect: "80 g de sucre pour 500 g de fruits : on sent d’abord le fruit, sans grimacer.",
          use: "une panna cotta, un cheesecake, un fromage blanc",
        },
        {
          id: "doux",
          label: "doux",
          set: { "sucre en poudre": 110 },
          effect:
            "Avec 110 g de sucre, il est plus rond et nappe davantage. Utile si vos fruits sont surtout des groseilles ou des mûres acides.",
          use: "un yaourt nature, un riz au lait peu sucré, des enfants",
        },
      ],
    },
    additions: [
      {
        id: "vanille",
        label: "vanille",
        name: "Coulis de fruits rouges à la vanille",
        items: [{ qty: 1, name: "gousse de vanille", plural: "gousses de vanille", step: 1 }],
        how: "Fendez la gousse, grattez les graines et cuisez le tout avec les fruits. Retirez la gousse avant de mixer.",
        effect: "Il paraît plus doux sans un gramme de sucre en plus. Pour les desserts à la crème.",
      },
      {
        id: "menthe",
        label: "menthe",
        name: "Coulis de fruits rouges à la menthe",
        items: [{ qty: 8, unit: "feuille", name: "menthe fraîche", step: 1 }],
        how: "Lavez les feuilles, ajoutez-les hors du feu, laissez infuser quelques minutes à couvert, puis retirez-les avant de mixer.",
        effect: "Une fraîcheur nette, pour une salade de fruits ou un gâteau au chocolat.",
      },
      {
        id: "citron-vert",
        label: "citron vert",
        name: "Coulis de fruits rouges au citron vert",
        items: [
          {
            qty: 1,
            name: "citron vert non traité",
            plural: "citrons verts non traités",
            note: "zeste et jus",
            step: 1,
          },
        ],
        replaces: ["jus de citron"],
        how: "Ajoutez le zeste râpé fin et une cuillère à soupe de jus dans le coulis filtré, à la place du citron jaune.",
        effect: "Plus parfumé et plus vif, il va bien avec la coco et la mangue.",
      },
      {
        id: "kirsch",
        label: "kirsch",
        name: "Coulis de fruits rouges au kirsch",
        items: [{ qty: 1, unit: "cas", name: "kirsch", step: 0.5 }],
        how: "Mélangez le kirsch au coulis filtré et froid, juste avant de servir.",
        effect: "Un parfum de noyau de cerise, pour une glace ou un dessert au chocolat.",
        caution: "Alcool non cuit : pas pour les enfants, les femmes enceintes ni les personnes qui évitent l’alcool.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Peut-on faire un coulis avec des fruits rouges surgelés ?",
      a: "Oui, et c’est même la solution la plus simple hors saison. Mettez-les dans la casserole sans les décongeler et comptez 5 minutes à partir de l’ébullition. Ne sautez pas la cuisson : les fruits surgelés peuvent porter des virus que le froid ne détruit pas.",
    },
    {
      q: "Comment épaissir un coulis de fruits rouges ?",
      a: "Laissez-le d’abord refroidir, il épaissit tout seul. S’il reste trop fluide, délayez 1 cuillère à café de fécule de maïs dans un peu d’eau froide, ajoutez-la au coulis et portez à ébullition une minute en remuant.",
    },
    {
      q: "Comment enlever les pépins du coulis ?",
      a: "Avec une passoire fine et le dos d’une louche. Pressez la purée encore chaude, elle passe mieux, et raclez le dessous de la passoire. Mixez peu avant, pour que les pépins restent entiers.",
    },
    {
      q: "Combien de temps se garde un coulis maison ?",
      a: "3 jours au réfrigérateur, dans un bocal propre et fermé. Une version crue, faite de fruits frais, se garde 24 heures. Si vous voyez des bulles ou sentez une odeur d’alcool, jetez-le : il a fermenté.",
    },
    {
      q: "Quel sucre utiliser pour un coulis ?",
      a: "Du sucre en poudre quand le coulis cuit : il fond sans difficulté. Dans la version crue, préférez du sucre glace, qui se dissout tout de suite dans la purée froide.",
    },
  ],
  nutrition: {
    calories: 85,
    protein: 0.9,
    fat: 0.3,
    saturatedFat: 0,
    carbs: 19,
    sugar: 18,
    fiber: 2,
    sodium: 2,
  },
  annotations: { hero: "au dernier moment, bien froid", detail: "mûr et un peu acide" },
  images: {
    heroAlt: "Coulis de fruits rouges brillant qui nappe une part de cheesecake et s’étale dans une assiette creuse",
    detailAlt: "Part de cheesecake au dessus rouge, entourée de framboises et de myrtilles, avec une fourchette",
    credits: {
      hero: {
        photographer: "Nadin Sh",
        url: "https://www.pexels.com/photo/dessert-served-in-a-restaurant-17749746/",
      },
      detail: {
        photographer: "Suzy Hazelwood",
        url: "https://www.pexels.com/photo/a-close-up-shot-of-a-cheesecake-with-berries-7227435/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#C4283C",
    onAccent: "#FFFFFF",
    ink: "#A01C30",
    tint: "#FCECEE",
    deep: "#19090C",
    focus: "50% 72%",
  },
});
