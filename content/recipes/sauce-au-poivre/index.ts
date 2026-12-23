import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-au-poivre
 */
export default defineRecipe({
  slug: "sauce-au-poivre",
  title: "Sauce au poivre",
  seoTitle: "Sauce au poivre maison au cognac, en 20 minutes",
  tagline: "Le poivre grillé, puis la crème.",
  description:
    "Sauce au poivre maison : 10 g de poivre concassé, 4 cl de cognac, 15 cl de fond de veau et 20 cl de crème, prête en 20 minutes pour 4 steaks.",
  summary:
    "Pour 4 personnes, faites fondre 1 échalote ciselée dans 15 g de beurre, ajoutez 10 g de poivre noir concassé et laissez-le griller 30 secondes. Déglacez avec 4 cl de cognac, versez 15 cl de fond de veau et réduisez de moitié en 4 minutes. Ajoutez 20 cl de crème entière et laissez frémir 5 minutes, jusqu’à ce que la sauce nappe la cuillère. Salez à la fin. Comptez 20 minutes en tout.",
  intro: [
    "La sauce au poivre, c’est du poivre noir concassé, une échalote, un trait de cognac, du fond de veau et de la crème, réduits ensemble dans une petite poêle. On la sert sur une pièce de bœuf poêlée, et c’est elle qu’on remarque en premier dans l’assiette.",
    "Elle rate de deux façons : un poivre moulu trop fin, qui pique sans parfumer et rend la sauce grise, ou une crème versée trop tôt, avant que le fond ait réduit, qui donne une sauce pâle et liquide.",
    "Le geste qui change tout, c’est de faire griller les grains concassés quelques secondes dans le beurre avant tout liquide. Le poivre y gagne un parfum chaud, presque boisé, et perd une partie de sa brûlure.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "sauce au poivre",
    "recette sauce au poivre",
    "sauce au poivre maison",
    "sauce au poivre cognac",
    "sauce au poivre crème",
    "sauce au poivre pour steak",
    "sauce au poivre sans cognac",
    "steak au poivre",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 15 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "petite poêle ou sauteuse de 20 cm",
    "mortier et pilon, ou une casserole à fond épais",
    "spatule en bois",
  ],
  ingredients: [
    {
      items: [
        { qty: 10, unit: "g", name: "poivre noir en grains", note: "environ {2 cuillères à soupe}", step: 1 },
        { qty: 1, name: "échalote", plural: "échalotes", note: "environ {40 g}, ciselée fin", step: 1 },
        { qty: 15, unit: "g", name: "beurre", note: "doux", step: 5 },
        { qty: 4, unit: "cl", name: "cognac", note: "ou armagnac", step: 1 },
        {
          qty: 15,
          unit: "cl",
          name: "fond de veau",
          note: "prêt à l’emploi, ou {1 cuillère à soupe} de fond déshydraté délayée dans {15 cl} d’eau chaude",
          step: 5,
        },
        { qty: 20, unit: "cl", name: "crème liquide entière", note: "30 % de matière grasse", step: 5 },
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Le poivre",
      steps: [
        {
          title: "Concasser le poivre",
          text: "Écrasez les grains au mortier, ou sous le fond d’une casserole épaisse posée à plat sur une planche, en appuyant de tout votre poids. Cherchez des éclats de la taille d’un grain de semoule, pas une poudre. Secouez-les dans une passoire fine pour en retirer la poussière.",
          tip: "La poudre fine pique sans parfumer et grise la sauce. En la retirant, on garde le goût du poivre et on perd l’essentiel de la brûlure.",
        },
        {
          title: "Fondre l’échalote",
          text: "Faites fondre le beurre dans la poêle sur feu moyen. Quand il mousse, ajoutez l’échalote et laissez-la fondre 2 minutes en remuant, jusqu’à ce qu’elle soit translucide, sans la laisser brunir.",
          timer: { minutes: 2, label: "Échalote" },
          tip: "Si vous venez de saisir des steaks, faites la sauce dans leur poêle, après en avoir retiré la graisse : les sucs collés au fond rejoignent la sauce.",
        },
        {
          title: "Griller le poivre",
          text: "Ajoutez le poivre concassé et remuez 30 secondes, pas plus : il crépite et embaume la cuisine. Passez aussitôt à l’étape suivante, le poivre brûlé devient amer.",
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Déglacer au cognac",
          text: "Retirez la poêle du feu et versez le cognac, loin de la flamme. Remettez sur feu moyen et laissez bouillir en grattant le fond à la spatule, jusqu’à ce qu’il ne reste presque plus de liquide.",
          tip: "Hors du feu, toujours : versé près d’une flamme, le cognac peut s’enflammer d’un coup. Gardez un couvercle à portée de main.",
        },
        {
          title: "Réduire le fond",
          text: "Versez le fond de veau et laissez bouillir à feu vif 4 minutes, jusqu’à ce qu’il ait réduit de moitié et prenne un aspect sirupeux sur les bords de la poêle.",
          timer: { minutes: 4, label: "Réduction du fond" },
        },
        {
          title: "Ajouter la crème",
          text: "Versez la crème, baissez sur feu moyen-doux et laissez frémir 4 à 5 minutes en remuant de temps en temps. La sauce est prête quand elle nappe le dos de la cuillère et qu’un trait tracé au doigt reste net.",
          timer: { minutes: 5, label: "Sauce à la crème" },
        },
        {
          title: "Saler et servir",
          text: "Goûtez, puis salez : le fond est souvent déjà salé. Versez le jus que la viande a rendu au repos dans la sauce, mélangez et servez aussitôt, en saucière ou nappée sur la viande.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le piquant du poivre tient dans la pipérine",
      text: "C’est la pipérine qui pique, et elle se trouve surtout dans la poudre fine qui se forme quand on écrase les grains. Les arômes, eux, sont des huiles volatiles qui s’échappent vite une fois le grain ouvert. D’où le poivre concassé au dernier moment et tamisé.",
    },
    {
      title: "La chaleur révèle les arômes",
      text: "Les huiles aromatiques du poivre se dissolvent dans la matière grasse et se libèrent à la chaleur. Trente secondes dans le beurre chaud suffisent à les extraire ; au-delà, les éclats brûlent et prennent un goût âcre.",
    },
    {
      title: "Réduire d’abord, crémer ensuite",
      text: "Le fond de veau contient de la gélatine qui, en réduisant, épaissit et donne de la brillance. Si la crème arrive avant cette réduction, il faut cuire bien plus longtemps pour évaporer la même eau, et la sauce perd son goût de viande.",
    },
  ],
  tips: [
    "Concassez le poivre juste avant de commencer : moulu la veille, il a déjà perdu une bonne partie de ses arômes.",
    "Prenez une crème entière à 30 % : une crème allégée tranche plus facilement à l’ébullition et nappe mal.",
    "Salez seulement à la fin, une fois la sauce réduite : le fond de veau est salé et la réduction concentre le sel.",
    "Versez dans la sauce le jus que rend la viande pendant son repos : il donne le goût de la poêle même si la sauce est faite à part.",
  ],
  mistakes: [
    "Un poivre moulu en poudre : la sauce pique fort, devient grise et le parfum disparaît. Concassez grossièrement et tamisez la poussière.",
    "Le poivre brûlé : il devient amer et la sauce aussi. Passé 30 secondes sur le feu, s’il fume ou noircit, recommencez avec un poivre neuf, cela ne coûte qu’une minute.",
    "La crème versée avant la réduction du fond : la sauce reste pâle et liquide. Laissez-la frémir quelques minutes de plus, à feu doux, jusqu’à ce qu’elle nappe.",
    "Une sauce trop épaisse : ajoutez une cuillerée de fond ou d’eau chaude et remuez sur feu doux. Elle épaissit encore en attendant.",
    "Trop salée : ajoutez 3 à 5 cl de crème et laissez frémir une minute. La prochaine fois, goûtez avant de saler.",
  ],
  variations: [
    {
      title: "Sans cognac",
      text: "Déglacez directement avec le fond de veau, en grattant les sucs, puis réduisez 5 minutes au lieu de 4. La sauce est moins ronde : ajoutez une demi-cuillère à café de moutarde à la fin pour lui redonner du relief.",
    },
    {
      title: "Sans crème",
      text: "Doublez le fond de veau (30 cl) et réduisez-le de moitié en 8 minutes. Hors du feu, fouettez 30 g de beurre froid coupé en dés : la sauce devient brillante et nappante, plus corsée et moins douce.",
    },
    {
      title: "Au labo des sauces",
      text: "Plus douce ou plus corsée, au poivre vert, à la moutarde ou aux champignons : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "La sauce au poivre se garde 2 jours au réfrigérateur, dans une boîte fermée. Réchauffez-la doucement, sans la faire bouillir fort, avec une cuillerée d’eau ou de fond pour la détendre. Elle supporte mal la congélation : la crème se sépare.",
  pairings: [
    { slug: "magret-de-canard", role: "with", why: "à la place de la sauce au miel, pour un magret façon bistrot" },
    { slug: "cote-de-boeuf", role: "with", why: "en saucière, pour napper les tranches à table" },
    { slug: "frites-maison", role: "with", why: "pour y tremper les frites d’un steak frites" },
    { slug: "burger-maison", role: "with", why: "nappée sur le steak, avec quelques champignons poêlés" },
    { slug: "roti-de-porc", role: "with", why: "en saucière, pour les tranches servies chaudes" },
    { slug: "gratin-dauphinois", role: "with", why: "quand il accompagne un filet ou une entrecôte poêlés" },
    { slug: "puree-de-pommes-de-terre", role: "with", why: "quand elle accompagne une pièce de bœuf poêlée" },
    { slug: "steak-sauce-echalote", role: "with", why: "à la place des échalotes, sur la viande reposée" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi napper 4 steaks",
    dial: {
      label: "Poivre",
      steps: [
        {
          id: "doux",
          label: "doux",
          set: { "poivre noir en grains": 5 },
          effect:
            "Avec 5 g de poivre, la sauce chauffe à peine la bouche. Le poivre parfume la crème sans la dominer, et les enfants la mangent.",
          use: "une volaille, un rôti de porc, une table où tout le monde n’aime pas le piquant",
        },
        {
          id: "franc",
          label: "franc",
          base: true,
          effect:
            "10 g de poivre pour 20 cl de crème : on le sent à chaque bouchée, sans qu’il couvre le goût de la viande.",
          use: "une entrecôte, un filet, une bavette, un magret",
        },
        {
          id: "corse",
          label: "corsé",
          set: { "poivre noir en grains": 15 },
          effect:
            "Avec 15 g de poivre, la sauce pique franchement et les éclats se sentent sous la dent. Tamisez la poussière avec soin, sinon elle devient âpre.",
          use: "une viande rouge épaisse, servie saignante, pour les amateurs de poivre",
        },
      ],
    },
    additions: [
      {
        id: "poivre-vert",
        label: "poivre vert",
        name: "Sauce au poivre vert",
        items: [{ qty: 2, unit: "cas", name: "poivre vert en saumure", note: "égoutté", step: 0.5 }],
        replaces: ["poivre noir en grains"],
        how: "Égouttez les grains, écrasez-en la moitié à la fourchette et ajoutez le tout avec la crème, au lieu de griller le poivre noir.",
        effect: "Un piquant plus doux et plus frais, avec des grains entiers qui éclatent sous la dent.",
      },
      {
        id: "moutarde",
        label: "moutarde",
        name: "Sauce au poivre à la moutarde",
        items: [{ qty: 1, unit: "cac", name: "moutarde de Dijon", step: 0.5 }],
        how: "Hors du feu, fouettez la moutarde dans la sauce finie. Ne la faites plus bouillir : cuite, la moutarde perd son piquant.",
        effect: "Une pointe acide qui allège la crème, bien avec le porc et le veau.",
      },
      {
        id: "champignons",
        label: "champignons",
        name: "Sauce au poivre aux champignons",
        items: [{ qty: 150, unit: "g", name: "champignons de Paris", note: "émincés", step: 10 }],
        how: "Faites dorer les champignons avec l’échalote, à feu vif, 5 minutes environ, jusqu’à ce que leur eau s’évapore, puis grillez le poivre et continuez.",
        effect: "Une sauce plus abondante et plus douce, pour un steak haché, une volaille ou des pâtes.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Peut-on faire une sauce au poivre sans cognac ?",
      a: "Oui. Déglacez directement avec le fond de veau et laissez-le réduire une minute de plus. Le cognac apporte une note ronde et un peu sucrée ; sans lui, une demi-cuillère à café de moutarde ajoutée à la fin redonne du relief.",
    },
    {
      q: "L’alcool du cognac s’évapore-t-il à la cuisson ?",
      a: "Non, pas entièrement. La réduction en chasse une bonne partie, mais il en reste un peu dans la sauce. Pour des enfants, une femme enceinte ou une personne qui évite l’alcool, faites la version sans cognac.",
    },
    {
      q: "Quel poivre utiliser pour la sauce au poivre ?",
      a: "Du poivre noir en grains, concassé juste avant. Un poivre de Kampot, de Tellicherry ou de Penja apporte plus d’arômes, mais un bon poivre noir ordinaire convient. Évitez le poivre déjà moulu : il pique sans parfumer.",
    },
    {
      q: "Peut-on remplacer le fond de veau par du bouillon ?",
      a: "Oui, par un bouillon de bœuf ou de volaille, mais la sauce sera moins nappante : un bouillon contient moins de gélatine. Réduisez-le un peu plus longtemps, et comptez un peu plus de crème si elle reste liquide.",
    },
    {
      q: "Avec quelle viande servir la sauce au poivre ?",
      a: "D’abord le bœuf poêlé : entrecôte, faux-filet, filet, bavette ou onglet. Elle va aussi avec un magret de canard, une côte de veau, un rôti de porc ou un steak haché.",
    },
    {
      q: "Peut-on préparer la sauce au poivre à l’avance ?",
      a: "Oui, jusqu’à 2 jours avant, au réfrigérateur. Réchauffez-la à feu doux avec une cuillerée d’eau ou de fond, sans la faire bouillir fort. Ajoutez au dernier moment le jus de repos de la viande.",
    },
  ],
  nutrition: {
    calories: 190,
    protein: 2,
    fat: 18,
    saturatedFat: 12,
    carbs: 5,
    sugar: 2,
    fiber: 0.9,
    sodium: 250,
  },
  annotations: { hero: "le poivre grillé avant la crème", detail: "le steak frites, version bistrot" },
  images: {
    heroAlt:
      "Filet de bœuf grillé posé sur une sauce au poivre, avec gratin dauphinois et haricots verts dans une assiette blanche",
    detailAlt: "Steak nappé de sauce au poivre servi avec des frites dorées dans une assiette jaune pâle",
    credits: {
      hero: {
        photographer: "HarshLight",
        url: "https://www.flickr.com/photos/79172203@N00/5298917325",
        source: "Flickr",
        license: "CC BY 2.0",
      },
      detail: {
        photographer: "RG1033",
        url: "https://www.flickr.com/photos/30495098@N04/5585705287",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
    },
  },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  hero,
  detail,
  theme: {
    accent: "#B5793A",
    onAccent: "#1B1712",
    ink: "#7E4E18",
    tint: "#F8EFE4",
    deep: "#160F09",
    focus: "50% 50%",
  },
});
