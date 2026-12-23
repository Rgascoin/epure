import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pates-au-saumon",
  title: "Pâtes au saumon fumé",
  seoTitle: "Pâtes au saumon fumé et à la crème, en 20 minutes",
  tagline: "Le saumon ne voit pas le feu.",
  description:
    "Pâtes au saumon fumé pour 4 : 400 g de penne, 200 g de saumon, une crème rosée à la tomate et au citron. La sauce se fait pendant la cuisson, en 20 minutes.",
  summary:
    "Pour 4 personnes, faites cuire 400 g de penne pendant qu’une échalote fond au beurre. Ajoutez 2 cuillerées à soupe de concentré de tomate et 250 ml de crème, laissez frémir 3 minutes, puis enrobez les pâtes. Posez 200 g de saumon fumé hors du feu : cuit, il devient sec et trop salé. L’ensemble prend 20 minutes.",
  intro: [
    "De la crème, un peu de concentré de tomate pour la couleur et l’acidité, un trait de citron : la sauce est prête avant les pâtes. Le saumon fumé arrive en dernier, dans l’assiette.",
    "C’est le détail qui change tout. Bouilli dans la crème, le saumon pâlit, durcit et sale la sauce. Posé dessus, il tiédit à peine et garde son moelleux.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "pâtes au saumon fumé",
    "pâtes au saumon",
    "pâtes saumon crème",
    "penne au saumon fumé",
    "pâtes saumon citron",
    "recette pâtes saumon rapide",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 15 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["grande casserole de 4 à 5 l", "sauteuse de 28 cm", "passoire"],
  ingredients: [
    {
      items: [
        { qty: 400, unit: "g", name: "penne", step: 25 },
        { qty: 200, unit: "g", name: "saumon fumé", note: "en tranches", step: 25 },
        { qty: 250, unit: "ml", name: "crème liquide entière", step: 25 },
        { qty: 1, name: "échalote", plural: "échalotes", step: 1 },
        { qty: 2, unit: "cas", name: "concentré de tomate", step: 1 },
        { qty: 20, unit: "g", name: "beurre", step: 5 },
        { qty: 0.5, name: "citron non traité", plural: "citrons non traités", step: 0.5 },
        { qty: 8, unit: "feuille", name: "basilic", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
        { qty: 30, unit: "g", name: "gros sel", note: "pour l’eau des pâtes", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "Les pâtes et la sauce",
      steps: [
        {
          title: "Préparer la garniture",
          text: "Portez {=4 l} d’eau à ébullition. Hachez finement l’échalote. Coupez le saumon en larges lanières et remettez-le au frais. Râpez le zeste du demi-citron, puis pressez-le.",
        },
        {
          title: "Cuire les pâtes",
          text: "Salez l’eau avec {=30 g} de gros sel et plongez les penne. Retirez-les une minute avant la fin indiquée, soit 10 minutes environ. Prélevez {150 ml} d’eau de cuisson.",
          timer: { minutes: 10, label: "Penne al dente" },
        },
        {
          title: "Fondre l’échalote",
          text: "Pendant ce temps, faites fondre le beurre à feu doux dans la sauteuse. Ajoutez l’échalote et laissez-la 3 minutes, sans coloration. Incorporez le concentré de tomate et remuez une minute, soit 4 minutes en tout.",
          timer: { minutes: 4, label: "Échalote et tomate" },
        },
        {
          title: "Faire la crème",
          text: "Versez {250 ml} de crème, mélangez et laissez frémir 3 minutes à feu doux. Elle prend une teinte rosée et nappe la cuillère. Poivrez, ne salez pas encore.",
          timer: { minutes: 3, label: "La crème réduit" },
        },
      ],
    },
    {
      title: "L’assemblage",
      steps: [
        {
          title: "Enrober les pâtes",
          text: "Ajoutez les penne égouttées et un peu d’eau de cuisson. Remuez une minute à feu moyen, jusqu’à ce que la sauce s’accroche aux pâtes.",
          timer: { minutes: 1, label: "Pâtes dans la sauce" },
        },
        {
          title: "Poser le saumon",
          text: "Coupez le feu. Ajoutez le zeste et {1 cuillerée à soupe} de jus de citron, goûtez, salez si besoin. Répartissez dans les assiettes, posez le saumon dessus et finissez avec le basilic.",
          tip: "Pour le mêler aux pâtes, ajoutez-le hors du feu et servez aussitôt.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi ne pas cuire le saumon fumé",
      text: "Il est déjà salé et a perdu de l’eau au fumage. Chauffé, ses protéines se resserrent et chassent ce qui en reste : la chair devient sèche, pâle et bien plus salée au goût.",
    },
    {
      title: "Une crème qui supporte le citron",
      text: "La crème entière contient 30 % de matière grasse et peu de protéines : elle supporte un peu d’acide sans trancher. Une crème allégée ferait des grains. On ajoute quand même le citron hors du feu.",
    },
  ],
  tips: [
    "Sortez le saumon au dernier moment, il se coupe mieux bien froid.",
    "Prenez de la crème entière, à 30 % : une crème allégée tranche avec le citron.",
    "Goûtez avant de saler, le saumon en apporte beaucoup.",
    "Des chutes de saumon fumé, moins chères, conviennent très bien ici.",
  ],
  mistakes: [
    "Faire bouillir le saumon dans la crème : il durcit et sale la sauce. Posez-le hors du feu.",
    "Laisser réduire la crème trop longtemps : elle colle et devient lourde. Trois minutes suffisent.",
    "Jeter toute l’eau de cuisson : c’est elle qui détend la sauce si elle épaissit.",
  ],
  variations: [
    {
      title: "Avec du saumon frais",
      text: "Coupez 400 g de saumon frais en cubes de 2 cm et pochez-les 4 minutes dans la crème frémissante, jusqu’à ce qu’ils soient opaques. Salez davantage.",
    },
    {
      title: "Aux épinards",
      text: "Faites tomber 200 g de jeunes pousses d’épinards avec l’échalote avant de verser la crème.",
    },
    {
      title: "À l’aneth",
      text: "Supprimez le concentré de tomate et remplacez le basilic par de l’aneth ciselé, pour une sauce blanche plus classique.",
    },
  ],
  storage:
    "Un jour au réfrigérateur, dans une boîte fermée. Réchauffez à feu doux avec un peu de lait, jusqu’à ce que le plat soit bien chaud ; le saumon sera plus sec. Mieux vaut garder les pâtes et le saumon séparés.",
  pairing:
    "Un chardonnay de Bourgogne, blanc aux notes de fruits blancs et de beurre frais, servi à 11 °C ; ou une eau pétillante au concombre. Une salade de roquette au citron accompagne bien.",
  faq: [
    {
      q: "Faut-il cuire le saumon fumé avec les pâtes ?",
      a: "Non. Ajoutez-le hors du feu, ou posez-le directement dans l’assiette. La chaleur des pâtes suffit à le tiédir. Cuit dans la crème, il devient sec et très salé.",
    },
    {
      q: "Peut-on en manger enceinte ?",
      a: "Pas avec du saumon fumé tel quel : il peut contenir la bactérie Listeria. Les femmes enceintes, les personnes âgées et les personnes immunodéprimées l’évitent. Préparez plutôt la version au saumon frais, bien cuit à cœur.",
    },
    {
      q: "Quelles pâtes choisir ?",
      a: "Des penne, des farfalle ou des tagliatelles. La crème s’accroche aux formes striées ou larges. Les spaghetti fonctionnent, mais la sauce glisse un peu.",
    },
    {
      q: "Comment remplacer la crème ?",
      a: "Par 200 g de ricotta détendue avec 100 ml d’eau de cuisson, ajoutée hors du feu. La sauce est plus légère, un peu moins lisse.",
    },
  ],
  nutrition: { calories: 680, protein: 26, fat: 30, saturatedFat: 17, carbs: 75, sugar: 7, fiber: 4, sodium: 950 },
  annotations: { hero: "le saumon se pose hors du feu", detail: "la crème s’accroche aux stries" },
  images: {
    heroAlt: "Assiette creuse noire de penne à la crème rosée, couvertes de tranches de saumon fumé et de basilic",
    detailAlt: "Rigatoni à la crème avec des morceaux de saumon et des herbes, dans une assiette blanche",
    credits: {
      hero: {
        photographer: "Adriano Bragi",
        url: "https://www.pexels.com/photo/creamy-penne-pasta-with-smoked-salmon-31779534/",
      },
      detail: {
        photographer: "Benoît Prieur",
        url: "https://commons.wikimedia.org/wiki/File:Le_Mixt_Beynost_-_p%C3%A2tes_au_saumon.JPG",
        source: "Wikimedia Commons",
        license: "CC0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#EE8A66", onAccent: "#1B1712", ink: "#94563F", tint: "#FDF1ED", deep: "#180E0A", focus: "50% 50%" },
});
