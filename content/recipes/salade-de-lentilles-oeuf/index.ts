import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "salade-de-lentilles-oeuf",
  title: "Salade de lentilles et œuf poché",
  seoTitle: "Salade de lentilles tiède, œuf poché et lardons",
  tagline: "Le jaune finit la vinaigrette.",
  description:
    "Salade de lentilles tiède pour 4 : 250 g de lentilles vertes, lardons, croûtons et un œuf poché par personne. Un plat complet, prêt en 35 minutes.",
  summary:
    "Pour 4 personnes, cuisez 250 g de lentilles vertes 25 minutes à petits frémissements, assaisonnez-les encore chaudes d’une vinaigrette à la moutarde, puis ajoutez 150 g de lardons dorés, de l’oignon rouge et des croûtons. Posez un œuf poché 3 minutes sur chaque assiette. Le jaune coule et lie le tout. Comptez 35 minutes.",
  intro: [
    "Les lentilles vertes n’ont pas besoin de tremper : elles sont prêtes en 25 minutes, pendant lesquelles tout le reste se fait. C’est une salade tiède qui tient lieu de dîner complet.",
    "La vinaigrette se verse sur les lentilles chaudes, qui la boivent. Froides, elles la laissent glisser. L’œuf arrive à la fin et son jaune s’ajoute à la sauce.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "salade de lentilles",
    "salade de lentilles œuf poché",
    "salade de lentilles tiède",
    "lentilles vertes lardons",
    "salade de lentilles vertes",
    "lentilles œuf mollet",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 25 },
  difficulty: "Facile",
  cost: "€",
  season: ["Automne", "Hiver"],
  tags: ["hiver"],
  equipment: ["casserole de 2 l", "casserole large pour pocher", "poêle de 26 cm", "écumoire", "4 tasses"],
  ingredients: [
    {
      title: "La salade",
      items: [
        { qty: 250, unit: "g", name: "lentilles vertes", step: 25 },
        { qty: 1, name: "feuille de laurier", plural: "feuilles de laurier", step: 1 },
        { qty: 150, unit: "g", name: "lardons fumés", step: 25 },
        { qty: 100, unit: "g", name: "pain de campagne", step: 10 },
        { qty: 1, name: "oignon rouge", plural: "oignons rouges", note: "petit", step: 1 },
        { qty: 4, name: "œuf", plural: "œufs", note: "extra-frais", step: 1 },
        { qty: 1, unit: "cas", name: "vinaigre blanc", note: "pour pocher", step: 1, fixed: true },
        { qty: 10, unit: "brin", name: "ciboulette", step: 1 },
      ],
    },
    {
      title: "La vinaigrette",
      items: [
        { qty: 1, unit: "cas", name: "moutarde de Dijon", step: 1 },
        { qty: 2, unit: "cas", name: "vinaigre de vin rouge", step: 1 },
        { qty: 4, unit: "cas", name: "huile de colza", note: "ou de noix", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Les lentilles",
      steps: [
        {
          title: "Cuire les lentilles",
          text: "Rincez les lentilles, mettez-les dans la casserole avec {1 l} d’eau froide et le laurier. Portez à frémissement et laissez cuire 25 minutes sans couvrir. Elles sont tendres et gardent leur forme. Salez dans les 5 dernières minutes.",
          timer: { minutes: 25, label: "Cuisson des lentilles" },
          tip: "À gros bouillons, les peaux éclatent et la salade tourne à la purée.",
        },
        {
          title: "Dorer les lardons",
          text: "Pendant ce temps, coupez le pain en cubes de 1,5 cm. Mettez les lardons dans la poêle froide et faites-les dorer 6 minutes à feu moyen. Sortez-les en laissant leur gras.",
          timer: { minutes: 6, label: "Lardons dorés" },
        },
        {
          title: "Griller les croûtons",
          text: "Mettez le pain dans le gras des lardons et remuez 4 minutes, jusqu’à ce qu’il soit doré. Hachez finement l’oignon rouge et ciselez la ciboulette.",
          timer: { minutes: 4, label: "Croûtons à la poêle" },
        },
      ],
    },
    {
      title: "Les œufs et le dressage",
      steps: [
        {
          title: "Assaisonner à chaud",
          text: "Fouettez la moutarde, le vinaigre de vin, le sel et le poivre, puis l’huile. Égouttez les lentilles, retirez le laurier et versez la vinaigrette sur les lentilles chaudes. Ajoutez l’oignon et les lardons.",
        },
        {
          title: "Pocher les œufs",
          text: "Portez {=1,5 l} d’eau à frémissement avec le vinaigre blanc. Cassez chaque œuf dans une tasse. Faites-les glisser un par un au ras de l’eau et comptez 3 minutes. Le blanc est pris, le jaune souple.",
          timer: { minutes: 3, label: "Œufs pochés" },
          tip: "Des œufs très frais ont un blanc qui se tient. Les plus vieux font des filaments.",
        },
        {
          title: "Dresser",
          text: "Sortez les œufs à l’écumoire et posez-les sur du papier absorbant. Répartissez les lentilles et les croûtons, posez un œuf par assiette et parsemez de ciboulette. Servez tiède.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi assaisonner à chaud",
      text: "L’amidon des lentilles chaudes est encore gonflé et souple. En refroidissant, elles se resserrent et absorbent le liquide qui les entoure. Autant que ce soit de la vinaigrette.",
    },
    {
      title: "Le vinaigre et l’œuf poché",
      text: "L’acide aide les protéines du blanc à coaguler plus vite. Elles prennent avant de se disperser dans l’eau. Une cuillerée suffit, au-delà on la sent dans l’œuf.",
    },
  ],
  tips: [
    "Goûtez les lentilles dès 20 minutes : leur temps de cuisson dépend de leur âge.",
    "Gardez une louche d’eau de cuisson pour assouplir la salade si elle sèche.",
    "Pochez deux œufs à la fois si votre casserole est étroite.",
    "Une huile de noix donne un goût d’automne. Attention, c’est un allergène.",
  ],
  mistakes: [
    "Faire bouillir fort : les lentilles éclatent. Restez à petits frémissements.",
    "Assaisonner les lentilles froides : la vinaigrette reste au fond du saladier.",
    "Casser l’œuf directement dans l’eau, de haut : le blanc se disperse. Passez par une tasse.",
    "Mettre les croûtons trop tôt : ils ramollissent dans la vinaigrette.",
  ],
  variations: [
    {
      title: "Avec des lentilles en conserve",
      text: "Rincez et réchauffez 600 g de lentilles cuites égouttées dans un peu d’eau. Le dîner est prêt en 15 minutes.",
    },
    {
      title: "Végétarienne",
      text: "Remplacez les lardons par 250 g de champignons sautés 6 minutes, et faites dorer le pain dans une cuillerée à soupe d’huile.",
    },
    {
      title: "Avec un œuf mollet",
      text: "Plus simple pour une grande table : 6 minutes dans l’eau bouillante, puis dans l’eau froide et écalé.",
    },
  ],
  storage:
    "Les lentilles assaisonnées se gardent 3 jours au réfrigérateur, sans œuf ni croûtons. Sortez-les un quart d’heure avant de servir ou tiédissez-les à la poêle. L’œuf poché se fait au dernier moment.",
  pairing:
    "Un saint-pourçain rouge, aux notes de cerise et de poivre, servi à 14 °C ; ou un jus de pomme fermier. Une salade frisée ou de la mâche apporte de la fraîcheur.",
  faq: [
    {
      q: "Faut-il faire tremper les lentilles vertes ?",
      a: "Non. Elles sont petites, leur peau est fine et elles cuisent en 20 à 25 minutes. Rincez-les simplement et vérifiez qu’il n’y a pas de petit caillou.",
    },
    {
      q: "Quand saler les lentilles ?",
      a: "Dans les 5 dernières minutes. Salées tôt, elles peuvent mettre un peu plus longtemps à s’attendrir, surtout dans une eau calcaire. La vinaigrette fait le reste.",
    },
    {
      q: "L’œuf poché convient-il à tout le monde ?",
      a: "Son jaune coulant n’est pas assez cuit pour les femmes enceintes, les jeunes enfants, les personnes âgées ou immunodéprimées. Servez-leur un œuf dur, cuit 9 à 10 minutes dans l’eau bouillante.",
    },
    {
      q: "Comment réussir un œuf poché ?",
      a: "Prenez un œuf extra-frais, cassez-le dans une tasse, faites-le glisser dans une eau vinaigrée frémissante, sans bulles fortes, et laissez-le 3 minutes. Égouttez-le sur du papier absorbant.",
    },
    {
      q: "Quelles lentilles choisir pour une salade ?",
      a: "Des lentilles vertes, comme celles du Puy ou du Berry : elles gardent leur forme. Les lentilles corail se défont et vont mieux dans une soupe ou un dal.",
    },
  ],
  nutrition: { calories: 540, protein: 31, fat: 24, saturatedFat: 5, carbs: 45, sugar: 3, fiber: 12, sodium: 1010 },
  annotations: { hero: "le jaune coule dans les lentilles", detail: "pas de trempage, juste un rinçage" },
  images: {
    heroAlt:
      "Salade de lentilles vertes avec lardons, croûtons et oignon rouge, surmontée d’un œuf poché à la ciboulette",
    detailAlt: "Lentilles vertes sèches vues de très près",
    credits: {
      hero: {
        photographer: "WordRidden",
        url: "https://www.flickr.com/photos/97844767@N00/4817462487",
        source: "Flickr",
        license: "CC BY 2.0",
      },
      detail: {
        photographer: "M. Saimakin",
        url: "https://www.pexels.com/photo/close-up-of-green-lentils-texture-background-36021103/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#8F9A4B", onAccent: "#1B1712", ink: "#616933", tint: "#F2F3E9", deep: "#0E0F07", focus: "50% 50%" },
});
