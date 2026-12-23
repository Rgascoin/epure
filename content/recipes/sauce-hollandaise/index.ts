import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-hollandaise
 */
export default defineRecipe({
  slug: "sauce-hollandaise",
  title: "Sauce hollandaise",
  seoTitle: "Sauce hollandaise maison au citron, et la rattraper",
  tagline: "Du beurre, du citron, un fouet.",
  description:
    "Sauce hollandaise maison pour 6 : 3 jaunes d’œufs, 200 g de beurre fondu et du citron, montés au bain-marie sous 65 °C. En 20 minutes, sans grumeaux.",
  summary:
    "Pour 6 personnes, soit environ 25 cl, fouettez 3 jaunes d’œufs avec 3 cuillères à soupe d’eau au-dessus d’un bain-marie frémissant, 4 à 5 minutes, sans dépasser 65 °C. Hors du feu, versez en filet 200 g de beurre fondu tiède en fouettant, puis ajoutez 1 cuillère à soupe de jus de citron et du sel. Comptez 20 minutes et servez dans l’heure : elle ne se conserve pas.",
  intro: [
    "La hollandaise est une sauce tiède et mousseuse, faite de jaunes d’œufs et de beurre, réveillée au citron. C’est elle qui coule sur les œufs Bénédicte, et qui accompagne les asperges et les poissons pochés.",
    "Elle tourne pour une raison de température. Trop chauds, les jaunes cuisent en grains. Un beurre versé trop vite ne s’incorpore pas, et la sauce se sépare en deux.",
    "Le conseil qui change tout : garder la main sur le saladier. S’il devient trop chaud pour la paume, on l’éloigne du bain-marie et on continue de fouetter. Et si elle tranche quand même, elle se rattrape avec une cuillère d’eau.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "sauce hollandaise",
    "recette sauce hollandaise",
    "sauce hollandaise maison",
    "sauce hollandaise facile",
    "rattraper une sauce hollandaise",
    "sauce pour asperges",
    "sauce œufs bénédicte",
    "sauce mousseline",
    "sauce maltaise",
    "sauce hollandaise au bain-marie",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 10 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["printemps", "paques"],
  equipment: [
    "saladier en inox ou cul-de-poule",
    "casserole où le saladier repose sans toucher l’eau",
    "petite casserole",
    "fouet à main",
    "thermomètre de cuisine (conseillé)",
  ],
  ingredients: [
    {
      items: [
        { qty: 200, unit: "g", name: "beurre doux", step: 10 },
        { qty: 3, name: "jaune d’œuf", plural: "jaunes d’œufs", note: "œufs extra-frais", step: 1 },
        { qty: 3, unit: "cas", name: "eau", step: 1 },
        { qty: 1, unit: "cas", name: "jus de citron", step: 0.5 },
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
        { name: "poivre blanc", note: "ou piment de Cayenne, une pointe", optional: true },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Fondre le beurre",
          text: "Coupez le beurre en morceaux et faites-le fondre à feu très doux, environ 5 minutes, sans le laisser colorer. Écumez la mousse blanche et laissez-le reposer hors du feu : le petit-lait tombe au fond. Il doit être tiède, autour de 50 °C, quand vous le verserez.",
          timer: { minutes: 5, label: "Beurre à fondre" },
        },
        {
          title: "Monter les jaunes",
          text: "Portez 3 cm d’eau à frémissement dans la grande casserole. Posez dessus le saladier avec les jaunes et l’eau froide, sans qu’il touche l’eau, et fouettez sans arrêt 4 à 5 minutes, en raclant bien le fond. Le mélange mousse, pâlit, puis épaissit : le fouet laisse une trace nette. Restez sous 65 °C.",
          timer: { minutes: 5, label: "Jaunes au bain-marie" },
          tip: "Votre main posée sur le côté du saladier est un bon thermomètre. Si elle ne tient plus, retirez-le du bain-marie et fouettez dans l’air quelques secondes.",
        },
        {
          title: "Verser le beurre",
          text: "Retirez le saladier du bain-marie et calez-le sur un torchon. Versez le beurre d’abord goutte à goutte, puis en filet fin, en fouettant sans arrêt. Laissez le petit-lait au fond de la casserole. La sauce devient épaisse, satinée, et nappe le fouet.",
          tip: "Elle brille trop et semble huileuse sur les bords ? Arrêtez le beurre, ajoutez une cuillère à café d’eau tiède et fouettez avant de reprendre.",
        },
        {
          title: "Citronner et servir",
          text: "Ajoutez le jus de citron, le sel et le poivre, puis goûtez. Servez aussitôt dans une saucière rincée à l’eau chaude. Pour la faire attendre, posez-la dans de l’eau tiède, à 50 °C au plus, couverte, et mangez-la dans l’heure.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Les jaunes épaissis portent le beurre",
      text: "Vers 62 à 65 °C, les protéines du jaune commencent à se déplier et à retenir l’eau : c’est la mousse épaisse du bain-marie. La lécithine du jaune se place ensuite autour des gouttelettes de beurre et les empêche de se rejoindre. On obtient une émulsion, comme une mayonnaise, mais tiède.",
    },
    {
      title: "Une fenêtre de température étroite",
      text: "En dessous de 35 °C environ, le beurre fige et la sauce durcit. Vers 70 °C, les jaunes coagulent en grains. La hollandaise vit entre les deux, ce qui explique qu’elle ne supporte ni le réfrigérateur ni le réchauffage.",
    },
    {
      title: "Pourquoi une cuillère d’eau la sauve",
      text: "Les gouttelettes de beurre flottent dans l’eau des jaunes et du citron. S’il n’y a plus assez d’eau pour les séparer, elles fusionnent et la sauce tranche. En ramener un peu, et reverser la sauce dessus lentement, permet de reformer l’émulsion.",
    },
  ],
  tips: [
    "Clarifier à moitié suffit : écumez la mousse et laissez le petit-lait au fond. Il diluerait la sauce.",
    "Mettez le citron à la fin, en goûtant. Tous les citrons n’ont pas la même acidité.",
    "Rincez la saucière et les assiettes à l’eau chaude : sur une assiette froide, le beurre fige.",
    "Gardez les blancs pour des financiers ou une île flottante. Ils tiennent 3 jours au réfrigérateur, en boîte fermée.",
  ],
  mistakes: [
    "Laisser l’eau du bain-marie bouillir ou toucher le saladier : les jaunes cuisent en grains. S’il n’y en a que quelques-uns, passez la sauce au tamis fin.",
    "Verser le beurre trop vite : la sauce tranche. Dans un saladier propre, mettez 1 cuillère à soupe d’eau tiède et versez-y la sauce ratée petit à petit en fouettant.",
    "Un beurre brûlant : il cuit les jaunes d’un coup. Laissez-le redescendre vers 50 °C, tiède au doigt.",
    "La réchauffer à la casserole : elle tourne aussitôt. Un bain d’eau tiède la maintient, rien ne la réchauffe vraiment.",
  ],
  variations: [
    {
      title: "Au mixeur plongeant",
      text: "Mettez les jaunes, 1 cuillère à soupe d’eau et le citron dans un verre haut et étroit. Faites chauffer le beurre jusqu’à ce qu’il grésille, puis versez-le en filet sur le mixeur en marche. La sauce est plus dense et moins mousseuse.",
    },
    {
      title: "Au labo des sauces",
      text: "Mousseline à la crème fouettée, maltaise à l’orange sanguine, moutarde ou herbes : le labo des sauces du site donne chaque version avec ses quantités, et règle la richesse en beurre.",
    },
  ],
  storage:
    "La hollandaise ne se conserve pas : ses jaunes sont à peine cuits. Tenue au tiède, dans une eau à 50 °C au plus, elle se mange dans l’heure, 2 heures au grand maximum. On jette ce qui reste. Elle ne va ni au réfrigérateur, où le beurre fige, ni au congélateur.",
  pairings: [
    { slug: "saumon-au-four", role: "with", why: "en saucière tiède, à verser sur le pavé juste cuit" },
    { slug: "saint-jacques-poelees", role: "with", why: "une cuillerée tiède à côté des noix, sans les napper" },
    { slug: "poireaux-vinaigrette", role: "with", why: "sur les poireaux tièdes, à la place de la vinaigrette" },
    { slug: "pommes-de-terre-roties", role: "with", why: "tiède, pour y tremper les pommes de terre" },
    { slug: "saumon-poele", role: "with", why: "en saucière tiède, à côté du pavé" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi napper asperges ou poisson pour 6",
    dial: {
      label: "Richesse",
      steps: [
        {
          id: "legere",
          label: "légère",
          set: { "beurre doux": 150 },
          effect:
            "Avec 150 g de beurre, la sauce reste mousseuse et fluide. Le citron ressort davantage : goûtez avant de tout mettre.",
          use: "des asperges, des poireaux, un poisson maigre",
        },
        {
          id: "classique",
          label: "classique",
          base: true,
          effect: "200 g de beurre pour 3 jaunes : elle nappe la cuillère et coule lentement.",
          use: "des œufs Bénédicte, un saumon, des légumes verts",
        },
        {
          id: "riche",
          label: "riche",
          set: { "beurre doux": 250 },
          effect:
            "Avec 250 g de beurre, elle est plus épaisse et plus fragile. Versez la fin très lentement, avec une cuillère à café d’eau tiède si elle brille trop.",
          use: "une sauce à poser à la cuillère, qui ne doit pas couler",
        },
      ],
    },
    additions: [
      {
        id: "creme",
        label: "crème fouettée",
        name: "Sauce mousseline",
        items: [{ qty: 10, unit: "cl", name: "crème liquide entière", note: "bien froide", step: 1 }],
        how: "Fouettez la crème en chantilly souple, sans sucre, et incorporez-la à la spatule au moment de servir.",
        effect: "La sauce devient aérienne et plus douce. Un classique des asperges et du poisson poché.",
        caution: "Servez-la aussitôt : la crème retombe et la sauce refroidit vite.",
      },
      {
        id: "orange",
        label: "orange sanguine",
        name: "Sauce maltaise",
        items: [
          { qty: 1, name: "orange sanguine", plural: "oranges sanguines", note: "non traitée, zeste et jus", step: 1 },
        ],
        replaces: ["jus de citron"],
        how: "Faites réduire le jus avec un peu de zeste jusqu’à 2 cuillères à soupe, laissez tiédir et ajoutez-le à la fin, à la place du citron.",
        effect: "Une acidité plus douce et une teinte rosée. C’est la sauce des asperges blanches.",
      },
      {
        id: "moutarde",
        label: "moutarde",
        name: "Hollandaise à la moutarde",
        items: [{ qty: 1, unit: "cas", name: "moutarde de Dijon", step: 0.5 }],
        how: "Incorporez la moutarde au fouet dans la sauce terminée, hors du feu, puis rectifiez le sel.",
        effect: "Du piquant et une sauce un peu plus stable, pour un poisson gras ou des œufs.",
      },
      {
        id: "herbes",
        label: "ciboulette et aneth",
        name: "Hollandaise aux herbes",
        items: [
          { qty: 1, unit: "cas", name: "ciboulette", note: "ciselée", step: 0.5 },
          { qty: 1, unit: "cas", name: "aneth", note: "haché", step: 0.5 },
        ],
        how: "Lavez et séchez bien les herbes, hachez-les au dernier moment et mélangez-les à la sauce avant de servir.",
        effect: "Fraîche et un peu anisée, elle va droit au saumon et aux pommes de terre.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Comment rattraper une sauce hollandaise qui a tourné ?",
      a: "Mettez 1 cuillère à soupe d’eau tiède dans un saladier propre et versez-y la sauce tranchée par petites cuillerées, en fouettant sans arrêt. L’émulsion se reforme. Si les jaunes ont cuit en gros grains, en revanche, il faut recommencer.",
    },
    {
      q: "Quelle différence entre la hollandaise et la béarnaise ?",
      a: "La réduction. La hollandaise est relevée au jus de citron. La béarnaise part d’une réduction d’échalotes, de vinaigre et d’estragon, et reçoit des herbes à la fin. La base de jaunes et de beurre est la même.",
    },
    {
      q: "Les femmes enceintes peuvent-elles manger de la sauce hollandaise ?",
      a: "Non, c’est déconseillé quand elle est maison : les jaunes ne montent qu’à 65 °C au plus, pas assez longtemps pour écarter les salmonelles. Même prudence pour les jeunes enfants, les personnes âgées ou immunodéprimées. Pour eux, utilisez des jaunes pasteurisés.",
    },
    {
      q: "Peut-on préparer la hollandaise à l’avance ?",
      a: "Non, ou une heure au plus. Gardez-la couverte dans un bain d’eau tiède, à 50 °C maximum, et donnez un coup de fouet de temps en temps. Vous pouvez en revanche fondre le beurre et presser le citron plus tôt.",
    },
    {
      q: "Avec quoi servir une sauce hollandaise ?",
      a: "Des asperges, des œufs pochés, un saumon ou un poisson blanc, des poireaux ou du brocoli vapeur. Elle est riche : comptez 2 à 3 cuillères à soupe par personne.",
    },
  ],
  nutrition: {
    calories: 276,
    protein: 1.7,
    fat: 29.8,
    saturatedFat: 18.3,
    carbs: 0.5,
    sugar: 0.3,
    fiber: 0,
    sodium: 90,
  },
  annotations: { hero: "elle nappe, puis elle coule", detail: "tiède, dans l’heure" },
  images: {
    heroAlt:
      "Œufs Bénédicte nappés d’une sauce hollandaise jaune pâle qui coule sur le pain, avec saumon fumé et roquette",
    detailAlt: "Œufs pochés à la sauce hollandaise avec pommes de terre et épinards, un ramequin de sauce à côté",
    credits: {
      hero: {
        photographer: "Kiro Wang",
        url: "https://www.pexels.com/photo/a-close-up-shot-of-a-delicious-eggs-benedict-7708514/",
      },
      detail: {
        photographer: "Huzaifa Bukhari",
        url: "https://www.pexels.com/photo/breakfast-with-bacon-and-eggs-16556113/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#EBCB55",
    onAccent: "#1B1712",
    ink: "#735A0A",
    tint: "#FDF8E3",
    deep: "#17130A",
    focus: "58% 60%",
  },
});
