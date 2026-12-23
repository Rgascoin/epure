import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t beurre-blanc
 */
export default defineRecipe({
  slug: "beurre-blanc",
  title: "Beurre blanc",
  seoTitle: "Beurre blanc maison : la sauce qui ne tranche pas",
  tagline: "Une réduction, du beurre froid, un fouet.",
  description:
    "Beurre blanc maison pour 4 : 2 échalotes réduites dans 5 cl de vin blanc et 5 cl de vinaigre, puis 200 g de beurre froid fouetté. Prêt en 25 minutes.",
  summary:
    "Pour 4 personnes, faites réduire 2 échalotes ciselées avec 5 cl de vin blanc sec et 5 cl de vinaigre de vin blanc pendant 5 minutes, jusqu’à ce qu’il ne reste qu’une cuillerée de liquide. Sur feu très doux, incorporez 200 g de beurre très froid en dés, quelques-uns à la fois, en fouettant sans arrêt. La sauce doit rester tiède, jamais bouillir. Salez, poivrez. Comptez 25 minutes en tout.",
  intro: [
    "Le beurre blanc, c’est du beurre fouetté dans une réduction d’échalote, de vin blanc et de vinaigre. Il devient une sauce crémeuse et pâle, acidulée, qu’on sert avec un poisson poché, des Saint-Jacques ou des légumes vapeur.",
    "Il rate d’une seule façon : il tranche. Trop chauffé, le beurre fond en huile jaune qui se sépare de la sauce ; trop froid, il fige en grumeaux. Tout se joue entre les deux.",
    "Le conseil qui change tout : un beurre sorti du réfrigérateur au dernier moment, coupé en petits dés, et un feu si doux que la casserole reste toujours supportable au toucher sur les côtés.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "beurre blanc",
    "recette beurre blanc",
    "sauce beurre blanc",
    "beurre blanc maison",
    "beurre blanc pour poisson",
    "beurre blanc saint-jacques",
    "rattraper un beurre blanc",
    "beurre blanc qui tranche",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 15 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["petite casserole à fond épais de 16 cm", "fouet", "couteau d’office", "passoire fine (facultatif)"],
  ingredients: [
    {
      items: [
        { qty: 2, name: "échalote", plural: "échalotes", note: "environ {60 g}, ciselées très fin", step: 1 },
        { qty: 5, unit: "cl", name: "vin blanc sec", note: "un muscadet par exemple", step: 1 },
        { qty: 5, unit: "cl", name: "vinaigre de vin blanc", step: 1 },
        { qty: 200, unit: "g", name: "beurre", note: "doux, très froid, en dés de 1 cm", step: 10 },
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
        { name: "poivre blanc", note: "moulu" },
      ],
    },
  ],
  method: [
    {
      title: "La réduction",
      steps: [
        {
          title: "Préparer le beurre",
          text: "Coupez le beurre en dés de 1 cm et remettez-les aussitôt au réfrigérateur sur une assiette. Ciselez les échalotes aussi fin que possible : elles resteront dans la sauce.",
          tip: "Des dés petits et très froids fondent lentement : c’est ce qui laisse au fouet le temps de les lier à la sauce.",
        },
        {
          title: "Réduire",
          text: "Dans la casserole, mettez les échalotes, le vin blanc, le vinaigre et une pincée de sel. Faites réduire 5 minutes à feu moyen, jusqu’à ce qu’il ne reste qu’une cuillerée à soupe de liquide sirupeux autour des échalotes fondues.",
          timer: { minutes: 5, label: "Réduction" },
        },
      ],
    },
    {
      title: "Le montage",
      steps: [
        {
          title: "Baisser le feu",
          text: "Mettez le feu au plus doux. Si votre plaque garde la chaleur, posez la casserole à côté et ne la remettez dessus que par moments. Les bords de la casserole doivent rester supportables au toucher.",
        },
        {
          title: "Monter au beurre",
          text: "Ajoutez trois ou quatre dés de beurre et fouettez sans arrêt. Quand ils ont fondu en crème, et non en huile, ajoutez-en d’autres. Continuez ainsi jusqu’au dernier dé : la sauce devient épaisse, pâle et brillante.",
          tip: "Le beurre doit fondre en crème, pas en flaque jaune. S’il fond trop vite, retirez la casserole du feu et fouettez une minute avant de continuer.",
        },
        {
          title: "Assaisonner",
          text: "Hors du feu, goûtez, ajoutez une pincée de sel et un tour de poivre blanc. Pour une sauce lisse, passez-la dans une passoire fine en pressant les échalotes avec le dos d’une cuillère ; sinon, gardez-les.",
        },
        {
          title: "Garder au tiède",
          text: "Servez aussitôt. Si le poisson n’est pas prêt, posez la casserole dans un bain d’eau chaude mais pas bouillante et fouettez de temps en temps. La sauce doit rester tiède, comme un bain : ni froide, ni chaude.",
          tip: "Une sauce qui tranche se rattrape : hors du feu, fouettez-y une cuillerée d’eau froide ou un dé de beurre froid jusqu’à ce qu’elle redevienne crémeuse.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le beurre est déjà une émulsion",
      text: "Le beurre contient environ 16 % d’eau dispersée en gouttelettes dans la matière grasse, tenues par les protéines du lait. Fondu doucement dans un peu de liquide, il garde ces gouttelettes en suspension : la sauce reste crémeuse au lieu de se séparer.",
    },
    {
      title: "Une fenêtre de température étroite",
      text: "Au-delà de 55 à 60 °C environ, les protéines ne retiennent plus la matière grasse : elle se sépare en huile jaune et la sauce tranche. En dessous de 30 °C, le beurre commence à figer et la sauce devient granuleuse. D’où le feu très doux et le service immédiat.",
    },
    {
      title: "La réduction donne le goût et la tenue",
      text: "Réduire le vin et le vinaigre concentre leur acidité et le goût de l’échalote, qui équilibrent le gras du beurre. Il ne reste aussi que peu d’eau : la sauce est nappante. Avec trop de liquide, elle resterait fluide.",
    },
  ],
  tips: [
    "Pesez le beurre et coupez-le avant de commencer : une fois le montage lancé, on ne lâche plus le fouet.",
    "Choisissez une petite casserole à fond épais : le beurre y chauffe moins vite et moins fort qu’au fond d’une grande.",
    "Préparez le beurre blanc en dernier, quand le poisson est presque cuit. Il n’aime pas attendre.",
    "Un vin blanc sec et vif, comme un muscadet, donne un beurre blanc frais ; un vin trop boisé le rend lourd.",
  ],
  mistakes: [
    "La sauce tranche et devient huileuse : elle a trop chauffé. Retirez-la du feu et fouettez-y une cuillerée d’eau froide ou un dé de beurre froid jusqu’à ce qu’elle redevienne crémeuse.",
    "Elle fige en grumeaux : elle a trop refroidi. Remettez-la un instant sur feu très doux en fouettant, elle se lisse en se réchauffant.",
    "Une sauce trop acide : la réduction n’a pas été assez poussée. Ajoutez 20 g de beurre en plus, ou une cuillerée de crème.",
    "Une sauce trop liquide : il restait trop de liquide avant le beurre. La prochaine fois, réduisez jusqu’à une seule cuillerée.",
  ],
  variations: [
    {
      title: "Plus stable, à la crème",
      text: "Après la réduction, ajoutez 2 cuillères à soupe de crème liquide entière et faites bouillir quelques secondes avant de monter le beurre. La sauce tient mieux la chaleur et l’attente, au prix d’un goût un peu moins vif.",
    },
    {
      title: "Au labo des sauces",
      text: "Plus douce ou plus acidulée, au citron, aux herbes, à la crème ou au vin rouge : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "Le beurre blanc se sert tout de suite et ne se réchauffe pas bien. Les restes se gardent 2 jours au réfrigérateur : ils figent en beurre parfumé, à poser en noisette sur un poisson ou des légumes chauds, ou à fondre très doucement en fouettant avec une cuillerée d’eau.",
  pairings: [
    { slug: "saint-jacques-poelees", role: "with", why: "à la place de la fondue de poireaux, ou à côté" },
    { slug: "saumon-au-four", role: "with", why: "une cuillerée sur le pavé, à la sortie du four" },
    { slug: "riz-pilaf", role: "with", why: "quand il accompagne un poisson poché ou grillé" },
    { slug: "saumon-poele", role: "with", why: "autour du pavé, sans mouiller la peau" },
    { slug: "cabillaud-en-papillote", role: "with", why: "une cuillerée à l’ouverture de la papillote" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi napper 4 portions de poisson",
    dial: {
      label: "Acidité",
      steps: [
        {
          id: "douce",
          label: "douce",
          set: { "vinaigre de vin blanc": 3 },
          effect:
            "Avec 3 cl de vinaigre, la sauce est ronde, presque beurrée. Elle accompagne les goûts délicats sans les couvrir.",
          use: "les Saint-Jacques, un turbot, des asperges blanches",
        },
        {
          id: "equilibree",
          label: "équilibrée",
          base: true,
          effect: "5 cl de vin et 5 cl de vinaigre : l’acidité répond au beurre et réveille un poisson poché.",
          use: "un poisson poché ou grillé, un saumon, des légumes vapeur",
        },
        {
          id: "vive",
          label: "vive",
          set: { "vinaigre de vin blanc": 7 },
          effect:
            "Avec 7 cl de vinaigre, la sauce est franchement acidulée. Réduisez une minute de plus pour retrouver une seule cuillerée de liquide.",
          use: "un poisson gras, un saumon, un maquereau",
        },
      ],
    },
    additions: [
      {
        id: "creme",
        label: "crème",
        name: "Beurre blanc à la crème",
        items: [{ qty: 2, unit: "cas", name: "crème liquide entière", step: 1 }],
        how: "Ajoutez la crème à la réduction, faites bouillir quelques secondes, puis montez le beurre comme d’habitude.",
        effect: "Une sauce plus stable, qui supporte mieux d’attendre au chaud, un peu moins vive.",
      },
      {
        id: "citron",
        label: "citron",
        name: "Beurre blanc au citron",
        items: [{ qty: 4, unit: "cl", name: "jus de citron", note: "frais", step: 1 }],
        replaces: ["vinaigre de vin blanc"],
        how: "Faites réduire le jus de citron avec le vin et les échalotes, à la place du vinaigre, puis montez le beurre.",
        effect: "Une acidité plus fruitée et plus fraîche, très bien avec le saumon et les asperges.",
      },
      {
        id: "herbes",
        label: "herbes",
        name: "Beurre blanc aux herbes",
        items: [{ qty: 2, unit: "cas", name: "ciboulette ou cerfeuil", note: "ciselés", step: 1 }],
        how: "Hors du feu, ajoutez les herbes ciselées à la sauce finie, juste avant de servir.",
        effect: "Une note verte et fraîche, et de la couleur sur une sauce pâle.",
      },
      {
        id: "vin-rouge",
        label: "vin rouge",
        name: "Beurre rouge",
        items: [{ qty: 5, unit: "cl", name: "vin rouge", note: "léger et peu tannique", step: 1 }],
        replaces: ["vin blanc sec"],
        how: "Faites réduire le vin rouge avec le vinaigre et les échalotes, à la place du vin blanc, puis montez le beurre.",
        effect: "Une sauce rose violacé, plus corsée, pour un poisson à chair ferme ou une viande blanche.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Comment rattraper un beurre blanc qui a tranché ?",
      a: "Retirez-le du feu et fouettez-y une cuillerée à soupe d’eau froide, ou un dé de beurre très froid. La sauce refroidit et se relie en quelques secondes. Si elle reste séparée, versez-la peu à peu sur une cuillerée de crème chaude en fouettant.",
    },
    {
      q: "Peut-on préparer le beurre blanc à l’avance ?",
      a: "Non, pas plus d’une demi-heure avant. Gardez-le dans un bain d’eau chaude mais pas bouillante, en fouettant de temps en temps. La réduction, elle, peut se faire plusieurs heures avant : il ne reste qu’à monter le beurre au dernier moment.",
    },
    {
      q: "Peut-on faire un beurre blanc sans vin ?",
      a: "Oui. Remplacez le vin par la même quantité de fumet de poisson ou d’eau, et gardez le vinaigre. La sauce est moins parfumée mais garde son acidité et sa texture.",
    },
    {
      q: "Avec quoi servir le beurre blanc ?",
      a: "D’abord avec le poisson poché ou grillé : bar, brochet, sandre, saumon, turbot. Il va aussi avec les Saint-Jacques, les asperges, les poireaux et les pommes de terre vapeur.",
    },
    {
      q: "Faut-il passer le beurre blanc ?",
      a: "Non, c’est une question de goût. Avec les échalotes, il est plus rustique ; passé, il est lisse et plus élégant sur l’assiette.",
    },
  ],
  nutrition: {
    calories: 386,
    protein: 0.7,
    fat: 41.3,
    saturatedFat: 26.3,
    carbs: 3,
    sugar: 1.2,
    fiber: 0.3,
    sodium: 85,
  },
  annotations: { hero: "crémeux, jamais huileux", detail: "une cuillerée au bord du pavé" },
  images: {
    heroAlt:
      "Filets de bar dorés nappés de beurre blanc crémeux, avec des pommes de terre grenaille et une rondelle de citron",
    detailAlt:
      "Pavé de poisson à la peau grillée sur un beurre blanc pâle, avec des haricots verts et du riz dans une assiette blanche",
    credits: {
      hero: {
        photographer: "Lamerie",
        url: "https://www.flickr.com/photos/44328604@N00/11693957576",
        source: "Flickr",
        license: "CC BY-NC 2.0",
      },
      detail: {
        photographer: "Vincent Ma",
        url: "https://www.flickr.com/photos/40275313@N00/758639822",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
    },
  },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  hero,
  detail,
  theme: {
    accent: "#D9B44A",
    onAccent: "#1B1712",
    ink: "#7A6116",
    tint: "#FBF6E4",
    deep: "#17140A",
    focus: "50% 55%",
  },
});
