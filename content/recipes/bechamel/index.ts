import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t bechamel
 */
export default defineRecipe({
  slug: "bechamel",
  title: "Béchamel",
  seoTitle: "Béchamel sans grumeaux : les bonnes proportions",
  tagline: "Un chaud, un froid, et on fouette.",
  description:
    "Béchamel maison sans grumeaux : 30 g de beurre, 30 g de farine et 50 cl de lait, prête en 15 minutes. Les proportions, le geste et les rattrapages.",
  summary:
    "Pour 4 personnes, soit environ 50 cl de sauce, faites fondre 30 g de beurre, ajoutez 30 g de farine et cuisez ce roux 2 minutes sans le colorer. Versez 50 cl de lait froid en trois fois en fouettant, portez à ébullition, puis laissez frémir 5 minutes : la sauce nappe la cuillère. Salez, poivrez, râpez un peu de muscade. Comptez 15 minutes en tout.",
  intro: [
    "La béchamel, c’est du lait épaissi par un roux, c’est-à-dire du beurre et de la farine cuits ensemble. Trois ingrédients, un fouet, un quart d’heure. Elle nappe les gratins, tient les lasagnes et garnit le croque-monsieur.",
    "On la rate de deux façons : des grumeaux, ou un goût de farine crue. Les grumeaux viennent d’un lait versé d’un coup, ou d’un roux et d’un lait tous les deux chauds. Le goût de farine, d’une sauce retirée du feu dès qu’elle a épaissi.",
    "La règle tient en une phrase : un chaud, un froid. Du lait froid sur un roux chaud, en trois fois, en fouettant jusque dans les angles de la casserole. Puis on la laisse frémir cinq minutes, le temps que la farine cuise.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "béchamel",
    "recette béchamel",
    "béchamel sans grumeaux",
    "béchamel proportions",
    "sauce béchamel maison",
    "béchamel facile",
    "rattraper une béchamel",
    "béchamel pour lasagnes",
    "béchamel pour gratin",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 10 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["hiver"],
  equipment: ["casserole à fond épais de 18 cm", "fouet", "spatule ou cuillère en bois", "râpe à muscade"],
  ingredients: [
    {
      items: [
        { qty: 30, unit: "g", name: "beurre", note: "doux", step: 5 },
        { qty: 30, unit: "g", name: "farine", note: "de blé, type 45 ou 55", step: 5 },
        { qty: 50, unit: "cl", name: "lait entier", note: "froid, sorti du réfrigérateur", step: 5 },
        { qty: 3, unit: "pincee", name: "sel fin", step: 1 },
        { name: "poivre", note: "blanc de préférence, pour ne pas tacher la sauce" },
        { name: "noix de muscade", note: "fraîchement râpée" },
      ],
    },
  ],
  method: [
    {
      title: "Le roux",
      steps: [
        {
          title: "Tout peser d’abord",
          text: "Pesez le beurre et la farine, mesurez le lait et gardez-le au froid jusqu’au dernier moment. Posez le fouet à côté de la casserole : une fois le roux lancé, on ne quitte plus le feu.",
        },
        {
          title: "Faire fondre le beurre",
          text: "Faites fondre le beurre dans la casserole sur feu moyen, sans le laisser colorer. Quand il mousse, versez la farine d’un coup et mélangez à la spatule jusqu’à obtenir une pâte lisse qui se détache du fond.",
        },
        {
          title: "Cuire le roux",
          text: "Laissez cuire ce roux 2 minutes en remuant sans arrêt. Il doit mousser et sentir le biscuit, mais rester blond très pâle : s’il brunit, baissez le feu.",
          timer: { minutes: 2, label: "Roux" },
          tip: "Ces deux minutes font cuire la farine une première fois. Un roux trop court donne une sauce qui sent la farine crue.",
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Verser le lait froid",
          text: "Prenez le fouet. Versez un tiers du lait froid sur le roux chaud et fouettez vivement : la pâte se délaie en une crème épaisse. Quand elle est lisse, versez le deuxième tiers, fouettez, puis le reste. Passez le fouet dans les angles de la casserole, là où le roux se cache.",
          tip: "Un chaud, un froid : c’est l’écart de température qui laisse à la farine le temps de se délayer avant d’épaissir.",
        },
        {
          title: "Porter à ébullition",
          text: "Remontez sur feu moyen et fouettez sans arrêt jusqu’aux premiers bouillons. La sauce épaissit d’un coup à ce moment-là : c’est normal, elle n’épaissit pas avant.",
        },
        {
          title: "Laisser frémir",
          text: "Baissez le feu et laissez frémir 5 minutes en remuant souvent, à la spatule cette fois, en raclant le fond. La béchamel est prête quand elle nappe le dos de la cuillère et que le trait tracé au doigt reste net.",
          timer: { minutes: 5, label: "Cuisson de la béchamel" },
        },
        {
          title: "Assaisonner",
          text: "Hors du feu, salez, poivrez et râpez un peu de muscade. Goûtez : une béchamel fade le restera dans le gratin. Elle doit être bien assaisonnée dès maintenant.",
        },
        {
          title: "Utiliser ou filmer",
          text: "Utilisez-la aussitôt. Si elle doit attendre, posez un film alimentaire directement sur sa surface, ou frottez-la d’une noisette de beurre : sans cela, une peau se forme en refroidissant.",
        },
      ],
    },
  ],
  science: [
    {
      title: "L’amidon gonfle vers 80 °C",
      text: "La farine épaissit le lait parce que ses grains d’amidon gonflent d’eau et éclatent à partir de 80 °C environ. Voilà pourquoi la sauce reste liquide longtemps, puis prend d’un coup près de l’ébullition, et pourquoi il faut la mener jusqu’au bouillon.",
    },
    {
      title: "Le beurre sépare les grains",
      text: "Dans le roux, chaque grain de farine est enrobé de matière grasse. Quand le lait arrive, les grains se dispersent au lieu de se coller entre eux. De la farine jetée directement dans du lait chaud forme des boules dont le cœur reste sec : ce sont les grumeaux.",
    },
    {
      title: "Pourquoi un chaud et un froid",
      text: "Si le roux et le lait sont chauds tous les deux, l’amidon gonfle dès le contact, avant d’avoir eu le temps de se délayer. Avec un lait froid, le mélange repasse sous 80 °C : on a quelques secondes pour le lisser au fouet, et il épaissit ensuite d’un bloc.",
    },
  ],
  tips: [
    "Prenez une casserole à fond épais : le lait y attache moins et la chaleur se répartit mieux.",
    "Pesez le beurre et la farine. À poids égal, le roux est juste ; à l’œil, on met presque toujours trop de farine.",
    "Assaisonnez franchement. Dans un gratin, la sauce sale aussi les légumes ou les pâtes qu’elle enrobe.",
    "Pour la parfumer, faites tiédir le lait avec un demi-oignon et une feuille de laurier, puis laissez-le refroidir complètement avant de le verser.",
  ],
  mistakes: [
    "Des grumeaux : le lait est arrivé trop vite ou le fouet n’a pas suivi. Fouettez vivement hors du feu, donnez un coup de mixeur plongeant, ou passez la sauce au tamis fin.",
    "Un goût de farine crue : la sauce a quitté le feu dès qu’elle a épaissi. Remettez-la à frémir, en remuant, le temps qu’il lui manquait.",
    "Trop épaisse : ajoutez du lait, une cuillerée à la fois, en fouettant sur feu doux. Elle épaissit encore en refroidissant et au four.",
    "Trop liquide : laissez-la frémir quelques instants de plus. Si cela ne suffit pas, malaxez 10 g de beurre mou avec 10 g de farine et fouettez cette noix dans la sauce bouillante.",
    "Le fond qui attache : le feu était trop fort ou la spatule ne raclait pas. Transvasez sans gratter le fond, le goût de brûlé ne partirait plus.",
  ],
  variations: [
    {
      title: "Sans lait de vache",
      text: "Remplacez le lait par la même quantité de boisson d’avoine ou de soja nature, sans sucre ajouté, et le beurre par 25 g d’huile d’olive. La sauce est un peu moins ronde : forcez sur la muscade.",
    },
    {
      title: "Sans gluten",
      text: "Remplacez la farine par 25 g de fécule de maïs. Elle ne se cuit pas en roux : délayez-la dans 5 cl de lait froid, versez dans le reste du lait chaud et beurré, puis fouettez jusqu’à l’ébullition.",
    },
    {
      title: "Au labo des sauces",
      text: "Plus légère pour des lasagnes, plus épaisse pour un soufflé, avec du fromage, un jaune d’œuf ou des oignons fondus : le labo des sauces du site donne chaque version avec ses quantités, de la Mornay à la Soubise.",
    },
  ],
  storage:
    "La béchamel se garde 2 jours au réfrigérateur, dans une boîte fermée, un film posé sur la surface. Réchauffez-la à feu doux en fouettant, avec un trait de lait pour la détendre. Elle se congèle 2 mois ; à la décongélation elle peut se séparer un peu, un coup de fouet sur le feu la rattrape.",
  pairings: [
    { slug: "croque-monsieur", role: "base", why: "c’est elle qui garnit le croque et le fait gratiner" },
    {
      slug: "lasagnes-a-la-bolognaise",
      role: "base",
      why: "en couches entre le ragù et les pâtes, en version légère",
    },
    { slug: "gratin-de-chou-fleur", role: "base", why: "c’est elle qui nappe les bouquets avant le four" },
    { slug: "endives-au-jambon", role: "base", why: "c’est elle qui couvre les endives roulées dans le jambon" },
    { slug: "gratin-de-pates", role: "base", why: "c’est elle qui lie les pâtes et les garde moelleuses" },
    { slug: "gnocchis-maison", role: "with", why: "pour les passer en gratin, avec un peu de fromage" },
    { slug: "endives-braisees", role: "with", why: "pour les passer en gratin le lendemain" },
  ],
  lab: {
    makes: "environ 50 cl, de quoi napper un gratin pour 4",
    dial: {
      label: "Épaisseur",
      steps: [
        {
          id: "legere",
          label: "légère",
          set: { beurre: 20, farine: 20 },
          effect:
            "Avec 20 g de beurre et 20 g de farine, la sauce coule de la cuillère en ruban. Elle continue d’épaissir au four, au contact des pâtes ou des légumes.",
          use: "les lasagnes, et les légumes qui rendent de l’eau",
        },
        {
          id: "nappante",
          label: "nappante",
          base: true,
          effect:
            "30 g de beurre et 30 g de farine pour 50 cl de lait : elle nappe la cuillère et tient sur ce qu’elle couvre sans couler au fond du plat.",
          use: "les gratins, le croque-monsieur, les endives au jambon",
        },
        {
          id: "epaisse",
          label: "épaisse",
          set: { beurre: 45, farine: 45 },
          effect:
            "Avec 45 g de beurre et 45 g de farine, elle se tient en masse et se décolle de la casserole. Remuez à la spatule plutôt qu’au fouet en fin de cuisson, elle attache vite.",
          use: "une base de soufflé, des croquettes, une garniture qui doit tenir",
        },
      ],
    },
    additions: [
      {
        id: "fromage",
        label: "fromage râpé",
        name: "Béchamel au fromage",
        items: [{ qty: 80, unit: "g", name: "comté", note: "ou gruyère, râpé fin", step: 10 }],
        how: "Hors du feu, ajoutez le fromage râpé en deux fois dans la sauce chaude et remuez jusqu’à ce qu’il soit fondu. Ne la faites plus bouillir, elle filerait.",
        effect: "Une sauce plus corsée, qui gratine mieux. Salez moins : le fromage sale déjà.",
      },
      {
        id: "jaune",
        label: "jaune d’œuf",
        name: "Béchamel liée au jaune d’œuf",
        items: [{ qty: 1, name: "jaune d’œuf", plural: "jaunes d’œufs", step: 1 }],
        how: "Hors du feu, laissez la sauce tiédir un instant, puis incorporez le jaune en fouettant vivement. Elle ne doit plus bouillir ensuite.",
        effect: "Plus riche, plus jaune, et un gratin qui dore mieux.",
        caution: "Avec le jaune, la sauce ne se garde pas : utilisez-la aussitôt, dans un plat qui passe au four.",
      },
      {
        id: "oignon",
        label: "oignons fondus",
        name: "Sauce Soubise",
        items: [
          { qty: 1, name: "gros oignon", plural: "gros oignons", note: "environ 200 g, émincé fin", step: 0.5 },
          { qty: 15, unit: "g", name: "beurre pour l’oignon", step: 5 },
        ],
        how: "Faites fondre l’oignon émincé dans son beurre, à couvert et sur feu doux, sans le colorer, jusqu’à ce qu’il s’écrase. Mixez-le dans la béchamel finie, ou laissez-le en morceaux.",
        effect: "Une sauce douce et sucrée, pour les viandes blanches, les œufs durs et les légumes.",
      },
      {
        id: "creme",
        label: "crème",
        name: "Sauce crème",
        items: [{ qty: 10, unit: "cl", name: "crème liquide entière", step: 5 }],
        how: "Versez la crème dans la béchamel finie et laissez frémir encore un peu en remuant, jusqu’à ce qu’elle nappe de nouveau la cuillère.",
        effect: "Plus souple et plus ronde, pour un poisson poché, une volaille ou des légumes vapeur.",
      },
      {
        id: "moutarde",
        label: "moutarde",
        name: "Béchamel à la moutarde",
        items: [{ qty: 1, unit: "cas", name: "moutarde de Dijon", step: 0.5 }],
        how: "Hors du feu, fouettez la moutarde dans la sauce finie. Ne la faites plus bouillir : cuite, la moutarde perd son piquant et devient amère.",
        effect: "Une pointe vive qui réveille un chou-fleur, un croque ou du jambon.",
      },
      {
        id: "tomate",
        label: "concentré de tomate",
        name: "Béchamel tomatée",
        items: [{ qty: 1, unit: "cas", name: "concentré de tomate", step: 0.5 }],
        how: "Ajoutez le concentré au roux et laissez-le cuire quelques instants en remuant avant de verser le lait : il perd son goût de conserve.",
        effect: "Une sauce rosée, un peu acidulée, proche d’une sauce aurore (qui se monte, elle, sur un velouté).",
      },
    ],
    blends: [
      {
        with: ["fromage", "jaune"],
        name: "Sauce Mornay",
        text: "La béchamel au fromage, enrichie d’un jaune d’œuf : c’est la sauce des gratins de légumes, des œufs, des poissons pochés et du croque-madame. Elle dore vite sous le gril.",
      },
      {
        with: ["fromage", "moutarde"],
        name: "Béchamel au fromage et à la moutarde",
        text: "Le fromage pour le fond, la moutarde pour le relief : pour un croque-monsieur, un gratin de chou-fleur ou des endives au jambon qui manquent de caractère.",
      },
      {
        with: ["oignon", "creme"],
        name: "Soubise à la crème",
        text: "Une Soubise plus souple, à mixer finement. Elle accompagne un rôti de veau ou de porc, une volaille, ou des œufs durs passés au four.",
      },
    ],
  },
  faq: [
    {
      q: "Comment rattraper une béchamel qui a des grumeaux ?",
      a: "Retirez-la du feu et fouettez vivement, en insistant dans les angles. S’il en reste, donnez un coup de mixeur plongeant, ou passez la sauce au tamis fin en l’écrasant avec le dos d’une cuillère. Remettez-la ensuite à frémir un instant. Les grumeaux ne changent pas le goût, seulement la texture.",
    },
    {
      q: "Faut-il verser le lait chaud ou froid ?",
      a: "Froid, si le roux est chaud : c’est le plus simple, puisqu’on enchaîne. L’inverse marche aussi, du lait chaud sur un roux refroidi. Ce qu’il faut éviter, c’est le chaud sur le chaud : la farine épaissit avant d’être délayée et fait des grumeaux.",
    },
    {
      q: "Quelle quantité de béchamel pour un gratin ou des lasagnes ?",
      a: "Comptez 50 cl pour un gratin de légumes ou de pâtes pour 4, et 1 litre pour un grand plat de lasagnes pour 6 à 8. Les quantités du roux suivent : 30 g de beurre et 30 g de farine pour 50 cl de lait, un peu moins pour des lasagnes.",
    },
    {
      q: "Peut-on préparer la béchamel à l’avance ?",
      a: "Oui, jusqu’à 2 jours avant, au réfrigérateur, avec un film posé sur la surface pour éviter la peau. Elle fige en refroidissant : réchauffez-la à feu doux en fouettant, avec un peu de lait, jusqu’à ce qu’elle redevienne lisse.",
    },
    {
      q: "Peut-on congeler la béchamel ?",
      a: "Oui, 2 mois, en boîte fermée ou déjà dans le plat monté (lasagnes, gratin). Seule, elle peut se séparer un peu à la décongélation : réchauffez-la doucement et fouettez, elle se relie. Ne recongelez pas une béchamel décongelée.",
    },
    {
      q: "Pourquoi ma béchamel a-t-elle un goût de farine ?",
      a: "Parce que la farine n’a pas assez cuit. Le roux doit cuire 2 minutes avant le lait, et la sauce frémir 5 minutes après avoir épaissi. Si elle est déjà faite, remettez-la simplement sur feu doux quelques minutes en remuant.",
    },
  ],
  nutrition: {
    calories: 160,
    protein: 5,
    fat: 10.5,
    saturatedFat: 6.5,
    carbs: 11.5,
    sugar: 6,
    fiber: 0.3,
    sodium: 250,
  },
  annotations: { hero: "elle nappe, elle ne coule plus", detail: "le fond se racle à la spatule" },
  images: {
    heroAlt: "Béchamel lisse et crème dans une casserole, deux fouets posés dedans, vue de dessus",
    detailAlt: "Béchamel épaisse remuée à la cuillère dans une casserole en inox, la trace du passage encore visible",
    credits: {
      hero: {
        photographer: "Oskila",
        url: "https://commons.wikimedia.org/w/index.php?curid=5238184",
        source: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
      },
      detail: {
        photographer: "Saintfevrier",
        url: "https://commons.wikimedia.org/w/index.php?curid=17389670",
        source: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
      },
    },
  },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  hero,
  detail,
  theme: {
    accent: "#C9A227",
    onAccent: "#1B1712",
    ink: "#76600C",
    tint: "#FAF4DE",
    deep: "#16130A",
    focus: "50% 50%",
  },
});
