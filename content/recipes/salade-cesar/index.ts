import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "salade-cesar",
  title: "Salade César au poulet",
  seoTitle: "Salade César au poulet, avec la vraie sauce",
  tagline: "Croquante jusqu’à la dernière feuille.",
  description:
    "Salade César au poulet pour 4 : romaine, poulet doré, croûtons à l’ail et sauce aux anchois et au parmesan montée en 3 minutes. Prête en 30 minutes.",
  summary:
    "Pour 4 personnes, dorez 400 g de blanc de poulet 12 minutes à la poêle et 120 g de pain en croûtons au four. Montez une sauce avec 1 jaune d’œuf, 3 filets d’anchois, moutarde, citron, huile et parmesan. Mélangez-la à 400 g de romaine bien sèche, puis ajoutez poulet, croûtons et copeaux. L’ensemble prend 30 minutes.",
  intro: [
    "La salade César vient de Tijuana, au Mexique, dans les années 1920. À l’origine, il n’y avait pas de poulet : de la romaine, des croûtons, du parmesan et une sauce. Le poulet en a fait un dîner.",
    "Tout repose sur la sauce et sur des feuilles sèches. Une romaine mouillée la dilue, et elle coule au fond du saladier.",
  ],
  category: "Plat",
  cuisine: "Américaine",
  keywords: [
    "salade césar",
    "salade césar au poulet",
    "sauce césar maison",
    "recette salade césar",
    "sauce césar aux anchois",
    "croûtons à l’ail",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 15 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Printemps", "Été"],
  tags: ["ete"],
  equipment: ["poêle de 26 cm", "plaque de four", "essoreuse à salade", "saladier large", "fouet"],
  ingredients: [
    {
      title: "La salade",
      items: [
        { qty: 400, unit: "g", name: "blanc de poulet", note: "2 petits filets", step: 50 },
        { qty: 400, unit: "g", name: "romaine", note: "2 cœurs", step: 50 },
        { qty: 120, unit: "g", name: "pain de campagne", note: "de la veille", step: 10 },
        { qty: 40, unit: "g", name: "parmesan", note: "en copeaux", step: 5 },
        { qty: 2, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 1, unit: "gousse", name: "ail", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 0.5 },
      ],
    },
    {
      title: "La sauce",
      items: [
        { qty: 1, name: "jaune d’œuf", plural: "jaunes d’œufs", note: "extra-frais", step: 1 },
        { qty: 3, name: "filet d’anchois à l’huile", plural: "filets d’anchois à l’huile", step: 1 },
        { qty: 1, unit: "cac", name: "moutarde de Dijon", step: 1 },
        { qty: 2, unit: "cas", name: "jus de citron", step: 1 },
        { qty: 100, unit: "ml", name: "huile neutre", step: 10 },
        { qty: 30, unit: "g", name: "parmesan", note: "râpé fin", step: 5 },
        { qty: 1, unit: "cac", name: "sauce Worcestershire", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Le poulet et les croûtons",
      steps: [
        {
          title: "Laver la romaine",
          text: "Préchauffez le four à 180 °C. Détachez les feuilles, lavez-les, essorez-les deux fois et coupez-les en morceaux de 4 cm. Gardez-les au réfrigérateur dans un torchon : elles y deviennent plus croquantes.",
        },
        {
          title: "Cuire les croûtons",
          text: "Coupez le pain en cubes de 2 cm. Mélangez-les avec {1 cuillerée à soupe} d’huile d’olive et l’ail écrasé. Enfournez 10 minutes, jusqu’à ce qu’ils soient dorés et secs. Retirez l’ail.",
          timer: { minutes: 10, label: "Croûtons au four" },
        },
        {
          title: "Dorer le poulet",
          text: "Pendant ce temps, épongez les filets sans les rincer, salez-les, puis lavez-vous les mains. Cuisez-les dans le reste d’huile d’olive à feu moyen, 6 minutes par face, soit 12 minutes. Le centre atteint 74 °C. Laissez reposer hors du feu.",
          timer: { minutes: 12, label: "Filets de poulet" },
          tip: "Des filets très épais ? Ouvrez-les en deux dans l’épaisseur, ils cuiront sans sécher.",
        },
      ],
    },
    {
      title: "La sauce et la salade",
      steps: [
        {
          title: "Écraser les anchois",
          text: "Écrasez les anchois au fond d’un bol avec le dos d’une fourchette, jusqu’à obtenir une pâte. Ajoutez le jaune d’œuf, la moutarde, le jus de citron et la sauce Worcestershire. Fouettez.",
        },
        {
          title: "Monter la sauce",
          text: "Versez l’huile neutre en filet très fin en fouettant sans arrêt. La sauce épaissit comme une mayonnaise souple. Incorporez le parmesan râpé. Trop épaisse, détendez-la avec une cuillerée d’eau.",
        },
        {
          title: "Mélanger et dresser",
          text: "Mettez la romaine dans le saladier avec les deux tiers de la sauce et retournez-la à la main, jusqu’à ce que chaque feuille brille. Tranchez le poulet, posez-le dessus avec les croûtons et les copeaux. Servez avec le reste de sauce.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une émulsion solide",
      text: "L’huile et le citron ne se mélangent pas. La lécithine du jaune et la moutarde entourent les gouttelettes d’huile et les empêchent de se rejoindre. Verser l’huile lentement en donne de plus petites, et la sauce tient.",
    },
    {
      title: "L’anchois, un sel qui a du goût",
      text: "En mûrissant dans le sel, l’anchois libère du glutamate, comme le parmesan. Ensemble, ils donnent à la sauce sa profondeur. Écrasé, il ne laisse pas de goût de poisson marqué.",
    },
  ],
  tips: [
    "Séchez les feuilles à fond, la sauce accroche mieux.",
    "Sortez l’œuf à l’avance : à température ambiante, la sauce monte plus facilement.",
    "Assaisonnez au dernier moment, la romaine ramollit en 10 minutes.",
    "Faites les copeaux de parmesan avec un épluche-légumes.",
  ],
  mistakes: [
    "Verser l’huile d’un coup : la sauce tranche. Repartez d’un jaune neuf et ajoutez-y la sauce ratée goutte à goutte.",
    "Couper le poulet dès la sortie de la poêle : il perd son jus. Attendez le temps de la sauce.",
    "Mélanger les croûtons trop tôt : ils ramollissent. Ils se posent à la fin.",
    "Saler la sauce avant de goûter : anchois et parmesan s’en chargent.",
  ],
  variations: [
    {
      title: "Sans œuf cru",
      text: "Remplacez le jaune et l’huile par 5 cuillerées à soupe de mayonnaise du commerce, faite avec des œufs pasteurisés, et mélangez avec le reste de la sauce.",
    },
    {
      title: "Sans poulet",
      text: "Doublez les croûtons et ajoutez un œuf mollet par personne, cuit 6 minutes. Sans viande, comme au départ ; les anchois restent.",
    },
    {
      title: "Aux crevettes",
      text: "Remplacez le poulet par 400 g de crevettes crues décortiquées, saisies 3 minutes, jusqu’à ce qu’elles soient opaques.",
    },
  ],
  storage:
    "La salade assaisonnée ne se garde pas. La sauce à l’œuf cru se conserve 24 heures au réfrigérateur, pas plus. Le poulet cuit se garde 2 jours au froid, les croûtons 3 jours dans une boîte fermée.",
  pairing:
    "Un chablis, blanc sec aux notes de citron et de pierre, servi à 10 °C ; ou une eau pétillante au citron. Du pain grillé suffit à côté, c’est un plat complet.",
  faq: [
    {
      q: "Que contient la vraie sauce César ?",
      a: "Du jaune d’œuf, du citron, de l’huile, du parmesan, de l’ail et de la sauce Worcestershire. Les anchois entiers sont venus plus tard : au départ, leur goût venait de la Worcestershire, qui en contient. La moutarde aide la sauce à tenir.",
    },
    {
      q: "Peut-on faire la sauce sans œuf cru ?",
      a: "Oui, et il le faut pour les femmes enceintes, les jeunes enfants, les personnes âgées ou immunodéprimées. Partez de 5 cuillerées à soupe de mayonnaise du commerce, puis ajoutez anchois, citron, parmesan et Worcestershire.",
    },
    {
      q: "Par quoi remplacer les anchois ?",
      a: "Par une cuillerée à café de câpres écrasées et un peu plus de parmesan. Le goût change, mais la sauce garde du relief. Notez que la sauce Worcestershire contient elle aussi des anchois.",
    },
    {
      q: "Quelle salade utiliser à la place de la romaine ?",
      a: "De la sucrine, qui lui ressemble en plus petit, ou une batavia ferme. Les salades tendres, comme la laitue ou la mâche, s’affaissent sous la sauce.",
    },
    {
      q: "Peut-on la préparer à l’avance ?",
      a: "Préparez les éléments séparément le matin : feuilles lavées, poulet cuit au froid, croûtons au sec et sauce au réfrigérateur. Mélangez au moment de passer à table.",
    },
  ],
  nutrition: { calories: 550, protein: 35, fat: 37, saturatedFat: 7, carbs: 18, sugar: 2, fiber: 3, sodium: 810 },
  annotations: { hero: "les croûtons se posent à la fin", detail: "sauce, romaine, parmesan : la base" },
  images: {
    heroAlt: "Salade César dans une assiette blanche, avec des tranches de poulet doré, des croûtons et du parmesan",
    detailAlt: "Assiette de romaine, poulet grillé en tranches, moitiés d’œuf dur et fromage râpé, vue de dessus",
    credits: {
      hero: {
        photographer: "Shameel Mukkath",
        url: "https://www.pexels.com/photo/vegetable-salad-with-chicken-strips-5639372/",
      },
      detail: {
        photographer: "Sergei Starostin",
        url: "https://www.pexels.com/photo/delicious-caesar-salad-with-grilled-chicken-28618643/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#A9B54A", onAccent: "#1B1712", ink: "#62692B", tint: "#F5F6E9", deep: "#111207", focus: "50% 50%" },
});
