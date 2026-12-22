import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t kouign-amann
 */
export default defineRecipe({
  slug: "kouign-amann",
  title: "Kouign-amann",
  seoTitle: "Kouign-amann maison : la recette bretonne pas à pas",
  tagline: "Beurre et sucre font tout le reste.",
  description:
    "Kouign-amann maison pour 8 : 250 g de farine, 200 g de beurre demi-sel et 200 g de sucre, en trois tours. Cuit 40 minutes à 200 °C, il caramélise au moule.",
  summary:
    "Pour 8 personnes, pétrissez 250 g de farine, 15 cl d’eau tiède, 5 g de levure sèche et 3 g de sel, puis laissez pousser 1 heure. Enfermez 200 g de beurre demi-sel dans la pâte et donnez trois tours en saupoudrant 200 g de sucre, avec 15 minutes de froid entre chaque. Façonnez dans un moule de 24 cm, laissez lever 30 minutes et cuisez 35 à 40 minutes à 200 °C. Comptez environ 3 h 40, dont 45 minutes de travail.",
  intro: [
    "Le kouign-amann, « gâteau au beurre » en breton, est une pâte à pain feuilletée avec du beurre et du sucre, puis cuite jusqu’à ce que le sucre caramélise. Dessous, une croûte qui craque ; dedans, des couches moelleuses et beurrées.",
    "Il rate quand la pâte chauffe. Le beurre ramollit, perce la pâte, et le sucre fond en sirop avant d’arriver au four : le gâteau baigne alors dans le beurre au lieu de feuilleter.",
    "La règle : travailler vite et au froid. Un beurre froid mais souple, un plan de travail frais, et un quart d’heure au réfrigérateur entre chaque tour, même quand on est pressé.",
  ],
  category: "Goûter",
  cuisine: "Française",
  keywords: [
    "kouign-amann",
    "kouign amann",
    "recette kouign-amann",
    "kouign-amann maison",
    "kouign-amann traditionnel",
    "gâteau breton au beurre",
    "recette bretonne",
  ],
  diet: ["vegetarian"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 45, cook: 40, rest: 135 },
  difficulty: "Exigeant",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "moule rond de 24 cm, à bord haut",
    "rouleau à pâtisserie",
    "papier cuisson",
    "plaque pour recueillir le caramel",
    "grille",
  ],
  ingredients: [
    {
      title: "La pâte",
      items: [
        { qty: 250, unit: "g", name: "farine", note: "de blé, type 45 ou 55", step: 10 },
        { qty: 3, unit: "g", name: "sel fin", step: 1 },
        { qty: 5, unit: "g", name: "levure de boulanger sèche", note: "ou {10 g} de levure fraîche", step: 1 },
        { qty: 15, unit: "cl", name: "eau", note: "tiède", step: 1 },
      ],
    },
    {
      title: "Le feuilletage",
      items: [
        { qty: 200, unit: "g", name: "beurre demi-sel", note: "froid, plus un peu pour le moule", step: 10 },
        { qty: 200, unit: "g", name: "sucre", note: "en poudre", step: 10 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Pétrir la pâte",
          text: "Dans un saladier, mettez la farine, le sel d’un côté et la levure de l’autre. Versez l’eau tiède et pétrissez 10 minutes, à la main ou au robot, jusqu’à ce que la pâte soit lisse, souple et ne colle plus aux doigts.",
          timer: { minutes: 10, label: "Pétrissage" },
        },
        {
          title: "Laisser pousser",
          text: "Formez une boule, couvrez le saladier d’un torchon et laissez pousser 1 heure à température ambiante, loin des courants d’air. La pâte doit avoir doublé de volume.",
          timer: { minutes: 60, label: "Pousse de la pâte" },
        },
        {
          title: "Aplatir le beurre",
          text: "Pendant la pousse, posez le beurre froid entre deux feuilles de papier cuisson et tapez-le au rouleau, puis étalez-le en un carré de 15 cm. Gardez-le au réfrigérateur : il doit rester froid mais assez souple pour plier sans casser.",
          tip: "Le beurre et la pâte doivent avoir la même souplesse. Un beurre trop dur se brise en plaques ; trop mou, il sort par les côtés.",
        },
      ],
    },
    {
      title: "Le feuilletage",
      steps: [
        {
          title: "Enfermer le beurre",
          text: "Dégazez la pâte d’une pression de la main et étalez-la en un carré de 25 cm sur le plan fariné. Posez le beurre au centre, en losange, puis rabattez les quatre coins de la pâte par-dessus et pincez les bords pour bien l’enfermer.",
        },
        {
          title: "Premier tour",
          text: "Étalez en un rectangle d’environ 45 × 20 cm, sans appuyer trop fort. Saupoudrez un tiers du sucre sur toute la surface, puis pliez en trois comme une lettre. Filmez et mettez 15 minutes au réfrigérateur.",
          timer: { minutes: 15, label: "Repos après le 1er tour" },
          tip: "Si le beurre perce, bouchez le trou d’une pincée de farine et passez au froid sans attendre.",
        },
        {
          title: "Deuxième tour",
          text: "Pâte posée devant vous, pliure à gauche, étalez de nouveau en rectangle de 45 × 20 cm. Saupoudrez le deuxième tiers du sucre, pliez en trois, filmez et remettez 15 minutes au réfrigérateur.",
          timer: { minutes: 15, label: "Repos après le 2e tour" },
        },
        {
          title: "Troisième tour",
          text: "Recommencez avec le dernier tiers du sucre : étalez, saupoudrez, pliez en trois. Remettez 15 minutes au réfrigérateur. Le sucre commence à fondre et à luire entre les couches, c’est normal : ne tardez plus.",
          timer: { minutes: 15, label: "Repos après le 3e tour" },
          tip: "Le sucre attire l’humidité de la pâte et fond peu à peu. Une pâte sucrée ne s’attarde pas : on enchaîne jusqu’au four.",
        },
      ],
    },
    {
      title: "La cuisson",
      steps: [
        {
          title: "Façonner dans le moule",
          text: "Beurrez généreusement le moule. Étalez la pâte en un carré de 25 cm, rabattez les quatre coins vers le centre, puis posez-la dans le moule, pliures dessous. Appuyez doucement pour qu’elle touche les bords.",
        },
        {
          title: "Laisser lever",
          text: "Laissez lever 30 minutes à température ambiante. La pâte gonfle légèrement. Préchauffez le four à 200 °C pendant ce temps.",
          timer: { minutes: 30, label: "Apprêt dans le moule" },
        },
        {
          title: "Cuire",
          text: "Posez le moule sur une plaque, qui recueillera le beurre qui déborde, et enfournez 35 à 40 minutes à 200 °C. Le kouign-amann est cuit quand il est brun acajou et que le caramel bouillonne sur les bords du moule.",
          timer: { minutes: 40, label: "Cuisson du kouign-amann" },
        },
        {
          title: "Démouler tiède",
          text: "Laissez reposer 10 minutes hors du four, puis démoulez sur une grille avec des gants : le caramel est brûlant. Attendu plus longtemps, il durcit et colle au moule. Servez tiède.",
          timer: { minutes: 10, label: "Avant de démouler" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Le feuilletage gonfle à la vapeur",
      text: "Chaque tour multiplie les couches de pâte et de beurre : trois tours en trois donnent 27 couches de beurre. Au four, l’eau du beurre et de la pâte se change en vapeur et soulève chaque feuillet, pendant que la matière grasse les empêche de se souder.",
    },
    {
      title: "Le froid garde les couches séparées",
      text: "Le beurre commence à fondre vers 30 °C, et la chaleur des mains et du rouleau suffit à l’amollir. Mou, il se mélange à la pâte au lieu de faire une couche. Les quinze minutes au froid le raffermissent avant le tour suivant.",
    },
    {
      title: "Le sucre caramélise au contact du moule",
      text: "Le sucre attire l’eau : entre les couches, il fond lentement en sirop. Au four, ce sirop et le beurre coulent au fond du moule et dépassent 160 °C, la température où le sucre caramélise. C’est cette croûte brune qui fait le kouign-amann.",
    },
  ],
  tips: [
    "Prenez un beurre demi-sel de bonne qualité : il fait la moitié du goût, et le sel tempère le sucre.",
    "Travaillez sur un plan froid, dans une cuisine fraîche. Par temps chaud, allongez les repos à 20 minutes.",
    "Farinez à peine le plan de travail et brossez l’excès de farine avant chaque pliage : elle sécherait les couches.",
    "Choisissez un moule à bord haut et posez-le sur une plaque : le beurre déborde toujours un peu.",
  ],
  mistakes: [
    "Le beurre perce la pâte et s’échappe : il était trop mou, ou la pâte trop chaude. Bouchez avec un peu de farine et passez 15 minutes au froid avant de continuer.",
    "Le gâteau baigne dans le beurre à la sortie du four : le feuilletage s’est mélangé. Laissez-le tiédir, il en réabsorbe une partie, et la prochaine fois respectez les temps de froid.",
    "Un dessus pâle et un intérieur pâteux : pas assez cuit. Le kouign-amann doit être bien brun ; s’il colore trop vite, couvrez-le d’une feuille de papier cuisson et prolongez.",
    "Le caramel colle au moule : démoulé trop tard. Remettez le moule 3 à 4 minutes au four chaud pour ramollir le caramel, puis démoulez aussitôt.",
  ],
  variations: [
    {
      title: "En petits kouign-amann",
      text: "Après le troisième tour, étalez la pâte en carré de 30 cm, coupez 12 carrés, rabattez les coins au centre et posez-les dans un moule à muffins beurré et sucré. Cuisez 20 à 25 minutes à 200 °C.",
    },
    {
      title: "Aux pommes",
      text: "Au façonnage, posez une pomme coupée en fines lamelles au centre de la pâte avant de rabattre les coins. Comptez 5 minutes de cuisson en plus : les pommes rendent de l’eau.",
    },
  ],
  storage:
    "Le kouign-amann se mange le jour même, tiède de préférence. Il se garde 2 jours à température ambiante, sous une cloche, jamais au réfrigérateur qui durcit le caramel. Réchauffez-le 5 minutes au four à 160 °C. Il se congèle 1 mois, emballé, puis se réchauffe 10 minutes à 160 °C sans décongélation.",
  pairing: "Un jus de pomme brut bien frais, dont l’acidité allège le beurre, ou un café noir.",
  faq: [
    {
      q: "Peut-on faire le kouign-amann avec du beurre doux ?",
      a: "Oui. Ajoutez alors 2 g de sel dans la pâte, en plus des 3 g prévus. Le sel est important : sans lui, le gâteau paraît seulement sucré et le goût de caramel ressort moins.",
    },
    {
      q: "Peut-on préparer le kouign-amann la veille ?",
      a: "Non, pas une fois le sucre ajouté : il fondrait en sirop pendant la nuit et le feuilletage se mélangerait. Vous pouvez en revanche faire la pâte la veille et la laisser pousser lentement au réfrigérateur, filmée, puis enchaîner les tours le lendemain.",
    },
    {
      q: "Pourquoi mon kouign-amann baigne-t-il dans le beurre ?",
      a: "Parce que le beurre s’est mélangé à la pâte au lieu de rester en couches, le plus souvent faute de froid entre les tours. Une partie du beurre déborde toujours ; laissez le gâteau tiédir dans le moule, il en réabsorbe une partie.",
    },
    {
      q: "Quel moule utiliser pour un kouign-amann ?",
      a: "Un moule rond de 24 cm à bord haut, en métal plutôt qu’en silicone : le métal transmet mieux la chaleur et le dessous caramélise. Un moule à manqué ou une poêle allant au four conviennent.",
    },
    {
      q: "Comment réchauffer un kouign-amann ?",
      a: "5 minutes au four à 160 °C. Le caramel se ramollit et le dessous redevient croustillant. Évitez le micro-ondes, qui rend la pâte molle et le caramel dur en refroidissant.",
    },
  ],
  nutrition: {
    calories: 386,
    protein: 3.1,
    fat: 20.4,
    saturatedFat: 13.1,
    carbs: 47.5,
    sugar: 25,
    fiber: 0.9,
    sodium: 345,
  },
  annotations: { hero: "brun acajou, pas doré", detail: "les couches se voient à la coupe" },
  images: {
    heroAlt: "Kouign-amann entier, rond et bien caramélisé, posé sur une grille à pâtisserie après la cuisson",
    detailAlt:
      "Part de kouign-amann sur une assiette, les couches feuilletées et le sucre caramélisé visibles sur la tranche",
    credits: {
      hero: {
        photographer: "onlinepastrychef",
        url: "https://www.flickr.com/photos/26446960@N07/11176231914",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
      detail: {
        photographer: "WikiJM",
        url: "https://www.flickr.com/photos/78045362@N03/9936048173",
        source: "Flickr",
        license: "CC BY-SA 2.0",
      },
    },
  },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  hero,
  detail,
  theme: {
    accent: "#C77A2B",
    onAccent: "#1B1712",
    ink: "#7F4A12",
    tint: "#FAF0E3",
    deep: "#170F07",
    focus: "50% 50%",
  },
});
