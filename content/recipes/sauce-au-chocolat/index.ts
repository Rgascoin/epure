import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-au-chocolat
 */
export default defineRecipe({
  slug: "sauce-au-chocolat",
  title: "Sauce au chocolat",
  seoTitle: "Sauce au chocolat maison, lisse et brillante en 10 min",
  tagline: "Elle coule chaude et nappe tiède.",
  description:
    "Sauce au chocolat maison pour 8 : 200 g de chocolat noir, 20 cl de lait et 10 cl de crème. Prête en 10 minutes pour profiteroles, poires et crêpes.",
  summary:
    "Pour 8 personnes, soit environ 45 cl, faites frémir 20 cl de lait entier et 10 cl de crème avec 1 cuillère à soupe de sucre et une pincée de sel. Versez en deux fois sur 200 g de chocolat noir haché et mélangez du centre vers les bords jusqu’à ce que la sauce soit lisse et brillante. Elle est prête en 10 minutes et se garde 3 jours au réfrigérateur ; elle fige au froid et se réchauffe au bain-marie.",
  intro: [
    "C’est la sauce des profiteroles et des poires Belle-Hélène, celle qu’on verse à table. Du chocolat noir, du lait pour la fluidité, un peu de crème pour la rondeur. Chaude, elle coule ; tiède, elle nappe.",
    "Elle rate quand le chocolat chauffe trop fort : il devient granuleux et perd son brillant. Il peut aussi se figer d’un bloc si on ne lui donne qu’une cuillère de liquide.",
    "Alors on ne met jamais la casserole de chocolat directement sur le feu. C’est le lait frémissant qui le fait fondre, en deux fois, et la spatule fait le reste.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "sauce au chocolat",
    "sauce chocolat",
    "recette sauce chocolat",
    "sauce chocolat pour profiteroles",
    "sauce chocolat facile",
    "sauce chocolat au lait",
    "nappage chocolat chaud",
    "rattraper chocolat granuleux",
    "sauce chocolat pour crêpes",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 5 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "petite casserole",
    "saladier de 1 l",
    "maryse ou petite spatule",
    "couteau à dents, pour hacher le chocolat",
  ],
  ingredients: [
    {
      items: [
        { qty: 200, unit: "g", name: "chocolat noir", note: "60 à 70 % de cacao", step: 10 },
        { qty: 20, unit: "cl", name: "lait entier", step: 1 },
        { qty: 10, unit: "cl", name: "crème liquide entière", note: "30 % de matières grasses", step: 1 },
        { qty: 1, unit: "cas", name: "sucre en poudre", step: 0.5 },
        { qty: 1, unit: "pincee", name: "sel fin", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Hacher le chocolat",
          text: "Hachez le chocolat au couteau à dents, en morceaux de la taille d’un pois chiche ou plus petits, et mettez-le dans un saladier bien sec. Plus les morceaux sont réguliers, plus la fonte l’est aussi.",
        },
        {
          title: "Chauffer lait et crème",
          text: "Versez le lait et la crème dans la casserole avec le sucre et le sel. Chauffez à feu moyen en remuant, jusqu’à ce que des bulles fines apparaissent sur les bords. Retirez du feu avant la vraie ébullition.",
        },
        {
          title: "Verser en deux fois",
          text: "Versez la moitié du liquide sur le chocolat et laissez-le fondre 1 minute sans y toucher. Mélangez ensuite à la maryse, en petits cercles serrés au centre. La sauce paraît d’abord épaisse, presque tranchée : continuez, elle se lisse.",
          timer: { minutes: 1, label: "Fonte du chocolat" },
          tip: "Restez au centre et élargissez peu à peu, sans fouetter : le fouet met des bulles d’air qui ternissent la sauce.",
        },
        {
          title: "Détendre et servir",
          text: "Ajoutez le reste du liquide chaud en filet, toujours en mélangeant, jusqu’à ce que la sauce soit lisse et brillante, et coule en ruban de la spatule. Servez-la chaude pour qu’elle coule, ou attendez qu’elle tiédisse pour qu’elle nappe.",
          tip: "Trop épaisse au moment de servir ? Une cuillère à soupe de lait chaud suffit à la détendre. Ajoutez-la chaude, jamais froide.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une émulsion de beurre de cacao",
      text: "Le chocolat noir contient environ 40 % de beurre de cacao. En mélangeant au centre, on disperse ce gras en gouttelettes fines dans l’eau du lait, aidé par la lécithine du chocolat et les protéines du lait. Une fois l’émulsion formée, la surface devient lisse et réfléchit la lumière.",
    },
    {
      title: "Pourquoi un peu d’eau fige le chocolat",
      text: "Le chocolat fondu est une suspension de cacao et de sucre dans du gras. Quelques gouttes d’eau suffisent à mouiller le sucre, qui s’agglomère en pâte dure. Avec bien plus de liquide, tout se dissout et redevient fluide : d’où l’intérêt de verser une vraie moitié de lait, pas une cuillère.",
    },
    {
      title: "Pourquoi elle épaissit en refroidissant",
      text: "Le beurre de cacao fond vers 34 °C. En dessous, il recommence à cristalliser et la sauce se tient. Au réfrigérateur, elle prend comme une ganache souple ; un bain-marie la fait redevenir coulante.",
    },
  ],
  tips: [
    "Choisissez un chocolat que vous mangeriez seul, à 60 ou 70 % : la sauce n’a que lui pour goût. Au-delà de 75 %, doublez le sucre.",
    "Pour la garder chaude pendant le repas, posez le saladier sur une casserole d’eau chaude, feu éteint.",
    "Pour la réchauffer, bain-marie doux, ou micro-ondes par courtes impulsions en remuant entre chaque.",
    "Versez-la à table plutôt qu’en cuisine : sur de la glace ou des choux froids, elle se fige en une fine coque.",
  ],
  mistakes: [
    "Mettre le chocolat directement sur le feu : il accroche, devient granuleux et prend un goût de brûlé. S’il est seulement granuleux, un filet de lait chaud et un coup de mixeur plongeant le rattrapent ; brûlé, il faut recommencer.",
    "Un saladier ou une spatule mouillés : le chocolat se fige en pâte. Ajoutez franchement du lait chaud et mélangez, il redevient lisse.",
    "S’arrêter quand la sauce semble tranchée : c’est une étape normale, il n’y a pas encore assez de liquide. Continuez à mélanger et versez la suite.",
    "La faire bouillir pour la réchauffer : le gras se sépare et remonte en surface. Hors du feu, une cuillère de lait chaud et un coup de mixeur la relient à nouveau.",
  ],
  variations: [
    {
      title: "Au chocolat au lait",
      text: "Prenez 250 g de chocolat au lait, réduisez le lait à 15 cl et supprimez le sucre. La sauce est plus douce et un peu plus fluide.",
    },
    {
      title: "Sans produit laitier",
      text: "Remplacez le lait et la crème par 25 cl d’eau ou de boisson végétale, et vérifiez que le chocolat ne contient pas de lait. À l’eau, le goût de cacao est plus net et la sauce plus légère.",
    },
    {
      title: "Au labo des sauces",
      text: "Fluide, nappante ou épaisse, au café, à l’orange, au beurre salé ou au rhum : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "3 jours au réfrigérateur, dans un bocal fermé. Elle y prend la consistance d’une pâte à tartiner souple. Réchauffez-la doucement au bain-marie, seulement la quantité voulue, avec une cuillère de lait si besoin. Ne la laissez pas plus de 2 heures à température ambiante : elle contient du lait et de la crème.",
  pairings: [
    { slug: "profiteroles", role: "base", why: "versée chaude à table, sur les choux glacés" },
    { slug: "poires-belle-helene", role: "base", why: "chaude, sur la poire pochée et sa glace" },
    { slug: "crepes", role: "with", why: "tiède, étalée à la cuillère avant de plier la crêpe" },
    { slug: "gaufres", role: "with", why: "chaude, pour remplir les alvéoles" },
    { slug: "churros", role: "with", why: "en version épaisse, pour y tremper les churros" },
    { slug: "pancakes", role: "with", why: "tiède, en filet sur la pile" },
  ],
  lab: {
    makes: "environ 45 cl, de quoi napper des desserts pour 8",
    dial: {
      label: "Épaisseur",
      steps: [
        {
          id: "fluide",
          label: "fluide",
          set: { "lait entier": 28 },
          effect: "Avec 28 cl de lait, elle coule franchement, même tiède, et s’étale au fond de l’assiette.",
          use: "un fond d’assiette, une glace, un gâteau un peu sec",
        },
        {
          id: "nappante",
          label: "nappante",
          base: true,
          effect: "20 cl de lait et 10 cl de crème : elle coule chaude, puis accroche au dessert en tiédissant.",
          use: "des profiteroles, des poires, des gaufres",
        },
        {
          id: "epaisse",
          label: "épaisse",
          set: { "lait entier": 10 },
          effect:
            "Avec 10 cl de lait, elle tient sur ce qu’on y trempe. Elle est plus délicate à lisser : mélangez longtemps au centre, sans fouetter.",
          use: "des churros, une fondue de fruits, un glaçage de gâteau",
        },
      ],
    },
    additions: [
      {
        id: "cafe",
        label: "café",
        name: "Sauce au chocolat et au café",
        items: [{ qty: 2, unit: "cac", name: "café soluble", step: 0.5 }],
        how: "Faites dissoudre le café soluble dans le lait chaud avant de le verser sur le chocolat.",
        effect: "Il fait ressortir l’amertume du cacao. À dose double, le café passe devant.",
      },
      {
        id: "orange",
        label: "zeste d’orange",
        name: "Sauce au chocolat à l’orange",
        items: [{ qty: 1, name: "orange non traitée", plural: "oranges non traitées", note: "le zeste", step: 1 }],
        how: "Râpez le zeste dans le lait et la crème, chauffez, couvrez quelques minutes hors du feu, puis versez à travers une passoire.",
        effect: "Un parfum d’écorce, sans acidité, qui va aux crêpes et aux gâteaux de Noël.",
      },
      {
        id: "beurre-sale",
        label: "beurre demi-sel",
        name: "Sauce au chocolat au beurre salé",
        items: [{ qty: 30, unit: "g", name: "beurre demi-sel", note: "froid, en dés", step: 5 }],
        how: "Incorporez les dés de beurre à la fin, hors du feu, un par un, dans la sauce encore chaude.",
        effect: "Plus ronde, plus brillante, avec une pointe de sel qui coupe le sucre.",
      },
      {
        id: "cannelle",
        label: "cannelle",
        name: "Sauce au chocolat à la cannelle",
        items: [{ qty: 0.5, unit: "cac", name: "cannelle moulue", step: 0.25 }],
        how: "Délayez la cannelle dans le lait froid, puis faites-le chauffer avec la crème comme dans la recette.",
        effect: "Une note chaude et boisée, faite pour les churros et les poires.",
      },
      {
        id: "piment",
        label: "piment",
        name: "Sauce au chocolat pimentée",
        items: [{ qty: 1, unit: "pincee", name: "piment de Cayenne", step: 1 }],
        how: "Ajoutez le piment dans le lait chaud, goûtez la sauce finie, puis rajoutez-en si vous voulez : la chaleur monte lentement.",
        effect: "Un picotement en fin de bouche, qui laisse le goût du cacao intact.",
      },
      {
        id: "rhum",
        label: "rhum",
        name: "Sauce au chocolat au rhum",
        items: [{ qty: 2, unit: "cas", name: "rhum ambré", step: 1 }],
        how: "Mélangez le rhum à la sauce terminée, hors du feu, quand elle a un peu tiédi.",
        effect: "Une chaleur vanillée, pour des poires, des bananes ou une glace.",
        caution: "Alcool non cuit : pas pour les enfants, les femmes enceintes ni les personnes qui évitent l’alcool.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Comment rattraper une sauce au chocolat granuleuse ?",
      a: "Ajoutez 2 cuillères à soupe de lait chaud, hors du feu, et passez un coup de mixeur plongeant en gardant le pied au fond. Si le chocolat est seulement figé ou tranché, il redevient lisse. S’il sent le brûlé, il n’y a rien à faire, recommencez.",
    },
    {
      q: "Peut-on faire une sauce au chocolat sans crème ?",
      a: "Oui, avec 30 cl de lait entier à la place du lait et de la crème. Ajoutez 20 g de beurre à la fin pour retrouver un peu de rondeur. La sauce est plus légère et nappe un peu moins.",
    },
    {
      q: "Quel chocolat pour une sauce au chocolat ?",
      a: "Un chocolat noir entre 60 et 70 % de cacao, en tablette ou en pistoles. Évitez les pépites de cuisson, faites pour garder leur forme : elles fondent moins bien.",
    },
    {
      q: "Peut-on préparer la sauce au chocolat à l’avance ?",
      a: "Oui, jusqu’à 3 jours avant, au réfrigérateur dans un bocal fermé. Elle fige, c’est normal. Réchauffez-la doucement au bain-marie en remuant, avec une cuillère de lait chaud si elle reste trop épaisse.",
    },
    {
      q: "Comment garder la sauce au chocolat liquide ?",
      a: "Gardez-la au-dessus de 40 °C, au bain-marie, feu éteint. Pour un dessert froid où elle doit rester coulante, choisissez la version fluide, avec 28 cl de lait.",
    },
  ],
  nutrition: {
    calories: 200,
    protein: 3,
    fat: 15.4,
    saturatedFat: 9.3,
    carbs: 12,
    sugar: 10,
    fiber: 2.7,
    sodium: 40,
  },
  annotations: { hero: "à verser devant les invités", detail: "elle doit couler en ruban" },
  images: {
    heroAlt: "Sauce au chocolat noire et brillante versée en filet sur des choux garnis de crème au chocolat",
    detailAlt: "Louche de chocolat fondu lisse et brillant qui coule dans un petit bol, au-dessus d’un saladier",
    credits: {
      hero: {
        photographer: "Cyprus Eats",
        url: "https://www.pexels.com/photo/pouring-chocolate-sauce-to-cookies-15803796/",
      },
      detail: {
        photographer: "Anna Tarazevich",
        url: "https://www.pexels.com/photo/a-person-pouring-chocolate-on-silver-bowl-6036020/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#7A4A2E",
    onAccent: "#FFFFFF",
    ink: "#6B3D22",
    tint: "#F7EDE6",
    deep: "#170E09",
    focus: "48% 60%",
  },
});
