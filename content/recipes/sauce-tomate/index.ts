import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-tomate
 */
export default defineRecipe({
  slug: "sauce-tomate",
  title: "Sauce tomate maison",
  seoTitle: "Sauce tomate maison mijotée, à faire d’avance",
  tagline: "Quarante minutes de patience, presque sans travail.",
  description:
    "Sauce tomate maison pour 6 : 800 g de tomates pelées, un oignon, de l’ail et du basilic, mijotés 35 minutes. Elle se congèle et sert toute l’année.",
  summary:
    "Pour 6 personnes, soit environ 60 cl, faites fondre 1 oignon 10 minutes dans 3 cuillères à soupe d’huile d’olive, ajoutez 2 gousses d’ail, 1 cuillère à soupe de concentré et 800 g de tomates pelées en conserve. Laissez mijoter 35 minutes à découvert, puis ajoutez le basilic hors du feu. Comptez 1 heure, dont 10 minutes de travail. Elle se garde 3 jours au réfrigérateur et 3 mois au congélateur.",
  intro: [
    "Voici la sauce tomate de fond de placard : celle qu’on prépare le dimanche, qu’on congèle en portions, et qui sauve un soir de semaine. Elle va sur des pâtes, des gnocchis, une escalope ou du riz.",
    "Elle est décevante quand on la presse. Un oignon encore croquant et une cuisson trop courte donnent une sauce aqueuse et acide. Il faut du temps, pas du travail.",
    "Prenez des tomates pelées entières en conserve. Elles sont cueillies mûres, et meilleures que les tomates fraîches pendant neuf mois de l’année. En plein été, la version aux tomates fraîches est dans les variantes.",
  ],
  category: "Sauce",
  cuisine: "Italienne",
  keywords: [
    "sauce tomate maison",
    "recette sauce tomate",
    "sauce tomate pour pâtes",
    "sauce tomate mijotée",
    "sauce tomate tomates pelées",
    "sauce tomate basilic",
    "enlever l’acidité de la sauce tomate",
    "congeler sauce tomate",
    "sauce tomate fraîche",
  ],
  diet: ["vegetarian", "vegan", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 50 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["ete"],
  equipment: [
    "sauteuse ou casserole large de 24 cm",
    "cuillère en bois",
    "mixeur plongeant (facultatif)",
    "bocaux ou boîtes à congélation",
  ],
  ingredients: [
    {
      items: [
        { qty: 3, unit: "cas", name: "huile d’olive", step: 0.5 },
        { qty: 1, name: "oignon jaune", plural: "oignons jaunes", note: "environ {120 g}", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 1, unit: "cas", name: "concentré de tomate", step: 0.5 },
        { qty: 800, unit: "g", name: "tomates pelées en conserve", note: "entières, avec leur jus", step: 50 },
        { qty: 4, unit: "brin", name: "basilic", note: "tiges et feuilles séparées", step: 1 },
        { qty: 0.5, unit: "cac", name: "sucre", note: "seulement si la sauce est acide", step: 0.5, optional: true },
        { qty: 4, unit: "tour", name: "poivre", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Faire fondre l’oignon",
          text: "Épluchez l’oignon et hachez-le finement. Chauffez l’huile à feu doux, ajoutez l’oignon et le sel, et laissez fondre 10 minutes en remuant souvent. Il doit être mou et translucide, à peine blond, sans brunir.",
          timer: { minutes: 10, label: "Oignon à feu doux" },
          tip: "S’il commence à accrocher, une cuillère à soupe d’eau suffit. Un oignon brun donnerait une sauce plus foncée et un peu amère.",
        },
        {
          title: "Réveiller le concentré",
          text: "Ajoutez l’ail haché et le concentré de tomate. Remuez 1 à 2 minutes à feu moyen, jusqu’à ce que le concentré fonce légèrement et que l’ail sente bon.",
          timer: { minutes: 2, label: "Ail et concentré" },
        },
        {
          title: "Écraser les tomates",
          text: "Versez les tomates et leur jus, puis écrasez-les à la cuillère contre le bord. Rincez la boîte avec un fond d’eau et ajoutez-le. Glissez les tiges de basilic dans la sauce et portez à petite ébullition.",
          tip: "Une casserole large vaut mieux qu’une haute : l’eau s’évapore plus vite et la sauce garde un goût plus frais.",
        },
        {
          title: "Laisser mijoter",
          text: "Baissez à feu doux et laissez mijoter 35 minutes à découvert, en remuant de temps en temps. De petites bulles crèvent la surface. La sauce est prête quand la cuillère trace un sillon qui se referme lentement et que l’huile perle sur les bords.",
          timer: { minutes: 35, label: "Mijotage de la sauce" },
        },
        {
          title: "Finir au basilic",
          text: "Retirez les tiges. Mixez si vous aimez la sauce lisse, ou laissez-la telle quelle. Hors du feu, ajoutez les feuilles de basilic déchirées et le poivre. Goûtez : si elle pique encore, ajoutez le sucre et remuez.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi laisser à découvert",
      text: "La tomate est faite d’eau à plus de 90 %. En mijotant sans couvercle, la sauce en perd une partie : les sucres, les acides et le glutamate se concentrent, et la texture épaissit grâce à la pectine et aux fibres.",
    },
    {
      title: "Le concentré gagne à frire",
      text: "Passé une minute dans l’huile chaude, le concentré perd son goût de conserve. Ses sucres et ses acides aminés brunissent un peu et donnent des arômes plus ronds. L’huile dissout aussi le lycopène, le pigment rouge, d’où sa couleur orangée.",
    },
    {
      title: "Ce que fait vraiment le sucre",
      text: "Une pincée de sucre n’enlève pas l’acidité, elle la masque : le goût sucré et le goût acide s’équilibrent en bouche. L’oignon fondu, naturellement sucré, joue déjà ce rôle, et il suffit souvent.",
    },
  ],
  tips: [
    "Doublez la recette. Le temps de travail ne change presque pas, comptez seulement 10 à 15 minutes de mijotage en plus.",
    "Congelez-la à plat, en sachets de 20 cl : elle décongèle vite et se range bien.",
    "Salez au début, puis goûtez à la fin : en réduisant, la sauce se sale toute seule.",
    "Une croûte de parmesan ajoutée pendant le mijotage donne du fond. La sauce n’est alors plus végétalienne.",
  ],
  mistakes: [
    "Monter le feu pour aller plus vite : la sauce éclabousse, accroche au fond et prend un goût de brûlé. Si cela arrive, transvasez sans gratter.",
    "Couvrir la casserole : l’eau retombe dans la sauce, qui reste liquide. Découvrez et prolongez la cuisson.",
    "Prendre des tomates concassées premier prix : elles sont souvent plus acides et tiennent mal. Les tomates entières s’écrasent en un instant.",
    "Mettre les feuilles de basilic dès le début : leur parfum s’évapore. Les tiges au départ, les feuilles à la fin.",
  ],
  variations: [
    {
      title: "Aux tomates fraîches",
      text: "En été, prenez 1,5 kg de tomates bien mûres. Plongez-les quelques secondes dans l’eau bouillante, pelez-les, coupez-les, puis laissez mijoter une petite heure : elles contiennent plus d’eau.",
    },
    {
      title: "Sans oignon",
      text: "Supprimez l’oignon et mettez 4 gousses d’ail en lamelles, dorées très doucement dans l’huile. La sauce est plus vive et cuit en 25 minutes.",
    },
    {
      title: "Au labo des sauces",
      text: "Fluide ou épaisse, pimentée, aux olives et aux câpres, à la crème : le labo des sauces du site donne chaque version avec ses quantités, puttanesca comprise.",
    },
  ],
  storage:
    "3 jours au réfrigérateur, dans un bocal fermé, une fois refroidie et rangée dans les deux heures. 3 mois au congélateur. Réchauffez-la jusqu’à frémissement. Ne la gardez pas en bocal à température ambiante : sans stérilisation dans les règles, une conserve maison présente un risque de botulisme.",
  pairings: [
    { slug: "pates-sauce-tomate", role: "base", why: "en version mijotée, préparée la veille" },
    { slug: "gnocchis-maison", role: "with", why: "chaude, pour y rouler les gnocchis juste pochés" },
    { slug: "escalope-milanaise", role: "with", why: "sur des spaghettis servis à côté de l’escalope" },
    { slug: "riz-pilaf", role: "with", why: "une louche au centre du riz, pour les enfants" },
  ],
  lab: {
    makes: "environ 60 cl, de quoi napper 600 g de pâtes",
    dial: {
      label: "Épaisseur",
      steps: [
        {
          id: "fluide",
          label: "fluide",
          set: { "concentré de tomate": 0.5 },
          effect:
            "Moins de concentré et 25 minutes de mijotage au lieu de 35 : le goût est plus frais, plus proche de la tomate crue.",
          use: "des pâtes fines, un poisson, une soupe à allonger",
        },
        {
          id: "nappante",
          label: "nappante",
          base: true,
          effect: "35 minutes de mijotage : elle enrobe les pâtes sans laisser de flaque au fond de l’assiette.",
          use: "des spaghettis, des gnocchis, du riz",
        },
        {
          id: "epaisse",
          label: "épaisse",
          set: { "concentré de tomate": 3 },
          effect:
            "3 cuillères de concentré et 15 minutes de mijotage en plus. Remuez souvent à la fin, elle accroche plus facilement.",
          use: "un fond de tarte, un gratin, des boulettes",
        },
      ],
    },
    additions: [
      {
        id: "piment",
        label: "piment",
        name: "Sauce tomate façon arrabbiata",
        items: [{ qty: 1, unit: "cac", name: "piment rouge séché", note: "en flocons", step: 0.25 }],
        how: "Ajoutez le piment avec l’ail, dans l’huile, avant les tomates. Commencez par la moitié si vous n’êtes pas sûr.",
        effect: "Une sauce qui chauffe, faite pour des penne.",
      },
      {
        id: "olives-capres",
        label: "olives et câpres",
        name: "Sauce tomate aux olives et câpres",
        items: [
          { qty: 80, unit: "g", name: "olives noires dénoyautées", step: 10 },
          { qty: 1, unit: "cas", name: "câpres", note: "égouttées", step: 0.5 },
        ],
        how: "Ajoutez-les dans les 10 dernières minutes de mijotage, et réduisez le sel de moitié au départ.",
        effect: "Salée et vive, pour des pâtes, un poisson blanc ou du poulet.",
      },
      {
        id: "anchois",
        label: "anchois",
        name: "Sauce tomate aux anchois",
        items: [{ qty: 6, name: "filet d’anchois", plural: "filets d’anchois", note: "à l’huile", step: 1 }],
        how: "Faites-les fondre dans l’huile avec l’ail, en les écrasant à la cuillère, avant d’ajouter les tomates. Ne salez qu’à la fin.",
        effect: "Du fond et du sel, sans goût de poisson marqué.",
        caution: "Contient du poisson : la sauce n’est plus végétarienne.",
      },
      {
        id: "creme",
        label: "crème",
        name: "Sauce tomate à la crème",
        items: [{ qty: 10, unit: "cl", name: "crème liquide entière", step: 1 }],
        how: "Versez la crème dans la sauce mixée, à la fin, et laissez frémir quelques instants en remuant.",
        effect: "Une sauce rosée, plus douce, qui plaît aux enfants.",
        caution: "Contient du lait. Elle se garde 2 jours au réfrigérateur.",
      },
    ],
    blends: [
      {
        with: ["piment", "olives-capres", "anchois"],
        name: "Sauce puttanesca",
        text: "Piment, olives, câpres et anchois dans la tomate : c’est la puttanesca, à servir avec des spaghettis et du persil, sans parmesan.",
      },
    ],
  },
  faq: [
    {
      q: "Comment enlever l’acidité d’une sauce tomate ?",
      a: "Laissez-la mijoter plus longtemps, puis ajoutez une demi-cuillère à café de sucre et goûtez. Une noix de beurre l’arrondit aussi. Le bicarbonate neutralise vraiment l’acide, mais au-delà d’une pincée il donne un goût savonneux.",
    },
    {
      q: "Combien de temps faire mijoter une sauce tomate ?",
      a: "35 minutes à découvert pour 800 g de tomates en conserve. À partir de 25 minutes, elle est bonne et fraîche. Au-delà d’une heure, le goût devient plus sombre, plus proche d’un ragoût.",
    },
    {
      q: "Peut-on congeler la sauce tomate maison ?",
      a: "Oui, 3 mois, dans des boîtes ou des sachets bien fermés. Laissez un peu d’espace, elle gonfle en gelant. Décongelez-la au réfrigérateur ou directement à feu doux, et portez-la à frémissement.",
    },
    {
      q: "Quelle quantité de sauce tomate pour des pâtes ?",
      a: "Environ 10 cl pour 100 g de pâtes sèches. Cette recette, 60 cl, suffit donc pour 600 g de pâtes et six personnes.",
    },
    {
      q: "Peut-on mettre cette sauce sur une pizza ?",
      a: "Oui, dans sa version épaisse, et en couche fine. Une pizza traditionnelle se garnit plutôt de tomates pelées crues, juste écrasées et salées : elles cuisent au four et restent plus fraîches.",
    },
  ],
  nutrition: { calories: 97, protein: 1.8, fat: 6.9, saturatedFat: 1, carbs: 7, sugar: 5.6, fiber: 1.9, sodium: 420 },
  annotations: { hero: "le sillon se referme lentement", detail: "elle doit tenir sur la cuillère" },
  images: {
    heroAlt: "Sauce tomate maison rouge et épaisse dans un bol à motifs gris, avec des tomates tranchées derrière",
    detailAlt: "Cuillère en bois pleine de sauce tomate lisse au-dessus d’un bol en verre, près d’un plat de pâtes",
    credits: {
      hero: {
        photographer: "Gwladys Nicimbikije",
        url: "https://www.pexels.com/photo/tomato-sauce-with-mozzarella-and-tomatoes-35428719/",
      },
      detail: {
        photographer: "Greta Hoffman",
        url: "https://www.pexels.com/photo/close-up-photo-of-a-person-holding-a-food-container-and-wooden-sauce-with-tomato-sauce-9475288/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: { accent: "#C43D22", onAccent: "#FFFFFF", ink: "#9C2A12", tint: "#FCEEEA", deep: "#190C08", focus: "50% 50%" },
});
