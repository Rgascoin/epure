import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t beignets
 */
export default defineRecipe({
  slug: "beignets",
  title: "Beignets au sucre",
  seoTitle: "Beignets au sucre moelleux, à la pâte levée",
  tagline: "Gonflés d’air, pas d’huile.",
  description:
    "Beignets au sucre moelleux : une pâte levée de 500 g de farine, deux pousses et une friture à 170 °C. Pour 20 beignets, dont 40 minutes de travail.",
  summary:
    "Pour 20 beignets, pétrissez 500 g de farine avec 20 cl de lait tiède, 2 œufs, 60 g de sucre, 7 g de levure de boulanger sèche et 70 g de beurre. Laissez lever 1 h 30, étalez à 1,2 cm, coupez des carrés de 6 cm et laissez regonfler 45 minutes. Faites-les frire à 170 °C, 1 min 30 à 2 minutes par face, puis poudrez-les de sucre glace. Comptez 3 h 30, dont 40 minutes de travail.",
  intro: [
    "Ces beignets sont faits d’une pâte levée, cousine de la brioche : dorés dehors, filants et légers dedans, creux par endroits. Rien à voir avec une pâte à frire coulante. Ici, c’est la levure qui les gonfle, et la friture ne dure que quelques minutes.",
    "Ils ratent pour deux raisons. Une seconde pousse écourtée donne des beignets denses. Une huile trop chaude les brunit alors que le centre est encore cru, et trop froide, elle les imbibe.",
    "Le conseil qui change tout : tenir l’huile à 170 °C, thermomètre en main, et frire par quatre. C’est un peu plus bas que pour des bugnes, parce que ces beignets sont bien plus épais.",
  ],
  category: "Goûter",
  cuisine: "Française",
  keywords: [
    "beignets au sucre",
    "recette beignets",
    "beignets moelleux",
    "beignets de carnaval",
    "beignets mardi gras",
    "pâte à beignets levée",
    "beignets levure de boulanger",
    "beignets maison",
    "température huile beignets",
  ],
  diet: ["vegetarian"],
  servings: 20,
  servingsLabel: { one: "beignet", other: "beignets" },
  times: { prep: 40, cook: 35, rest: 135 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["mardi-gras"],
  equipment: [
    "robot avec crochet, ou un grand saladier",
    "rouleau à pâtisserie",
    "casserole haute et lourde de 24 cm",
    "thermomètre de cuisson",
    "écumoire",
    "grille et papier absorbant",
  ],
  ingredients: [
    {
      title: "La pâte",
      items: [
        { qty: 500, unit: "g", name: "farine T45", note: "ou de gruau", step: 10 },
        { qty: 60, unit: "g", name: "sucre en poudre", step: 5 },
        {
          qty: 7,
          unit: "g",
          name: "levure de boulanger sèche",
          note: "instantanée, ou {20 g} de levure fraîche",
          step: 1,
        },
        { qty: 8, unit: "g", name: "sel fin", step: 1 },
        { qty: 20, unit: "cl", name: "lait entier", note: "tiède, 30 °C environ", step: 1 },
        { qty: 2, name: "œuf", plural: "œufs", note: "à température ambiante", step: 1 },
        { qty: 1, name: "citron non traité", plural: "citrons non traités", note: "pour le zeste", step: 1 },
        { qty: 70, unit: "g", name: "beurre doux", note: "mou, en morceaux", step: 5 },
        { name: "farine", note: "pour le plan de travail" },
      ],
    },
    {
      title: "La friture et la finition",
      items: [
        { qty: 2, unit: "l", name: "huile de friture", note: "tournesol ou arachide", fixed: true },
        { qty: 50, unit: "g", name: "sucre glace", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Pétrir",
          text: "Mélangez la farine, le sucre, la levure et le sel. Ajoutez le lait tiède, les œufs et le zeste du citron, puis pétrissez 5 minutes à petite vitesse. Incorporez le beurre mou et pétrissez encore 8 minutes, jusqu’à une pâte lisse, souple, qui se décolle du bol. À la main, prolongez de quelques minutes.",
          timer: { minutes: 13, label: "Pétrissage" },
          tip: "La pâte colle un peu, c’est normal. Résistez à l’envie d’ajouter de la farine, les beignets seraient secs.",
        },
        {
          title: "Laisser lever",
          text: "Formez une boule, couvrez et laissez lever 1 h 30 à température ambiante, loin des courants d’air. La pâte doit doubler de volume. S’il fait frais chez vous, fiez-vous au volume plus qu’à l’horloge.",
          timer: { minutes: 90, label: "Première pousse" },
        },
        {
          title: "Étaler et couper",
          text: "Chassez l’air en appuyant du plat de la main. Sur un plan de travail à peine fariné, étalez la pâte en un rectangle de 24 × 30 cm, sur 1,2 cm d’épaisseur. Coupez {20 carrés} de 6 cm avec un grand couteau, d’un geste net, sans scier.",
          tip: "Couper des carrés évite les chutes. Avec un emporte-pièce rond, il faut réétaler, et les beignets du second tour lèvent moins bien.",
        },
        {
          title: "Laisser regonfler",
          text: "Posez les carrés sur du papier cuisson, espacés de 3 cm. Couvrez d’un torchon et laissez regonfler 45 minutes. Ils sont prêts quand l’empreinte d’un doigt remonte lentement, sans disparaître tout à fait.",
          timer: { minutes: 45, label: "Seconde pousse" },
        },
      ],
    },
    {
      title: "La friture",
      steps: [
        {
          title: "Chauffer l’huile",
          text: "Pendant la fin de la pousse, versez l’huile dans la casserole, sans dépasser la moitié de sa hauteur, et chauffez-la à 170 °C à feu moyen, environ 12 minutes.",
          timer: { minutes: 12, label: "Chauffe de l’huile" },
          tip: "Ne quittez pas la casserole des yeux, tournez le manche vers l’intérieur et gardez un couvercle à portée de main. Si l’huile fume, coupez le feu.",
        },
        {
          title: "Frire par quatre",
          text: "Découpez le papier autour de chaque beignet et glissez-en 4 au ras de l’huile, papier compris, que vous retirez à la pince. Comptez 1 min 30 à 2 minutes par face, jusqu’à une belle couleur blond foncé. Laissez l’huile remonter à 170 °C avant la fournée suivante.",
          timer: { minutes: 2, label: "Friture d’une face" },
          tip: "Ouvrez le premier beignet avant de continuer : la mie doit être filante et sèche. Si le centre colle, baissez un peu l’huile et prolongez.",
        },
        {
          title: "Égoutter et sucrer",
          text: "Égouttez les beignets sur la grille garnie de papier absorbant. Quand ils sont tièdes, poudrez-les généreusement de sucre glace à travers une passoire. Laissez l’huile refroidir complètement avant de la déplacer.",
        },
      ],
    },
  ],
  science: [
    {
      title: "La levure gonfle, la vapeur finit",
      text: "Pendant les deux pousses, la levure transforme des sucres en gaz carbonique, retenu par le réseau de gluten. Dans l’huile, ces bulles se dilatent et l’eau de la pâte devient vapeur : le beignet gonfle encore pendant les premières secondes, avant que la croûte ne se fige.",
    },
    {
      title: "La bande claire au milieu",
      text: "Un beignet bien levé est plein d’air et flotte haut sur l’huile. Le milieu de sa tranche ne trempe jamais longtemps et reste pâle. Cette ceinture claire est donc bon signe : la seconde pousse était suffisante.",
    },
    {
      title: "Pourquoi 170 °C et pas 180",
      text: "Le sucre, le lait et les œufs de la pâte brunissent vite. Avec plus d’un centimètre d’épaisseur, il faut laisser à la chaleur le temps d’atteindre le centre avant que la surface ne fonce trop. Une huile un peu moins chaude donne ce délai.",
    },
  ],
  tips: [
    "Pour un goûter sans se lever tôt, faites la première pousse au réfrigérateur, une nuit entière. La pâte froide s’étale mieux ; comptez alors une bonne heure de seconde pousse.",
    "Vérifiez l’huile avant chaque fournée : elle perd plusieurs degrés quand la pâte y entre.",
    "Retournez les beignets une seule fois, avec deux cuillères ou une écumoire, pour ne pas les dégonfler.",
    "Pour qu’ils accrochent mieux, roulez-les encore tièdes dans du sucre en poudre à la place du sucre glace.",
  ],
  mistakes: [
    "Frire avant la fin de la seconde pousse : les beignets sont lourds et se fendent sur le côté. L’empreinte du doigt doit remonter lentement.",
    "Une huile trop chaude : ils sont bruns en une poignée de secondes et crus au centre. Coupez le feu, sans déplacer la casserole, et attendez que l’huile redescende à 170 °C.",
    "Un lait brûlant : au-delà de 50 °C, la levure meurt et la pâte ne lève plus. Il doit être à peine tiède au doigt.",
    "Trop en mettre à la fois : l’huile refroidit, la croûte tarde et les beignets boivent. Quatre par fournée dans une casserole de 24 cm, pas plus.",
  ],
  variations: [
    {
      title: "Fourrés à la confiture",
      text: "Piquez le côté des beignets froids avec une douille fine et injectez une cuillère à café de confiture de framboise ou d’abricot. Il en faut environ 200 g pour les 20.",
    },
    {
      title: "À la fleur d’oranger",
      text: "Remplacez 2 cuillères à soupe de lait par autant d’eau de fleur d’oranger, et gardez le zeste de citron.",
    },
    {
      title: "Au sucre et à la cannelle",
      text: "Mélangez 80 g de sucre en poudre et 1 cuillère à café de cannelle, et roulez-y les beignets encore chauds. Le sucre glace devient inutile.",
    },
  ],
  storage:
    "Ils sont à leur meilleur le jour même. Le lendemain, gardés dans une boîte fermée à température ambiante, quelques secondes au micro-ondes leur rendent du moelleux. Au-delà, ils sèchent. Fourrés à la confiture, mangez-les dans la journée. La pâte crue attend une nuit au réfrigérateur, bien couverte.",
  pairing: "Un chocolat chaud, un café au lait ou un verre de jus de pomme.",
  faq: [
    {
      q: "Quelle température pour frire des beignets ?",
      a: "170 °C pour une pâte levée épaisse comme celle-ci. À 180 °C et plus, ils brunissent avant que le centre soit cuit. À moins de 160 °C, ils absorbent l’huile. Un thermomètre de cuisson est le meilleur achat pour ce genre de recette.",
    },
    {
      q: "Pourquoi mes beignets sont-ils gras ?",
      a: "L’huile n’était pas assez chaude, le plus souvent parce qu’il y avait trop de beignets à la fois. Faites-les frire par quatre, laissez l’huile remonter à 170 °C entre deux fournées, et égouttez-les sur une grille plutôt qu’à plat sur une assiette.",
    },
    {
      q: "Peut-on cuire ces beignets au four ?",
      a: "Oui, mais vous obtiendrez de petites brioches. Badigeonnez-les de lait et cuisez-les une douzaine de minutes à 180 °C, jusqu’à ce qu’ils soient dorés, puis passez-les au beurre fondu et au sucre. C’est bon et moins gras, sans la croûte fine de la friture.",
    },
    {
      q: "Peut-on préparer la pâte à beignets la veille ?",
      a: "Oui. Après le pétrissage, couvrez la pâte et laissez-la lever toute la nuit au réfrigérateur. Le lendemain, étalez-la froide, coupez les carrés et laissez-les regonfler une bonne heure à température ambiante avant de les frire.",
    },
    {
      q: "Peut-on remplacer la levure de boulanger par de la levure chimique ?",
      a: "Non, pas dans cette recette : la texture filante vient des deux pousses. Avec de la levure chimique, tournez-vous vers des bugnes ou une pâte à beignets plus liquide, sans attente mais moins aérée.",
    },
    {
      q: "Que faire si l’huile prend feu ?",
      a: "Coupez le feu si vous pouvez l’atteindre, couvrez la casserole avec un couvercle et ne la déplacez pas. Ne jetez jamais d’eau dessus : elle projetterait l’huile enflammée. Si le feu ne s’éteint pas, sortez et appelez le 18 ou le 112.",
    },
  ],
  nutrition: {
    calories: 182,
    protein: 3.6,
    fat: 8,
    saturatedFat: 2.8,
    carbs: 23.7,
    sugar: 6,
    fiber: 0.8,
    sodium: 170,
  },
  annotations: { hero: "du sucre jusqu’au bout du nez", detail: "la ceinture claire, bon signe" },
  images: {
    heroAlt: "Beignets carrés et gonflés, dorés et poudrés de sucre glace, dans un bol en bois foncé",
    detailAlt: "Trois beignets ronds poudrés de sucre glace, empilés, avec leur bande claire au milieu",
    credits: {
      hero: { photographer: "Keesha's Kitchen", url: "https://www.pexels.com/photo/beignets-in-a-bowl-13988842/" },
      detail: {
        photographer: "Viktoriia Kondratiuk",
        url: "https://www.pexels.com/photo/tower-of-sweet-doughnuts-18783672/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#E0A44E",
    onAccent: "#1B1712",
    ink: "#80500F",
    tint: "#FCF3E3",
    deep: "#1A1209",
    focus: "50% 60%",
  },
});
