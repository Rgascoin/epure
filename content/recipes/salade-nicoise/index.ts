import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "salade-nicoise",
  title: "Salade niçoise",
  seoTitle: "Salade niçoise : la recette sans légumes cuits",
  tagline: "Des légumes crus, un œuf dur.",
  description:
    "Salade niçoise pour 4 : tomates, œufs durs, thon, anchois, olives de Nice et légumes crus. Ni riz ni pommes de terre. Une assiette complète en 25 minutes.",
  summary:
    "Pour 4 personnes, réunissez 600 g de tomates, 4 œufs durs, 200 g de thon à l’huile, 8 filets d’anchois, un poivron vert, du concombre, des radis, des cébettes et 60 g d’olives noires de Nice. Assaisonnez d’huile d’olive et de basilic, sans vinaigre. Seuls les œufs passent au feu, 9 minutes. Comptez 25 minutes.",
  intro: [
    "À Nice, la salade niçoise se fait avec des légumes crus. Seul l’œuf passe à la casserole. Les pommes de terre et les haricots verts sont venus d’ailleurs, et les Niçois le rappellent volontiers.",
    "Elle repose sur des tomates mûres, salées un peu avant les autres. Leur jus se mêle à l’huile d’olive et fait l’assaisonnement, sans une goutte de vinaigre.",
  ],
  category: "Plat",
  cuisine: "Niçoise",
  keywords: [
    "salade niçoise",
    "vraie salade niçoise",
    "recette salade niçoise",
    "salade niçoise thon",
    "salade niçoise traditionnelle",
    "salade composée été",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 10 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Été"],
  tags: ["ete", "pique-nique"],
  equipment: ["petite casserole", "passoire", "grand plat creux", "couteau d’office"],
  ingredients: [
    {
      items: [
        { qty: 600, unit: "g", name: "tomates mûres", step: 50 },
        { qty: 4, name: "œuf", plural: "œufs", step: 1 },
        { qty: 200, unit: "g", name: "thon à l’huile d’olive", note: "poids égoutté", step: 10 },
        { qty: 8, name: "filet d’anchois à l’huile", plural: "filets d’anchois à l’huile", step: 1 },
        { qty: 1, name: "poivron vert", plural: "poivrons verts", note: "petit et fin", step: 1 },
        { qty: 0.5, name: "concombre", plural: "concombres", step: 0.5 },
        { qty: 8, name: "radis", plural: "radis", step: 1 },
        { qty: 4, name: "cébette", plural: "cébettes", note: "ou oignons nouveaux", step: 1 },
        { qty: 60, unit: "g", name: "olives noires de Nice", step: 10 },
        { qty: 80, unit: "g", name: "mesclun", note: "ou quelques feuilles de laitue", step: 10 },
        { qty: 1, unit: "gousse", name: "ail", step: 1 },
        { qty: 10, unit: "feuille", name: "basilic", step: 1 },
        { qty: 4, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Les œufs et les légumes",
      steps: [
        {
          title: "Saler les tomates",
          text: "Coupez les tomates en quartiers et étalez-les dans une passoire posée sur un bol. Salez-les et laissez-les pendant la suite de la recette. Gardez le jus qui s’écoule.",
        },
        {
          title: "Cuire les œufs",
          text: "Plongez les œufs dans l’eau bouillante avec une cuillère et comptez 9 minutes à petits bouillons. Le blanc est ferme et le jaune pris, encore un peu tendre.",
          timer: { minutes: 9, label: "Œufs durs" },
        },
        {
          title: "Refroidir les œufs",
          text: "Passez-les tout de suite dans un grand bol d’eau très froide, 5 minutes. Écalez-les sous un filet d’eau, puis coupez-les en quartiers.",
          timer: { minutes: 5, label: "Œufs dans l’eau froide" },
          tip: "Des œufs de plus d’une semaine s’écalent mieux que des œufs du jour.",
        },
        {
          title: "Couper les crudités",
          text: "Pendant ce temps, taillez le poivron en fins anneaux, le concombre et les radis en rondelles minces, les cébettes en petits tronçons. Égouttez le thon et défaites-le en gros morceaux.",
        },
      ],
    },
    {
      title: "Le dressage",
      steps: [
        {
          title: "Préparer l’assaisonnement",
          text: "Frottez le plat avec la gousse d’ail coupée en deux. Mélangez l’huile d’olive avec {2 cuillerées à soupe} du jus des tomates, le poivre et le basilic déchiré.",
        },
        {
          title: "Monter la salade",
          text: "Étalez le mesclun, puis les tomates et les autres légumes. Répartissez le thon, les œufs, les anchois et les olives. Arrosez de l’assaisonnement et mélangez à table, au dernier moment.",
          tip: "Les olives de Nice ont un noyau : prévenez les convives, surtout les enfants.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Ce que fait le sel sur les tomates",
      text: "Il attire l’eau des cellules vers l’extérieur. La chair se raffermit, son goût se concentre et le jus recueilli, acide et salé, remplace le vinaigre.",
    },
    {
      title: "Le cercle vert autour du jaune",
      text: "Trop cuit, l’œuf voit le fer du jaune réagir avec le soufre du blanc. Il se forme un liseré gris-vert, sans danger mais peu engageant. Neuf minutes, puis l’eau froide, et il n’apparaît pas.",
    },
  ],
  tips: [
    "Ne mettez jamais les tomates au réfrigérateur avant : elles y perdent leur parfum.",
    "Choisissez de petites olives de Nice, un peu amères, plutôt que des olives noires dénoyautées en boîte.",
    "Au printemps, ajoutez des petits artichauts violets crus ou des févettes : les deux font partie de la tradition.",
    "Goûtez avant de resaler, anchois et olives sont déjà salés.",
  ],
  mistakes: [
    "Tout mélanger une heure avant : les légumes rendent leur eau et la salade ramollit. Assaisonnez à table.",
    "Utiliser des tomates pâles et dures : elles n’ont ni jus ni goût. Hors saison, prenez des tomates cerises.",
    "Remplacer l’huile d’olive par une vinaigrette moutardée : elle couvre les légumes.",
  ],
  variations: [
    {
      title: "La version des brasseries",
      text: "Ajoutez 300 g de pommes de terre vapeur et 200 g de haricots verts cuits. C’est bon et plus nourrissant ; à Nice, on ne l’appellera pas niçoise.",
    },
    {
      title: "En pan-bagnat",
      text: "Garnissez-en quatre petits pains ronds frottés d’ail et arrosés d’huile d’olive. Pressez-les une heure au frais avant de les manger.",
    },
    {
      title: "Sans poisson",
      text: "Retirez thon et anchois, doublez les œufs et ajoutez 150 g de fèves pelées. Ce n’est plus une niçoise, mais une bonne salade d’été.",
    },
  ],
  storage:
    "La salade montée se mange aussitôt. Les œufs durs non écalés se gardent 3 jours au réfrigérateur, les légumes coupés un jour, sans assaisonnement. Pour un pique-nique, transportez le tout au froid dans une glacière.",
  pairing:
    "Un bellet ou un côtes-de-provence rosé, sec, aux notes d’agrumes, servi à 10 °C ; ou une eau fraîche au basilic et au citron. Du pain de campagne pour le jus.",
  faq: [
    {
      q: "Quels sont les ingrédients de la vraie salade niçoise ?",
      a: "Des tomates, des œufs durs, des anchois ou du thon, du poivron vert, des cébettes, des radis, des olives de Nice, du basilic et de l’huile d’olive. Selon la saison, des fèves ou de petits artichauts crus.",
    },
    {
      q: "Pourquoi n’y a-t-il pas de pommes de terre ?",
      a: "Parce que la tradition niçoise n’utilise que des légumes crus. Les pommes de terre et les haricots verts viennent des versions servies ailleurs. Rien n’interdit d’en mettre, la salade change simplement de nature.",
    },
    {
      q: "Thon ou anchois ?",
      a: "Les anchois étaient le choix courant, le thon étant longtemps resté plus cher. Beaucoup de recettes actuelles mettent les deux, comme ici. Si vous n’en gardez qu’un, augmentez un peu sa quantité.",
    },
    {
      q: "Faut-il du vinaigre ?",
      a: "Non. L’acidité vient du jus des tomates. Si elles en manquent, quelques gouttes de vinaigre de vin rouge ne feront pas de mal.",
    },
    {
      q: "Combien de temps cuire les œufs ?",
      a: "9 minutes dans l’eau bouillante pour un œuf moyen sorti du réfrigérateur. Comptez 10 minutes pour un gros œuf, puis plongez-le dans l’eau froide.",
    },
  ],
  nutrition: { calories: 350, protein: 25, fat: 23, saturatedFat: 4, carbs: 8, sugar: 7, fiber: 4, sodium: 1130 },
  annotations: { hero: "rien de cuit, sauf les œufs", detail: "du thon en gros morceaux" },
  images: {
    heroAlt:
      "Salade niçoise dans un plat bleu, avec quartiers d’œuf dur, thon, tomates, olives noires et feuilles de salade",
    detailAlt: "Quartiers d’œuf dur, thon, olives noires et tomates sur des feuilles de salade, vus de près",
    credits: {
      hero: {
        photographer: "Katrin Gilger",
        url: "https://www.flickr.com/photos/26242865@N04/4520629066",
        source: "Flickr",
        license: "CC BY-SA 2.0",
      },
      detail: {
        photographer: "Katrin Gilger",
        url: "https://www.flickr.com/photos/26242865@N04/4520629896",
        source: "Flickr",
        license: "CC BY-SA 2.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#DA5743", onAccent: "#1B1712", ink: "#AA4434", tint: "#FBEBE8", deep: "#160907", focus: "50% 50%" },
});
