import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "frittata-aux-courgettes",
  title: "Frittata aux courgettes",
  seoTitle: "Frittata aux courgettes, moelleuse, en 30 minutes",
  tagline: "Une grande omelette qu’on ne plie pas.",
  description:
    "Frittata aux courgettes pour 4 : 8 œufs, 600 g de courgettes dorées et un peu d’emmental, cuits à la poêle puis sous le gril. Prête en 30 minutes.",
  summary:
    "Pour 4 personnes, faites dorer 600 g de courgettes en rondelles avec un oignon, versez dessus 8 œufs battus avec 60 g d’emmental, laissez prendre 6 minutes à feu doux, puis terminez 3 minutes sous le gril. La frittata est cuite quand le centre ne tremble plus. Comptez 30 minutes, et servez-la chaude ou tiède avec une salade.",
  intro: [
    "La frittata est l’omelette italienne : épaisse, cuite doucement, jamais pliée. On la coupe en parts comme une tarte et elle est aussi bonne tiède.",
    "Les courgettes passent d’abord à la poêle pour perdre leur eau et dorer. Sans cette étape, elles la rendent dans les œufs et le centre reste mouillé.",
  ],
  category: "Plat",
  cuisine: "Italienne",
  keywords: [
    "frittata aux courgettes",
    "frittata",
    "omelette aux courgettes",
    "recette frittata italienne",
    "courgettes et œufs",
    "dîner rapide végétarien",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 20 },
  difficulty: "Facile",
  cost: "€",
  season: ["Printemps", "Été"],
  tags: ["ete", "pique-nique"],
  equipment: ["poêle de 26 cm allant au four", "saladier et fouet", "spatule souple"],
  ingredients: [
    {
      items: [
        { qty: 8, name: "œuf", plural: "œufs", step: 1 },
        { qty: 600, unit: "g", name: "courgettes", note: "3 moyennes", step: 25 },
        { qty: 1, name: "oignon", plural: "oignons", step: 1 },
        { qty: 60, unit: "g", name: "emmental râpé", step: 10 },
        { qty: 3, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 8, unit: "feuille", name: "basilic", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Les courgettes et les œufs",
      steps: [
        {
          title: "Couper les légumes",
          text: "Lavez les courgettes et coupez-les en rondelles de 4 à 5 mm, sans les peler. Émincez finement l’oignon.",
        },
        {
          title: "Dorer les courgettes",
          text: "Chauffez {2 cuillerées à soupe} d’huile à feu assez vif. Faites sauter les courgettes et l’oignon avec la moitié du sel, 10 minutes. L’eau doit s’être évaporée et les rondelles avoir pris de la couleur.",
          timer: { minutes: 10, label: "Courgettes dorées" },
          tip: "Remuez peu : elles dorent quand elles restent en contact avec la poêle.",
        },
        {
          title: "Battre les œufs",
          text: "Pendant ce temps, battez les œufs avec l’emmental, le reste du sel et le poivre, juste assez pour mêler blancs et jaunes. Ajoutez le basilic ciselé. Allumez le gril du four, grille au tiers supérieur.",
        },
      ],
    },
    {
      title: "La cuisson",
      steps: [
        {
          title: "Verser et remuer",
          text: "Baissez à feu moyen-doux, ajoutez le reste d’huile sur les bords, puis versez les œufs. Ramenez doucement les bords vers le centre pendant une minute, puis n’y touchez plus.",
          timer: { minutes: 1, label: "Bords vers le centre" },
        },
        {
          title: "Laisser prendre",
          text: "Laissez cuire 6 minutes à feu doux. Les bords sont fermes et se détachent, le dessus reste encore coulant au centre.",
          timer: { minutes: 6, label: "La frittata prend" },
        },
        {
          title: "Finir sous le gril",
          text: "Glissez la poêle sous le gril 2 à 3 minutes, sans quitter le four des yeux. Le dessus gonfle, dore, et le centre ne tremble plus quand on secoue la poêle.",
          timer: { minutes: 3, label: "Passage sous le gril" },
          tip: "Le manche sort brûlant : posez un torchon dessus dès la sortie du four.",
        },
        {
          title: "Reposer et couper",
          text: "Attendez 3 minutes, décollez les bords à la spatule et faites glisser la frittata sur une planche. Coupez en parts.",
          timer: { minutes: 3, label: "Repos hors du four" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi un feu doux",
      text: "Les œufs prennent entre 62 et 80 °C. Chauffés lentement, ils forment un réseau souple qui garde l’eau. Un feu vif serre les protéines, qui relâchent leur eau : la frittata devient sèche et caoutchouteuse.",
    },
    {
      title: "L’eau des courgettes",
      text: "Une courgette contient environ 95 % d’eau. En dorant à découvert, elle en perd une bonne part, et ses sucres colorent. Ce qui part en vapeur ne détrempera pas les œufs.",
    },
  ],
  tips: [
    "Choisissez des courgettes petites et fermes : elles ont moins de graines et moins d’eau.",
    "Sans poêle allant au four, retournez la frittata avec une grande assiette, puis cuisez l’autre côté 3 minutes.",
    "Sortez-la dès que le centre est pris : elle continue de cuire pendant le repos.",
    "Elle se transporte bien froide, coupée en carrés, dans une boîte au frais.",
  ],
  mistakes: [
    "Verser les œufs sur des courgettes encore mouillées : le fond reste détrempé. Attendez qu’elles soient dorées.",
    "Garder un feu vif : le dessous brûle avant que le dessus prenne.",
    "Battre les œufs jusqu’à la mousse : la frittata gonfle puis retombe. Quelques coups de fouet suffisent.",
    "Oublier le manche brûlant à la sortie du gril : couvrez-le d’un torchon.",
  ],
  variations: [
    {
      title: "Avec du fromage frais",
      text: "Remplacez l’emmental par 100 g de feta émiettée ou de chèvre frais, posés en morceaux au moment de passer sous le gril. Salez moins avec la feta.",
    },
    {
      title: "Avec des pommes de terre",
      text: "Ajoutez 300 g de pommes de terre cuites en rondelles aux courgettes, pour les 5 dernières minutes. Le plat devient plus nourrissant.",
    },
    {
      title: "En hiver",
      text: "Remplacez les courgettes par 400 g de poireaux émincés, fondus 12 minutes à feu moyen.",
    },
  ],
  storage:
    "2 jours au réfrigérateur, filmée ou en boîte. Elle se mange froide, ou réchauffée 5 minutes au four à 150 °C, jusqu’à être bien chaude. Ne la laissez pas plus de 2 heures à température ambiante.",
  pairing:
    "Un vermentino de Corse, blanc aux arômes d’agrumes et d’herbes, servi à 10 °C ; ou une eau pétillante au citron. À côté, une salade de tomates et du pain grillé.",
  faq: [
    {
      q: "Quelle différence entre une frittata et une omelette ?",
      a: "La frittata est épaisse, cuite doucement avec sa garniture dans les œufs, et finie sous le gril ou retournée. L’omelette française cuit vite, à feu plus vif, et se roule ou se plie en restant baveuse.",
    },
    {
      q: "Peut-on faire une frittata sans four ?",
      a: "Oui. Couvrez la poêle et cuisez 10 minutes à feu très doux, puis retournez la frittata à l’aide d’une grande assiette et laissez 3 minutes sur l’autre face.",
    },
    {
      q: "Comment savoir si la frittata est cuite ?",
      a: "Secouez la poêle : le centre ne doit plus trembler. La lame d’un couteau plantée au milieu ressort humide, mais sans œuf liquide.",
    },
    {
      q: "Faut-il faire dégorger les courgettes au sel ?",
      a: "Non. La cuisson à découvert pendant 10 minutes évapore leur eau, et elle donne plus de goût. Le dégorgement sert surtout quand les courgettes entrent crues dans une préparation.",
    },
    {
      q: "Convient-elle aux femmes enceintes ?",
      a: "Oui, si elle est cuite à cœur : le centre doit être complètement pris, sans œuf liquide. L’emmental est une pâte pressée cuite, il ne pose pas de problème. Gardez les restes au froid et mangez-les dans les 2 jours.",
    },
  ],
  nutrition: { calories: 315, protein: 20, fat: 23, saturatedFat: 7, carbs: 6, sugar: 5, fiber: 2, sodium: 580 },
  annotations: { hero: "les courgettes ont doré avant les œufs", detail: "rondelles régulières, de 4 à 5 mm" },
  images: {
    heroAlt:
      "Frittata aux courgettes vue de dessus dans sa poêle, dorée, avec des morceaux de courgette pris dans l’œuf",
    detailAlt: "Courgette coupée en rondelles sur une planche à découper",
    credits: {
      hero: {
        photographer: "Benoît Prieur",
        url: "https://commons.wikimedia.org/w/index.php?curid=93112544",
        source: "Wikimedia Commons",
        license: "CC0",
      },
      detail: {
        photographer: "Mateusz Feliksik",
        url: "https://www.pexels.com/photo/close-up-shot-of-sliced-zucchini-13422450/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#A9B23C", onAccent: "#1B1712", ink: "#626723", tint: "#F5F6E8", deep: "#111206", focus: "50% 50%" },
});
