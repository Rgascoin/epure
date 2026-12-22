import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t creme-anglaise
 */
export default defineRecipe({
  slug: "creme-anglaise",
  title: "Crème anglaise",
  seoTitle: "Crème anglaise à la vanille, cuite à 83 °C sans grumeaux",
  tagline: "Elle nappe la spatule, pas plus.",
  description:
    "Crème anglaise maison : 50 cl de lait, 5 jaunes, 80 g de sucre et une gousse de vanille, cuite à la nappe à 83 °C. Prête en 25 minutes pour 6.",
  summary:
    "Pour 6 personnes, faites infuser une gousse de vanille 10 minutes dans 50 cl de lait chaud. Fouettez 5 jaunes avec 80 g de sucre, versez le lait chaud dessus, puis remettez le tout sur feu doux en remuant sans arrêt jusqu’à 83 °C : la crème nappe la spatule. Filtrez aussitôt dans un saladier froid. Comptez 25 minutes, plus le refroidissement si vous la servez froide.",
  intro: [
    "La crème anglaise, c’est du lait vanillé épaissi par des jaunes d’œufs, sans farine ni fécule. Elle accompagne un fondant au chocolat, une tarte Tatin ou un crumble, et c’est sur elle que flottent les blancs de l’île flottante.",
    "Elle rate d’une seule façon : trop cuite, elle tourne. Les jaunes coagulent en petits grains et la crème devient granuleuse, comme des œufs brouillés sucrés.",
    "Le conseil qui change tout : un feu doux, une spatule qui ne s’arrête jamais, et un saladier froid prêt à côté pour l’y verser dès qu’elle nappe.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "crème anglaise",
    "recette crème anglaise",
    "crème anglaise maison",
    "crème anglaise vanille",
    "crème anglaise facile",
    "rattraper une crème anglaise",
    "crème anglaise à la nappe",
    "température crème anglaise",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 15 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "casserole à fond épais de 18 cm",
    "saladier",
    "fouet",
    "spatule en bois ou en silicone",
    "passoire fine",
    "thermomètre de cuisine (conseillé)",
  ],
  ingredients: [
    {
      items: [
        { qty: 50, unit: "cl", name: "lait entier", step: 5 },
        { qty: 1, name: "gousse de vanille", plural: "gousses de vanille", step: 1 },
        { qty: 5, name: "jaune d’œuf", plural: "jaunes d’œufs", step: 1 },
        { qty: 80, unit: "g", name: "sucre", note: "en poudre", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "L’infusion",
      steps: [
        {
          title: "Infuser la vanille",
          text: "Fendez la gousse de vanille en deux et grattez les graines avec la pointe d’un couteau. Mettez le lait, les graines et la gousse dans la casserole, portez à frémissement, puis couvrez hors du feu et laissez infuser 10 minutes.",
          timer: { minutes: 10, label: "Infusion de la vanille" },
        },
        {
          title: "Préparer le saladier froid",
          text: "Pendant l’infusion, posez un saladier propre et froid à côté du feu, avec la passoire fine dessus. Si votre cuisine est chaude, posez ce saladier dans un plus grand rempli d’eau froide et de glaçons.",
          tip: "La crème continue de cuire dans une casserole chaude. Le saladier froid l’arrête net au bon moment.",
        },
      ],
    },
    {
      title: "La cuisson",
      steps: [
        {
          title: "Mélanger jaunes et sucre",
          text: "Dans un autre saladier, fouettez les jaunes et le sucre jusqu’à ce que le mélange pâlisse légèrement et devienne lisse. Inutile de le faire mousser : les bulles gêneraient pour juger la cuisson.",
        },
        {
          title: "Verser le lait chaud",
          text: "Retirez la gousse et remettez le lait à frémir. Versez-en un tiers sur les jaunes en fouettant, pour les réchauffer doucement, puis le reste. Reversez le tout dans la casserole.",
        },
        {
          title: "Cuire à la nappe",
          text: "Sur feu doux, remuez sans arrêt à la spatule en dessinant des 8, en raclant le fond et les angles. Ne laissez jamais bouillir. La crème est prête à 83 °C, quand elle nappe la spatule et qu’un trait tracé au doigt reste net, sans couler.",
          tip: "Au-delà de 85 °C, les jaunes tournent. Si de petits grains apparaissent, versez aussitôt dans le saladier froid et passez un coup de mixeur plongeant.",
        },
        {
          title: "Filtrer et refroidir",
          text: "Versez immédiatement la crème à travers la passoire dans le saladier froid et fouettez quelques secondes pour stopper la cuisson. Servez-la tiède, ou posez un film directement sur sa surface et mettez-la au réfrigérateur pour la servir froide.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Les jaunes épaississent entre 70 et 85 °C",
      text: "Les protéines du jaune d’œuf se déroulent et se lient entre elles en chauffant : elles forment un réseau léger qui épaissit le lait. Vers 83 °C, la crème nappe. Au-delà de 85 °C, le réseau se resserre trop et les protéines se regroupent en grains : la crème tourne.",
    },
    {
      title: "Le sucre protège les jaunes",
      text: "Mélangé aux jaunes avant le lait, le sucre se glisse entre les protéines et retarde leur coagulation. Il laisse quelques degrés de marge avant que la crème ne tourne.",
    },
    {
      title: "Pourquoi verser le lait en deux fois",
      text: "Un premier tiers de lait chaud réchauffe les jaunes sans les cuire, en les diluant. Versé d’un coup sur des jaunes froids, tout le lait chaud en cuirait une partie au contact, en filaments.",
    },
  ],
  tips: [
    "Un thermomètre enlève tout le doute : arrêtez à 83 °C, jamais plus de 85 °C.",
    "Gardez la gousse de vanille grattée : rincée et séchée, elle parfume un bocal de sucre.",
    "Pour servir froid, faites la crème la veille : elle épaissit un peu en refroidissant et le goût de vanille se renforce.",
    "Une casserole à fond épais chauffe plus régulièrement : la crème attache moins au fond.",
  ],
  mistakes: [
    "La crème a tourné et fait des grains : elle a dépassé 85 °C. Versez-la dans un récipient froid et mixez-la au mixeur plongeant 30 secondes, elle redevient presque lisse.",
    "Elle reste liquide : elle n’a pas assez cuit. Remettez-la sur feu doux en remuant jusqu’à ce qu’elle nappe la spatule.",
    "Une peau se forme en refroidissant : le film n’était pas posé au contact. Retirez la peau ou passez la crème au fouet.",
    "Elle a attaché au fond : le feu était trop fort ou la spatule ne raclait pas. Transvasez sans gratter le fond, le goût de brûlé ne partirait plus.",
  ],
  variations: [
    {
      title: "Plus légère, avec moins de jaunes",
      text: "Avec 4 jaunes au lieu de 5, la crème est plus fluide et moins riche. Elle convient pour napper un gâteau au chocolat dense ou une île flottante.",
    },
    {
      title: "Au labo des sauces",
      text: "Plus légère ou plus épaisse, au café, au chocolat, à l’orange ou au rhum : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "La crème anglaise se garde 2 jours au réfrigérateur, dans une boîte fermée, un film posé sur la surface. Elle ne se congèle pas : elle se sépare à la décongélation. Ne la laissez pas à température ambiante plus de 2 heures.",
  pairings: [
    { slug: "ile-flottante", role: "base", why: "c’est elle qui fait le lac où flottent les blancs" },
    { slug: "fondant-au-chocolat", role: "with", why: "froide, versée autour du fondant encore tiède" },
    { slug: "tarte-tatin", role: "with", why: "froide ou tiède, à la place de la crème fraîche" },
    { slug: "crumble-aux-pommes", role: "with", why: "froide, versée sur le crumble encore chaud" },
    { slug: "gateau-au-chocolat", role: "with", why: "pour napper une part de gâteau un peu dense" },
  ],
  lab: {
    makes: "environ 60 cl, de quoi napper des desserts pour 6",
    dial: {
      label: "Épaisseur",
      steps: [
        {
          id: "legere",
          label: "légère",
          set: { "jaune d’œuf": 4 },
          effect:
            "Avec 4 jaunes, la crème coule librement et nappe à peine. Elle cuit un peu plus vite : surveillez le trait sur la spatule.",
          use: "une île flottante, un gâteau au chocolat dense",
        },
        {
          id: "nappante",
          label: "nappante",
          base: true,
          effect:
            "5 jaunes pour 50 cl de lait : elle nappe la spatule et entoure un dessert sans couler au fond de l’assiette.",
          use: "un fondant, une tarte Tatin, un crumble",
        },
        {
          id: "epaisse",
          label: "épaisse",
          set: { "jaune d’œuf": 7 },
          effect:
            "Avec 7 jaunes, elle devient onctueuse, presque comme une crème à boire à la cuillère. Elle reste fragile : même cuisson, à 83 °C, pas plus.",
          use: "une base de glace à la vanille, une crème à servir seule",
        },
      ],
    },
    additions: [
      {
        id: "cafe",
        label: "café",
        name: "Crème anglaise au café",
        items: [{ qty: 1, unit: "cas", name: "café soluble", step: 0.5 }],
        replaces: ["gousse de vanille"],
        how: "Faites dissoudre le café soluble dans le lait chaud, à la place de la vanille, puis continuez la recette.",
        effect: "Un goût de café franc, pour un gâteau au chocolat ou une île flottante.",
      },
      {
        id: "chocolat",
        label: "chocolat",
        name: "Crème anglaise au chocolat",
        items: [{ qty: 50, unit: "g", name: "chocolat noir", note: "haché", step: 10 }],
        how: "Versez la crème encore chaude, juste filtrée, sur le chocolat haché et fouettez jusqu’à ce qu’il soit fondu.",
        effect: "Une crème chocolatée plus épaisse, pour des poires pochées ou un gâteau à la vanille.",
      },
      {
        id: "orange",
        label: "zeste d’orange",
        name: "Crème anglaise à l’orange",
        items: [{ qty: 1, name: "orange non traitée", plural: "oranges non traitées", note: "le zeste", step: 1 }],
        how: "Râpez le zeste dans le lait avec la vanille et laissez infuser ; il reste dans la passoire au moment de filtrer.",
        effect: "Une note d’agrume qui va très bien avec le chocolat et les desserts de Noël.",
      },
      {
        id: "rhum",
        label: "rhum",
        name: "Crème anglaise au rhum",
        items: [{ qty: 2, unit: "cas", name: "rhum ambré", step: 1 }],
        how: "Ajoutez le rhum à la crème refroidie, en fouettant.",
        effect: "Une chaleur ronde, pour un far, une tarte aux pommes ou une bûche.",
        caution: "Alcool non cuit : pas pour les enfants, les femmes enceintes ni les personnes qui évitent l’alcool.",
      },
    ],
    blends: [
      {
        with: ["cafe", "chocolat"],
        name: "Crème anglaise moka",
        text: "Le café dans le lait, le chocolat fondu à la fin : une crème qui accompagne un gâteau au chocolat, une bûche ou des profiteroles.",
      },
    ],
  },
  faq: [
    {
      q: "Comment rattraper une crème anglaise qui a tourné ?",
      a: "Versez-la aussitôt dans un récipient froid et passez-la au mixeur plongeant 30 secondes. Les grains se brisent et la crème redevient presque lisse. Si elle reste un peu granuleuse, filtrez-la au chinois.",
    },
    {
      q: "À quelle température cuire une crème anglaise ?",
      a: "83 °C. À cette température, elle nappe la spatule. Au-delà de 85 °C, les jaunes coagulent en grains et la crème tourne. Sans thermomètre, fiez-vous au trait tracé au doigt sur la spatule : il doit rester net.",
    },
    {
      q: "Que faire des blancs d’œufs ?",
      a: "Une île flottante, des meringues, un financier ou une mousse au chocolat. Les blancs se gardent 3 jours au réfrigérateur dans une boîte fermée, et se congèlent plusieurs mois.",
    },
    {
      q: "Peut-on faire une crème anglaise sans gousse de vanille ?",
      a: "Oui, avec 1 cuillère à café d’extrait de vanille ajoutée en fin de cuisson, ou avec du sucre vanillé à la place d’une partie du sucre. Le goût est moins profond, mais la texture est la même.",
    },
    {
      q: "Combien de temps se garde la crème anglaise ?",
      a: "2 jours au réfrigérateur, dans une boîte fermée, un film posé sur la surface. Elle ne se congèle pas : elle se sépare à la décongélation.",
    },
  ],
  nutrition: {
    calories: 151,
    protein: 5,
    fat: 6.8,
    saturatedFat: 3.3,
    carbs: 17.4,
    sugar: 17.3,
    fiber: 0,
    sodium: 40,
  },
  annotations: { hero: "un lac de crème, pas plus", detail: "le trait au doigt reste net" },
  images: {
    heroAlt:
      "Tranche de terrine au chocolat posée sur un fond de crème anglaise, avec des pistaches, dans une assiette blanche",
    detailAlt: "Crème anglaise lisse et jaune pâle dans une casserole, une cuillère posée dedans",
    credits: {
      hero: {
        photographer: "ilmungo",
        url: "https://www.flickr.com/photos/48094050@N00/75277859",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
      detail: {
        photographer: "Banjo Brown",
        url: "https://www.flickr.com/photos/8561899@N04/2067963484",
        source: "Flickr",
        license: "CC BY 2.0",
      },
    },
  },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  hero,
  detail,
  theme: {
    accent: "#E0B640",
    onAccent: "#1B1712",
    ink: "#735A0E",
    tint: "#FCF6E1",
    deep: "#17130A",
    focus: "50% 55%",
  },
});
