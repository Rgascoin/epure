import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "steak-sauce-echalote",
  title: "Steak sauce à l’échalote",
  seoTitle: "Bavette à l’échalote : cuisson et sauce en 25 min",
  tagline: "La sauce naît dans la poêle.",
  description:
    "Bavette à l’échalote pour 4 : viande saisie à feu vif puis reposée, échalotes fondues, vinaigre et bouillon dans la même poêle. Prêt en 25 minutes.",
  summary:
    "Pour 4 personnes, saisissez 4 bavettes de 160 g 2 minutes par face dans une poêle très chaude, puis laissez-les reposer. Dans la même poêle, faites fondre 5 échalotes au beurre, déglacez avec 3 cuillerées à soupe de vinaigre et 200 ml de bouillon, laissez réduire et liez au beurre. Tranchez contre le grain. Prêt en 25 minutes.",
  intro: [
    "Le plat de bistrot qui tient sur une seule poêle. La viande cuit vite, puis elle se repose pendant que les échalotes fondent dans ce qu’elle a laissé.",
    "La bavette a de longues fibres. Tranchée en travers, elle est tendre ; coupée dans l’autre sens, elle résiste. Tout le reste de la recette est plus facile que ce coup de couteau.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "steak sauce échalote",
    "bavette à l’échalote",
    "sauce à l’échalote",
    "bavette sauce échalote",
    "cuisson bavette poêle",
    "steak de bœuf échalotes",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 8, cook: 17 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "poêle en fonte, en acier ou en inox de 28 cm",
    "pince de cuisine",
    "assiette et papier aluminium",
    "couteau à trancher",
  ],
  ingredients: [
    {
      title: "La viande",
      items: [
        { qty: 4, name: "bavette d’aloyau", plural: "bavettes d’aloyau", note: "{=160 g} chacune", step: 1 },
        { qty: 1, unit: "cas", name: "huile neutre", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
    {
      title: "La sauce",
      items: [
        { qty: 5, name: "échalote", plural: "échalotes", note: "environ {150 g}", step: 1 },
        { qty: 50, unit: "g", name: "beurre", step: 5 },
        { qty: 3, unit: "cas", name: "vinaigre de vin rouge", step: 1 },
        { qty: 200, unit: "ml", name: "bouillon de bœuf", step: 25 },
        { qty: 4, unit: "brin", name: "persil plat", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La viande",
      steps: [
        {
          title: "Préparer viande et échalotes",
          text: "Sortez la viande du réfrigérateur et épongez-la soigneusement. Émincez finement les échalotes. Coupez {30 g} de beurre en dés et remettez-le au froid. Hachez le persil.",
        },
        {
          title: "Saisir les bavettes",
          text: "Chauffez l’huile à feu vif jusqu’à ce qu’elle fume à peine. Salez la viande et posez-la. Pour une cuisson saignante, comptez 2 minutes par face, soit 4 minutes ; pour une cuisson à point, une minute de plus par face.",
          timer: { minutes: 4, label: "Bavettes saisies" },
          tip: "Dans une poêle de moins de 28 cm, faites deux tournées.",
        },
        {
          title: "Laisser reposer",
          text: "Posez les bavettes sur l’assiette, poivrez, couvrez lâchement d’aluminium. Elles restent là pendant toute la sauce, une dizaine de minutes. Gardez la poêle telle quelle : ne la lavez pas.",
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Fondre les échalotes",
          text: "Baissez à feu moyen. Mettez {20 g} de beurre et les échalotes, et remuez 6 minutes. Elles deviennent souples et blondes, sans brunir.",
          timer: { minutes: 6, label: "Échalotes fondues" },
        },
        {
          title: "Déglacer et réduire",
          text: "Versez le vinaigre, laissez-le s’évaporer presque entièrement en grattant le fond, puis ajoutez {200 ml} de bouillon. Laissez réduire 4 minutes à feu vif : il en reste environ la moitié.",
          timer: { minutes: 4, label: "La sauce réduit" },
        },
        {
          title: "Monter au beurre",
          text: "Coupez le feu. Ajoutez le beurre froid en remuant la poêle, puis le jus rendu par la viande et le persil. Goûtez avant de saler, le bouillon a réduit.",
        },
        {
          title: "Trancher et napper",
          text: "Repérez les fibres de la viande et coupez-la en travers, en tranches de 1 cm. Versez la sauce autour et servez sur des assiettes chaudes.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi laisser reposer",
      text: "Sous la chaleur, les fibres se contractent et poussent le jus vers le centre. En quelques minutes hors du feu, elles se relâchent et le jus épaissit un peu. Une viande tranchée trop tôt le perd dans l’assiette.",
    },
    {
      title: "Une sauce liée au beurre froid",
      text: "Le beurre froid fond lentement et se disperse en gouttelettes dans le bouillon réduit. Il épaissit la sauce et la rend brillante. Dans un liquide qui bout, il se sépare et surnage.",
    },
  ],
  tips: [
    "Une poêle en inox ou en fonte accroche les sucs, qui font la sauce. L’antiadhésive en laisse peu.",
    "Avec un thermomètre : 50 à 52 °C au centre pour une viande saignante, 57 à 60 °C pour une cuisson à point.",
    "Prenez un bouillon peu salé, il concentre en réduisant.",
    "L’onglet et la hampe se cuisent et se tranchent de la même façon.",
  ],
  mistakes: [
    "Poser une viande humide : elle bout avant de dorer. Épongez-la bien.",
    "Piquer la viande avec une fourchette : utilisez une pince, le jus reste dedans.",
    "Laisser brûler les échalotes : elles deviennent amères. Baissez le feu avant de les mettre.",
    "Trancher dans le sens des fibres : la bavette devient élastique.",
  ],
  variations: [
    {
      title: "Au vin rouge",
      text: "Remplacez le vinaigre par 150 ml de vin rouge, réduit presque à sec avant le bouillon. L’alcool s’évapore en grande partie, pas en totalité.",
    },
    {
      title: "À la crème",
      text: "Ajoutez 100 ml de crème entière après la réduction du bouillon et supprimez le beurre froid.",
    },
    {
      title: "À la moutarde",
      text: "Une cuillerée à soupe de moutarde à l’ancienne, hors du feu, donne une sauce plus relevée.",
    },
  ],
  storage:
    "La viande se mange aussitôt. Un reste se garde 2 jours au réfrigérateur : tranchez-le fin et mangez-le froid, en salade ou en sandwich. La sauce se garde 2 jours et se réchauffe à feu très doux.",
  pairing:
    "Un saint-émilion, rouge aux notes de fruits noirs et de réglisse, servi à 17 °C ; ou un jus de raisin rouge. Des frites, une purée ou une salade verte bien assaisonnée.",
  faq: [
    {
      q: "Combien de temps cuire une bavette à la poêle ?",
      a: "2 minutes par face pour une pièce de 160 g et de 1,5 à 2 cm d’épaisseur, si vous l’aimez saignante. Une minute de moins en tout pour bleu, une minute de plus par face pour à point. Laissez-la ensuite reposer.",
    },
    {
      q: "Dans quel sens couper la bavette ?",
      a: "En travers des fibres, bien visibles sur ce morceau. Tournez l’assiette jusqu’à les voir horizontales et tranchez à la verticale.",
    },
    {
      q: "Peut-on faire la sauce sans vinaigre ?",
      a: "Oui, avec 150 ml de vin rouge ou de vin blanc, réduit presque à sec. Sans acidité du tout, la sauce paraît plate : ajoutez au moins un trait de citron à la fin.",
    },
    {
      q: "Peut-on manger une viande saignante enceinte ?",
      a: "Non. Pour éviter la toxoplasmose et les bactéries, les femmes enceintes mangent leur viande bien cuite à cœur. Comptez alors 5 minutes par face à feu moyen et choisissez une pièce fine.",
    },
    {
      q: "Quel autre morceau utiliser ?",
      a: "De l’onglet, de la hampe, du faux-filet ou du rumsteck. L’onglet et la hampe ont aussi de longues fibres et se tranchent en travers.",
    },
  ],
  nutrition: { calories: 390, protein: 35, fat: 25, saturatedFat: 12, carbs: 5, sugar: 3, fiber: 1, sodium: 650 },
  annotations: { hero: "tranchée en travers des fibres", detail: "doré dehors, rosé au centre" },
  images: {
    heroAlt: "Bavette saignante coupée en tranches, nappée de sauce brune et de persil, dans une assiette blanche",
    detailAlt: "Pièce de bœuf dorée et tranchée, rosée au centre, avec des herbes sur une planche en bois",
    credits: {
      hero: {
        photographer: "nordique",
        url: "https://www.flickr.com/photos/28435100@N00/4676784391",
        source: "Flickr",
        license: "CC BY 2.0",
      },
      detail: {
        photographer: "Aaron Johnson",
        url: "https://www.pexels.com/photo/a-sliced-cooked-meat-on-a-wooden-plate-7807407/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#B5553C", onAccent: "#FFFFFF", ink: "#9F4B35", tint: "#F6EBE8", deep: "#120806", focus: "50% 50%" },
});
