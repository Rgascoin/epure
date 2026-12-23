import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "houmous",
  title: "Houmous",
  seoTitle: "Houmous maison : très crémeux, avec tahini et citron",
  tagline: "Des pois chiches cuits jusqu’à l’excès.",
  description:
    "Houmous maison très lisse : 250 g de pois chiches secs, 150 g de tahini, citron et eau glacée. Et une version en 25 minutes avec une conserve.",
  summary:
    "Pour 8 personnes, faites tremper 250 g de pois chiches secs 12 heures, puis cuisez-les 45 minutes avec du bicarbonate, jusqu’à ce qu’ils s’écrasent. Mixez-les avec 150 g de tahini, 4 cuillerées à soupe de jus de citron, 2 gousses d’ail et 100 ml d’eau glacée. Laissez reposer 30 minutes. Comptez 13 h 35 en tout, dont 20 minutes de travail.",
  intro: [
    "Des pois chiches, du tahini, du citron, de l’ail. Le houmous se fait partout au Proche-Orient, et chacun a sa façon. La nôtre vise une crème très lisse, claire, qui garde la trace de la cuillère.",
    "S’il est granuleux, ce n’est presque jamais la faute du mixeur : les pois chiches n’étaient pas assez cuits. Il faut qu’ils s’écrasent sans effort entre deux doigts. Le bicarbonate aide, l’eau glacée finit le travail.",
  ],
  category: "Entrée",
  cuisine: "Libanaise",
  keywords: [
    "houmous",
    "recette houmous",
    "houmous maison",
    "houmous crémeux",
    "houmous pois chiches secs",
    "houmous tahini",
    "houmous libanais",
  ],
  diet: ["vegan", "vegetarian", "glutenFree"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 45, rest: 750 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["apero", "pique-nique"],
  equipment: ["grande casserole", "robot mixeur", "passoire", "saladier"],
  ingredients: [
    {
      title: "Les pois chiches",
      items: [
        { qty: 250, unit: "g", name: "pois chiches secs", step: 10 },
        { qty: 1, unit: "cac", name: "bicarbonate alimentaire", step: 0.5 },
      ],
    },
    {
      title: "La crème",
      items: [
        { qty: 150, unit: "g", name: "tahini", note: "purée de sésame, bien mélangée", step: 10 },
        { qty: 4, unit: "cas", name: "jus de citron", note: "environ {1 gros citron}", step: 1 },
        { qty: 2, unit: "gousse", name: "ail", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 100, unit: "ml", name: "eau glacée", step: 10 },
      ],
    },
    {
      title: "Pour servir",
      items: [
        { qty: 3, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 1, unit: "pincee", name: "cumin ou paprika", step: 1, optional: true },
      ],
    },
  ],
  method: [
    {
      title: "Les pois chiches",
      steps: [
        {
          title: "Tremper la nuit",
          text: "Couvrez les pois chiches d’au moins trois fois leur volume d’eau froide et laissez-les 12 heures, au réfrigérateur s’il fait chaud. Ils doublent de taille. Égouttez-les et rincez-les.",
          timer: { minutes: 720, label: "Trempage" },
        },
        {
          title: "Cuire très tendre",
          text: "Mettez les pois chiches dans la casserole avec le bicarbonate et {=1,5 l} d’eau. Portez à ébullition, écumez et laissez frémir 45 minutes. Ils doivent s’écraser en purée entre deux doigts, sans le moindre grain.",
          timer: { minutes: 45, label: "Cuisson des pois chiches" },
          tip: "Selon leur âge, il faut de 30 minutes à plus d’une heure. Goûtez, et ne vous arrêtez pas trop tôt.",
        },
        {
          title: "Égoutter et tiédir",
          text: "Gardez {3 cuillerées à soupe} de pois chiches entiers pour le décor. Égouttez le reste et laissez tiédir quelques instants dans la passoire. Retirez les peaux qui se détachent, sans vous acharner.",
        },
      ],
    },
    {
      title: "Le houmous",
      steps: [
        {
          title: "Mixer à sec",
          text: "Mixez les pois chiches avec l’ail et le sel jusqu’à obtenir une pâte épaisse. Raclez les parois à mi-chemin.",
        },
        {
          title: "Ajouter le tahini",
          text: "Ajoutez le tahini et le jus de citron, puis mixez. La pâte se resserre et pâlit. Versez l’eau glacée en filet, moteur en marche, et laissez tourner 3 minutes, jusqu’à ce que le houmous soit lisse et léger.",
          timer: { minutes: 3, label: "Mixage" },
          tip: "Il épaissit en refroidissant : arrêtez-vous quand il paraît un peu trop souple.",
        },
        {
          title: "Laisser reposer",
          text: "Mettez le houmous dans un saladier, couvrez au contact et laissez reposer 30 minutes au réfrigérateur. Goûtez ensuite et ajustez le sel et le citron.",
          timer: { minutes: 30, label: "Repos du houmous" },
        },
        {
          title: "Dresser et servir",
          text: "Étalez le houmous dans une assiette en creusant un sillon avec le dos d’une cuillère. Ajoutez les pois chiches gardés de côté, l’huile d’olive et l’épice. Servez avec du pain ou des légumes crus.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le rôle du bicarbonate",
      text: "Il rend l’eau de cuisson légèrement alcaline. Les pectines qui soudent les cellules du pois chiche se défont alors plus vite, et les peaux ramollissent. Sans lui, surtout avec une eau calcaire, elles peuvent rester fermes après deux heures.",
    },
    {
      title: "Pourquoi le tahini blanchit",
      text: "Le tahini est une pâte de graines de sésame, faite surtout de gras. Quand on y ajoute un peu de citron et d’eau, il se resserre, puis il forme une émulsion : de fines gouttelettes de gras dispersées dans l’eau. La lumière s’y diffuse, et la crème devient claire et légère.",
    },
  ],
  tips: [
    "Mixez les pois chiches encore tièdes : ils se réduisent en purée bien plus finement que froids.",
    "Remuez le tahini dans son pot avant de le peser. L’huile remonte toujours à la surface.",
    "Choisissez un tahini clair et coulant : un tahini amer donne un houmous amer.",
    "Pour tremper : une focaccia coupée en bandes, un pain sans pétrissage toasté, ou des bâtonnets de carotte et de concombre.",
    "Retirez le germe de l’ail si vous préparez le houmous la veille, son goût se renforce au froid.",
  ],
  mistakes: [
    "Arrêter la cuisson quand les pois chiches sont juste tendres : le houmous sera granuleux.",
    "Doubler le bicarbonate pour aller plus vite : il laisse un goût de savon.",
    "Ajouter de l’huile d’olive dans le mixeur pour l’assouplir : c’est l’eau glacée qui l’allège. L’huile se verse au moment de servir.",
    "Le servir glacé : il fige et perd son goût. Sortez-le 15 minutes avant.",
  ],
  variations: [
    {
      title: "À la betterave",
      text: "Mixez 150 g de betterave cuite avec les pois chiches et réduisez l’eau glacée de moitié. La couleur est vive, le goût plus doux.",
    },
    {
      title: "Au poivron grillé",
      text: "Ajoutez un poivron rouge grillé et pelé, bien égoutté, et une demi-cuillerée à café de paprika fumé. N’ajoutez l’eau que si c’est nécessaire.",
    },
    {
      title: "Avec moins de tahini",
      text: "Descendez à 80 g de tahini et ajoutez 2 cuillerées à soupe de yaourt nature. C’est plus léger, mais ce n’est plus végétalien.",
    },
  ],
  storage:
    "Le houmous se garde 3 jours au réfrigérateur, dans une boîte fermée, avec un filet d’huile à la surface. Ne le laissez pas plus de 2 heures sur la table. Il se congèle 1 mois sans décor : décongelez-le au réfrigérateur, puis mixez-le de nouveau avec un peu d’eau.",
  pairing:
    "Une citronnade à la menthe, ou un thé glacé peu sucré. Côté vin, un rosé de Provence sec, aux notes d’agrumes, servi à 10 °C.",
  easy: {
    shortcut: "pois chiches en conserve",
    note: "Prêt en 25 minutes au lieu d’une nuit. Le goût est un peu moins net et la crème un peu moins fine, mais dix minutes de cuisson avec du bicarbonate rattrapent presque tout. Choisissez des pois chiches au naturel, sans sucre ajouté.",
    times: { prep: 15, cook: 10 },
    ingredients: [
      {
        title: "Les pois chiches",
        items: [
          {
            qty: 530,
            unit: "g",
            name: "pois chiches en conserve",
            note: "poids égoutté, {2 grandes boîtes}",
            step: 10,
          },
          { qty: 0.5, unit: "cac", name: "bicarbonate alimentaire", step: 0.5 },
        ],
      },
      {
        title: "La crème",
        items: [
          { qty: 130, unit: "g", name: "tahini", step: 10 },
          { qty: 4, unit: "cas", name: "jus de citron", step: 1 },
          { qty: 1, unit: "gousse", name: "ail", step: 1 },
          { qty: 0.5, unit: "cac", name: "sel fin", step: 0.5 },
          { qty: 80, unit: "ml", name: "eau glacée", step: 10 },
        ],
      },
      { title: "Pour servir", items: [{ qty: 3, unit: "cas", name: "huile d’olive", step: 1 }] },
    ],
    method: [
      {
        title: "Le houmous express",
        steps: [
          {
            title: "Attendrir les pois chiches",
            text: "Rincez les pois chiches. Mettez-les dans une casserole avec le bicarbonate, couvrez d’eau et laissez frémir 10 minutes, jusqu’à ce que les peaux se détachent. Égouttez.",
            timer: { minutes: 10, label: "Pois chiches à l’eau" },
          },
          {
            title: "Mixer la crème",
            text: "Mixez les pois chiches avec l’ail et le sel. Ajoutez le tahini et le citron, puis l’eau glacée en filet. Laissez tourner 3 minutes, jusqu’à ce que la crème soit lisse et pâle.",
            timer: { minutes: 3, label: "Mixage" },
          },
          {
            title: "Dresser et servir",
            text: "Goûtez, ajustez le sel et le citron, puis étalez dans une assiette et arrosez d’huile d’olive.",
          },
        ],
      },
    ],
  },
  faq: [
    {
      q: "Pourquoi mon houmous est-il granuleux ?",
      a: "Parce que les pois chiches ne sont pas assez cuits. Ils doivent s’écraser entre deux doigts sans aucune résistance. Mixez-les tièdes, plus longtemps, et ajoutez l’eau glacée en filet à la fin.",
    },
    {
      q: "Peut-on faire du houmous sans tahini ?",
      a: "Oui, mais il perd une bonne part de son goût. Remplacez-le par 100 g de purée d’amandes ou de cajou, ou par du yaourt et un filet d’huile de sésame. Dans les deux premiers cas, signalez les fruits à coque.",
    },
    {
      q: "Le houmous contient-il des allergènes ?",
      a: "Oui : le sésame du tahini, qui fait partie des allergènes à signalement obligatoire. Prévenez vos invités. Il ne contient ni gluten, ni lait, ni œuf, à condition de le servir avec un accompagnement adapté.",
    },
    {
      q: "Faut-il éplucher les pois chiches ?",
      a: "Non. Le houmous est un peu plus lisse sans les peaux, mais une cuisson au bicarbonate les ramollit assez pour qu’elles disparaissent au mixeur. Retirez seulement celles qui flottent.",
    },
    {
      q: "Combien de pois chiches en conserve pour 250 g de secs ?",
      a: "Environ 550 à 600 g égouttés, soit deux grandes boîtes. Les pois chiches secs font un peu plus que doubler de poids à la cuisson.",
    },
  ],
  nutrition: { calories: 275, protein: 10, fat: 17, saturatedFat: 2, carbs: 17, sugar: 1, fiber: 6, sodium: 260 },
  annotations: { hero: "l’huile, au dernier moment", detail: "lisse, sans un grain" },
  images: {
    heroAlt: "Assiette de houmous crémeux creusé au centre, garni de pois chiches entiers et d’huile d’olive",
    detailAlt: "Bol de houmous épais avec une cuillère en bois, pois chiches éparpillés autour sur un tissu clair",
    credits: {
      hero: {
        photographer: "Anthony Rahayel",
        url: "https://www.pexels.com/photo/creamy-hummus-with-chickpeas-and-olive-oil-38706552/",
      },
      detail: {
        photographer: "Cole Yap",
        url: "https://www.pexels.com/photo/creamy-hummus-and-chickpeas-on-rustic-plate-33657252/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#C79A4B", onAccent: "#1B1712", ink: "#7B5F2E", tint: "#F8F3E9", deep: "#140F07", focus: "50% 50%" },
});
