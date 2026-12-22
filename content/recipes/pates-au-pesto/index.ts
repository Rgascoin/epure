import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t pates-au-pesto
 */
export default defineRecipe({
  slug: "pates-au-pesto",
  title: "Pâtes au pesto",
  seoTitle: "Pâtes au pesto maison : une sauce verte, jamais cuite",
  tagline: "Le pesto ne voit jamais le feu.",
  description:
    "Pâtes au pesto maison pour 4 : 60 g de basilic, 50 g de parmesan, 30 g de pignons et 10 cl d’huile d’olive, liés à l’eau de cuisson. En 35 minutes.",
  summary:
    "Pour 4 personnes, faites cuire 400 g de linguine al dente. Pendant ce temps, mixez par à-coups 60 g de basilic, 30 g de pignons, une demi-gousse d’ail, 50 g de parmesan et 10 cl d’huile d’olive. Hors du feu, mélangez les pâtes et le pesto avec 10 cl d’eau de cuisson, jusqu’à ce que la sauce enrobe chaque brin. Comptez 35 minutes, chauffe de l’eau comprise.",
  intro: [
    "Le pesto vient de Ligurie, la région de Gênes : du basilic, des pignons, de l’ail, du fromage et de l’huile d’olive, écrasés ensemble à cru. Sur des pâtes chaudes, il fond un peu et parfume toute la cuisine.",
    "Deux choses le gâchent. La chaleur, d’abord : chauffé à la poêle, il brunit et le fromage fait des fils. Le mixeur laissé en marche, ensuite, qui échauffe les feuilles et les noircit.",
    "On mixe donc par petits coups, et on mélange hors du feu. Le vrai liant, c’est l’eau de cuisson : une petite louche transforme une pâte épaisse en sauce qui enrobe.",
  ],
  category: "Plat",
  cuisine: "Italienne",
  keywords: [
    "pâtes au pesto",
    "recette pâtes au pesto",
    "pesto maison",
    "pâtes pesto basilic",
    "linguine au pesto",
    "pesto au mixeur",
    "pesto au mortier",
    "pesto qui noircit",
    "spaghetti au pesto",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 20 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Printemps", "Été"],
  tags: ["ete"],
  equipment: [
    "grande casserole de 5 l",
    "petit mixeur, ou mortier et pilon",
    "petite poêle",
    "louche",
    "grand saladier",
  ],
  ingredients: [
    {
      title: "Le pesto",
      items: [
        { qty: 30, unit: "g", name: "pignons de pin", note: "fruit à coque", step: 5 },
        { qty: 60, unit: "g", name: "feuilles de basilic", note: "2 gros bouquets, sans les tiges", step: 5 },
        { qty: 0.5, unit: "gousse", name: "ail", note: "dégermée", step: 0.5 },
        { qty: 50, unit: "g", name: "parmesan râpé", note: "râpé au dernier moment", step: 5 },
        { qty: 10, unit: "cl", name: "huile d’olive", note: "douce et fruitée", step: 1 },
      ],
    },
    {
      title: "Les pâtes",
      items: [
        { qty: 35, unit: "g", name: "gros sel", note: "pour {=4 l} d’eau", fixed: true },
        { qty: 400, unit: "g", name: "linguine", note: "ou spaghetti, trofie", step: 20 },
        { qty: 20, unit: "g", name: "parmesan en copeaux", note: "pour servir", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "Le pesto",
      steps: [
        {
          title: "Chauffer l’eau",
          text: "Portez {=4 l} d’eau à ébullition dans la grande casserole, à couvert. Comptez environ 10 minutes : c’est le temps de faire le pesto.",
          timer: { minutes: 10, label: "Ébullition de l’eau" },
        },
        {
          title: "Griller les pignons",
          text: "Faites dorer les pignons 2 à 3 minutes dans la petite poêle sèche, à feu moyen, en les remuant sans arrêt. Dès qu’ils sont blonds et sentent la noisette, versez-les dans une assiette pour qu’ils refroidissent.",
          timer: { minutes: 3, label: "Pignons à sec" },
          tip: "Ils passent du blond au noir en quelques secondes. Ne faites rien d’autre pendant ce temps.",
        },
        {
          title: "Mixer par à-coups",
          text: "Lavez le basilic et séchez-le bien. Mixez les pignons, l’ail et la moitié de l’huile, puis ajoutez les feuilles et donnez des impulsions courtes, juste assez pour les hacher. Incorporez à la cuillère le parmesan et le reste de l’huile. Le pesto est vert vif, encore un peu grumeleux.",
          tip: "Au mortier, pilez l’ail avec une pincée de gros sel, puis les pignons, le basilic en tournant, le fromage, et enfin l’huile en filet.",
        },
      ],
    },
    {
      title: "Les pâtes",
      steps: [
        {
          title: "Cuire al dente",
          text: "Salez l’eau bouillante, plongez les linguine et remuez au début. Cuisez-les 1 minute de moins que le temps du paquet, soit 8 à 10 minutes en général. Elles sont souples, avec une légère résistance au centre.",
          timer: { minutes: 9, label: "Cuisson des linguine" },
        },
        {
          title: "Garder l’eau de cuisson",
          text: "Juste avant d’égoutter, prélevez {20 cl} d’eau de cuisson. Mettez le pesto dans le grand saladier et délayez-le avec {5 cl} de cette eau : il devient crémeux.",
        },
        {
          title: "Mélanger hors du feu",
          text: "Égouttez les pâtes et versez-les aussitôt dans le saladier. Mélangez vivement en ajoutant encore {5 cl} d’eau, un peu plus si elles collent, jusqu’à ce que la sauce brille et enrobe chaque brin. Servez tout de suite avec les copeaux de parmesan.",
          tip: "Le pesto ne va jamais dans la casserole sur le feu : le fromage ferait des fils et le basilic brunirait.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le basilic noircit",
      text: "Quand la feuille est coupée, des enzymes, les polyphénol-oxydases, réagissent avec l’oxygène de l’air et forment des pigments bruns, comme sur une pomme entamée. La chaleur du mixeur accélère la réaction. L’huile, en couvrant les morceaux, limite le contact avec l’air.",
    },
    {
      title: "L’amidon lie l’huile et l’eau",
      text: "En cuisant, les pâtes relâchent de l’amidon. Dans l’eau de cuisson, il aide à disperser l’huile du pesto en fines gouttelettes : on obtient une sauce crémeuse au lieu de pâtes grasses dans une flaque.",
    },
    {
      title: "L’ail cru pique plus qu’on ne croit",
      text: "Son piquant n’existe pas dans la gousse entière : l’allicine se forme quand les cellules sont écrasées. Mixé finement et cru, l’ail en produit beaucoup. Une demi-gousse suffit donc pour quatre.",
    },
  ],
  tips: [
    "Séchez les feuilles à fond : l’eau les fait noircir et dilue le goût.",
    "Mettez le bol et la lame du mixeur un quart d’heure au congélateur : le basilic chauffe moins.",
    "Choisissez une huile d’olive douce. Mixée, une huile très ardente peut virer à l’amer.",
    "Pour garder un pesto bien vert au réfrigérateur, tassez-le et couvrez-le d’une fine couche d’huile.",
  ],
  mistakes: [
    "Réchauffer le pesto à la poêle : il devient kaki et le parmesan file. La chaleur des pâtes suffit.",
    "Jeter toute l’eau de cuisson : la sauce reste en paquets. À défaut, un peu d’eau très chaude dépanne, sans l’amidon.",
    "Mixer longtemps pour obtenir une crème lisse : le pesto chauffe, noircit et devient amer. Arrêtez-vous quand il reste de petits morceaux.",
    "Trop d’ail : il écrase le basilic et reste en bouche tout l’après-midi. Commencez par une demi-gousse, dégermée.",
  ],
  variations: [
    {
      title: "Aux noix",
      text: "Remplacez les pignons par 30 g de cerneaux de noix. C’est moins cher et plus rustique. Goûtez-en une avant : rance, elle gâcherait tout.",
    },
    {
      title: "Avec pommes de terre et haricots verts",
      text: "C’est l’assiette ligure. Mettez 200 g de pommes de terre en petits dés dans l’eau bouillante, 5 minutes avant les pâtes, et 150 g de haricots verts en même temps qu’elles.",
    },
    {
      title: "Sans fruits à coque",
      text: "Remplacez les pignons par 30 g de graines de tournesol grillées à sec. Le pesto est un peu plus terreux, avec la même texture.",
    },
  ],
  storage:
    "Les pâtes au pesto se mangent tout de suite. Les restes se gardent 2 jours au réfrigérateur en boîte fermée ; mangez-les froides en salade, avec un filet d’huile. Le pesto seul se garde 3 jours au réfrigérateur, tassé dans un bocal propre et couvert d’huile, ou 3 mois au congélateur, en petites portions.",
  pairing: "Un blanc italien sec, vermentino ou gavi.",
  easy: {
    shortcut: "pesto au basilic du commerce, au rayon frais",
    note: "Vous gagnez une dizaine de minutes et la vaisselle du mixeur. Le goût est moins vif que celui d’un pesto du jour. Au rayon frais, choisissez-en un qui cite le basilic en premier et l’huile d’olive plutôt que le tournesol. Il se traite pareil : jamais sur le feu, et délayé à l’eau de cuisson.",
    times: { prep: 5, cook: 20 },
    ingredients: [
      {
        items: [
          { qty: 35, unit: "g", name: "gros sel", note: "pour {=4 l} d’eau", fixed: true },
          { qty: 400, unit: "g", name: "linguine", note: "ou spaghetti, trofie", step: 20 },
          { qty: 190, unit: "g", name: "pesto au basilic", note: "du rayon frais", step: 10 },
          { qty: 20, unit: "g", name: "parmesan en copeaux", note: "pour servir", step: 5 },
        ],
      },
    ],
    method: [
      {
        title: "Les pâtes",
        steps: [
          {
            title: "Chauffer l’eau",
            text: "Portez {=4 l} d’eau à ébullition à couvert, environ 10 minutes. Sortez le pesto du réfrigérateur pour qu’il ne refroidisse pas les pâtes.",
            timer: { minutes: 10, label: "Ébullition de l’eau" },
          },
          {
            title: "Cuire al dente",
            text: "Salez l’eau et cuisez les linguine 8 à 10 minutes, une de moins que sur le paquet. Prélevez {20 cl} d’eau de cuisson avant d’égoutter.",
            timer: { minutes: 9, label: "Cuisson des linguine" },
          },
          {
            title: "Mélanger hors du feu",
            text: "Délayez le pesto dans un grand saladier avec {5 cl} d’eau de cuisson. Ajoutez les pâtes égouttées et encore un peu d’eau, puis mélangez jusqu’à ce que la sauce brille. Servez avec les copeaux de parmesan.",
          },
        ],
      },
    ],
  },
  faq: [
    {
      q: "Faut-il chauffer le pesto pour les pâtes ?",
      a: "Non. La chaleur le fait brunir, casse le parfum du basilic et fait filer le fromage. Mélangez-le aux pâtes brûlantes, hors du feu, avec un peu d’eau de cuisson : il sera chaud sans avoir cuit.",
    },
    {
      q: "Combien de pesto par personne ?",
      a: "Environ 50 g pour 100 g de pâtes sèches, soit 200 g pour quatre. La recette en donne un peu plus de 200 g. Commencez par en mettre les trois quarts si vous l’aimez discret, le reste se garde au réfrigérateur.",
    },
    {
      q: "Pourquoi mon pesto devient-il noir ?",
      a: "Il s’est oxydé. Le mixeur a trop chauffé les feuilles, elles étaient humides, ou le pesto est resté à l’air. Mixez par impulsions, séchez bien le basilic et couvrez la surface d’huile. Un pesto un peu foncé reste bon à manger.",
    },
    {
      q: "Peut-on congeler le pesto ?",
      a: "Oui, 3 mois. Répartissez-le dans un bac à glaçons, puis gardez les cubes en sachet. Deux ou trois cubes décongelés au réfrigérateur suffisent pour une assiette de pâtes.",
    },
    {
      q: "Le parmesan est-il végétarien ?",
      a: "Non, au sens strict : le parmesan est fait avec de la présure animale. Pour un plat végétarien, prenez un fromage à pâte dure dont l’étiquette indique une présure végétale ou microbienne.",
    },
    {
      q: "Quelles pâtes choisir avec du pesto ?",
      a: "Les trofie, petites torsades de Ligurie, sont les pâtes du pays. Les linguine et les spaghetti conviennent très bien, comme les fusilli, dont les spires retiennent la sauce.",
    },
  ],
  nutrition: {
    calories: 700,
    protein: 21,
    fat: 36,
    saturatedFat: 7.5,
    carbs: 73,
    sugar: 3.5,
    fiber: 4.5,
    sodium: 480,
  },
  annotations: { hero: "chaque brin doit être vert", detail: "hors du feu, toujours" },
  images: {
    heroAlt: "Nid de linguine au pesto bien vert, parsemé de copeaux de parmesan, sur une assiette blanche",
    detailAlt: "Rigatoni au pesto dans une assiette creuse blanche, sur un fond sombre de feuilles vertes",
    credits: {
      hero: {
        photographer: "Daniele Sgura",
        url: "https://www.pexels.com/photo/delicious-pesto-pasta-on-a-plate-4162492/",
      },
      detail: {
        photographer: "Change C.C",
        url: "https://www.pexels.com/photo/gourmet-pesto-rigatoni-pasta-on-elegant-plate-31261498/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#8DB04A",
    onAccent: "#1B1712",
    ink: "#4A6618",
    tint: "#F3F7E8",
    deep: "#0F150A",
    focus: "42% 55%",
  },
});
