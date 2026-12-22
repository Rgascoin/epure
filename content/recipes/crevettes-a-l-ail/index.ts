import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t crevettes-a-l-ail
 */
export default defineRecipe({
  slug: "crevettes-a-l-ail",
  title: "Crevettes à l’ail et au persil",
  seoTitle: "Crevettes à l’ail et au persil, saisies en 4 minutes",
  tagline: "Quatre minutes, pas une de plus.",
  description:
    "Crevettes à l’ail et au persil pour 4 : 500 g de crevettes crues décortiquées, saisies 1 à 2 minutes par face. L’ail s’ajoute à la fin. En 20 minutes.",
  summary:
    "Pour 4 personnes en entrée, séchez 500 g de crevettes crues décortiquées, saisissez-les à feu vif dans 3 cuillères à soupe d’huile d’olive, 1 à 2 minutes par face, puis baissez le feu et ajoutez 4 gousses d’ail hachées, 20 g de beurre et le persil pendant 1 minute. Un filet de citron, et on sert avec du pain. Comptez 20 minutes, dont 5 de cuisson.",
  intro: [
    "Des crevettes, de l’ail, du persil et une poêle bien chaude : le plat se fait en moins de temps qu’il n’en faut pour mettre la table. On le sert en entrée, ou au milieu de la table à l’apéritif, avec du pain pour le jus.",
    "Il rate de deux façons. Trop cuites, les crevettes deviennent caoutchouteuses. Et l’ail jeté dès le départ dans l’huile brûlante noircit avant qu’elles soient prêtes, puis rend tout le plat amer.",
    "On fait donc les choses dans l’ordre : les crevettes d’abord, à feu vif, l’ail ensuite, à feu doux. Et on achète des crevettes crues, grises. Les roses sont déjà cuites, et une seconde cuisson les durcit.",
  ],
  category: "Entrée",
  cuisine: "Méditerranéenne",
  keywords: [
    "crevettes à l’ail",
    "crevettes à l’ail et au persil",
    "crevettes persillade",
    "recette crevettes à la poêle",
    "temps de cuisson crevettes crues",
    "gambas à l’ail",
    "crevettes à l’ail apéro",
    "crevettes surgelées à la poêle",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 5 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: ["ete", "apero"],
  equipment: ["grande poêle de 28 cm", "papier absorbant", "pince de cuisine", "petit couteau pointu"],
  ingredients: [
    {
      items: [
        {
          qty: 500,
          unit: "g",
          name: "crevettes crues décortiquées",
          note: "soit environ {900 g} de crevettes entières",
          step: 50,
        },
        { qty: 4, unit: "gousse", name: "ail", step: 1 },
        { qty: 0.5, unit: "botte", name: "persil plat", step: 0.5 },
        { qty: 3, unit: "cas", name: "huile d’olive", step: 0.5 },
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
        { qty: 20, unit: "g", name: "beurre doux", step: 5 },
        { qty: 2, unit: "pincee", name: "piment d’Espelette", step: 1 },
        { qty: 0.5, name: "citron", plural: "citrons", step: 0.5 },
        { name: "pain de campagne", note: "pour le jus, sans gluten au besoin", optional: true },
      ],
    },
  ],
  method: [
    {
      title: "La préparation",
      steps: [
        {
          title: "Nettoyer les crevettes",
          text: "Si elles sont entières, retirez la tête et la carapace. Incisez le dos sur 2 mm avec la pointe du couteau et tirez le filament noir, l’intestin : il est sans danger mais peut croquer sous la dent. Rincez-les rapidement si besoin.",
          tip: "Lavez planche, couteau et mains après avoir manipulé les crevettes crues, avant de passer au persil.",
        },
        {
          title: "Bien les sécher",
          text: "Étalez les crevettes sur du papier absorbant, couvrez d’une autre feuille et pressez doucement. Elles doivent être sèches au toucher. Gardez-les au réfrigérateur pendant que vous hachez l’ail et le persil, séparément.",
        },
      ],
    },
    {
      title: "La cuisson",
      steps: [
        {
          title: "Saisir la première face",
          text: "Chauffez l’huile dans la poêle à feu vif, jusqu’à ce qu’elle ondule. Salez les crevettes et posez-les à plat, sans qu’elles se chevauchent. Laissez-les 1 à 2 minutes sans les toucher : le dessous devient rose et doré, le bord s’opacifie.",
          timer: { minutes: 2, label: "Première face" },
          tip: "Elles ne tiennent pas toutes à plat ? Faites deux fournées. Entassées, elles rendent leur eau et bouillent.",
        },
        {
          title: "Retourner",
          text: "Retournez-les à la pince et laissez-les encore 1 minute, 2 si elles sont grosses. Elles sont presque cuites quand elles forment un C et qu’il ne reste qu’un trait gris au plus épais.",
          timer: { minutes: 1, label: "Seconde face" },
        },
        {
          title: "Ajouter l’ail",
          text: "Baissez à feu doux. Ajoutez l’ail, le beurre et le piment, et remuez 1 minute, le temps que le beurre fonde et que l’ail embaume sans brunir. Les crevettes doivent être roses et opaques jusqu’au cœur.",
          timer: { minutes: 1, label: "Ail et beurre" },
          tip: "Poêle trop chaude ? Sortez-la du feu quelques secondes avant de mettre l’ail. Blond, il est doux ; brun, il devient amer.",
        },
        {
          title: "Finir et servir",
          text: "Hors du feu, ajoutez le persil et le jus du demi-citron, mélangez et goûtez pour le sel. Servez tout de suite dans un plat chaud, avec le jus de la poêle et du pain pour saucer.",
        },
      ],
    },
  ],
  science: [
    {
      title: "La crevette cuit en un instant",
      text: "Sa chair est fine et maigre. Ses protéines se resserrent dès 50 à 60 °C et chassent leur eau : elle passe de gris translucide à blanc opaque en deux ou trois minutes. Au-delà, elle continue de se contracter, s’enroule en O et devient ferme comme de la gomme.",
    },
    {
      title: "D’où vient la couleur rose",
      text: "La carapace et la chair contiennent un pigment orangé, l’astaxanthine, masqué dans l’animal vivant par une protéine qui le fait paraître gris bleuté. La chaleur déforme cette protéine, le pigment se libère et la crevette rosit.",
    },
    {
      title: "Pourquoi l’ail brûle si vite",
      text: "Haché, l’ail est fait de très petits morceaux, riches en sucres. Dans une huile vive, ils perdent leur eau et noircissent en quelques secondes, en donnant des composés amers. À feu doux, dans le beurre, ses arômes passent dans la matière grasse sans brûler.",
    },
  ],
  tips: [
    "Surgelées et crues, elles conviennent très bien. Décongelez-les une nuit au réfrigérateur dans une passoire posée sur un bol, puis séchez-les longuement.",
    "Hachez l’ail au couteau plutôt qu’au presse-ail : la purée du presse-ail brûle encore plus vite.",
    "Gardez les têtes et les carapaces au congélateur : elles font un bon bouillon pour un risotto ou une soupe.",
    "Pour l’apéritif, laissez la queue sur les crevettes, on les prend plus facilement avec les doigts.",
  ],
  mistakes: [
    "Acheter des crevettes roses, déjà cuites : la poêle les durcit. Si vous n’avez que celles-là, réchauffez-les à peine, une trentaine de secondes, dans le beurre à l’ail.",
    "Mettre l’ail au début : il est noir avant la fin. Si c’est arrivé, essuyez la poêle et repartez avec de l’ail frais, l’amertume ne se rattrape pas.",
    "Les cuire humides : l’eau refroidit la poêle et elles bouillent sans dorer. Séchez-les juste avant de les poser.",
    "Les laisser dans la poêle chaude en attendant les invités : elles continuent de cuire. Versez-les dans un plat dès qu’elles sont opaques.",
  ],
  variations: [
    {
      title: "Aux gambas entières",
      text: "Prenez 12 grosses gambas crues avec leur carapace. Comptez 3 minutes par face à feu moyen-vif, puis l’ail et le beurre. La carapace protège la chair, et le jus est plus corsé.",
    },
    {
      title: "Au vin blanc",
      text: "Avant d’ajouter le beurre, versez 5 cl de vin blanc sec et laissez-le réduire à feu vif. Sortez les crevettes pendant ce temps pour qu’elles ne durcissent pas.",
    },
    {
      title: "En plat, avec des pâtes",
      text: "Cuisez 320 g de linguine, gardez une petite louche d’eau de cuisson et mélangez le tout dans la poêle, hors du feu, avec les crevettes et leur jus.",
    },
  ],
  storage:
    "Mangez-les dès la sortie de la poêle. Les restes se gardent 24 heures au réfrigérateur, en boîte fermée, et se mangent froids en salade : réchauffées, les crevettes durcissent. Des crevettes décongelées ne se recongèlent pas crues.",
  pairing: "Un blanc sec et vif : picpoul de Pinet, muscadet ou albariño.",
  faq: [
    {
      q: "Combien de temps cuire des crevettes crues à la poêle ?",
      a: "3 à 4 minutes en tout, à feu vif : 1 à 2 minutes par face selon leur taille. Elles sont cuites quand la chair est rose dehors, blanche et opaque jusqu’au centre, et qu’elles forment un C.",
    },
    {
      q: "Peut-on faire cette recette avec des crevettes surgelées ?",
      a: "Oui, si elles sont crues. Décongelez-les une nuit au réfrigérateur, ou une vingtaine de minutes dans un bol d’eau froide, en sachet étanche. Séchez-les bien ensuite, c’est ce qui leur permet de dorer.",
    },
    {
      q: "Faut-il retirer le boyau noir des crevettes ?",
      a: "Non, ce n’est pas obligatoire : il est cuit avec le reste et sans danger. Mais sur les grosses crevettes, il peut contenir du sable et croquer. Une petite incision dans le dos suffit pour le tirer.",
    },
    {
      q: "Les femmes enceintes peuvent-elles manger des crevettes à l’ail ?",
      a: "Oui, si elles sont cuites à cœur, bien opaques, et mangées aussitôt. Évitez en revanche les crevettes crues ou restées translucides. Les crustacés font aussi partie des allergènes majeurs : prévenez vos invités.",
    },
    {
      q: "Quelle sauce servir avec des crevettes à l’ail ?",
      a: "Aucune n’est nécessaire, le jus de la poêle en fait office. À l’apéritif, un aïoli ou une mayonnaise citronnée à côté permettent de les tremper.",
    },
  ],
  nutrition: {
    calories: 240,
    protein: 25.5,
    fat: 14.8,
    saturatedFat: 4.2,
    carbs: 1.6,
    sugar: 0.4,
    fiber: 0.4,
    sodium: 420,
  },
  annotations: { hero: "du pain pour le jus", detail: "l’ail blond, jamais brun" },
  images: {
    heroAlt:
      "Crevettes à l’ail et au persil, dorées et décortiquées, dans un plat en terre avec du citron et du basilic",
    detailAlt: "Crevettes roses dans leur jus à l’ail, parsemées de persil haché, dans une assiette creuse blanche",
    credits: {
      hero: {
        photographer: "Farhad Ibrahimzade",
        url: "https://www.pexels.com/photo/cooked-food-on-black-ceramic-bowl-8697539/",
      },
      detail: {
        photographer: "PIXAMD AMX",
        url: "https://www.pexels.com/photo/fried-shrimps-in-garlic-sauce-sprinkled-with-parsley-19393934/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#E58A5B",
    onAccent: "#1B1712",
    ink: "#98401A",
    tint: "#FDF0E9",
    deep: "#1A0F0A",
    focus: "52% 50%",
  },
});
