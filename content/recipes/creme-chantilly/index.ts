import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "creme-chantilly",
  title: "Crème chantilly",
  seoTitle: "Crème chantilly maison : ferme et facile à réussir",
  tagline: "Bien froide, et arrêtée à temps.",
  description:
    "Crème chantilly maison : 40 cl de crème entière bien froide, 40 g de sucre glace, de la vanille. Les repères pour l’arrêter à temps, en 25 minutes.",
  summary:
    "Pour 8 personnes, fouettez 40 cl de crème liquide entière, à 30 % de matière grasse au moins et bien froide, dans un saladier refroidi 15 minutes au congélateur. Ajoutez 40 g de sucre glace et la vanille quand elle commence à épaissir, et arrêtez dès qu’elle forme des pointes fermes. Comptez 25 minutes en tout, dont 10 de travail.",
  intro: [
    "Trois ingrédients et cinq minutes de fouet. La chantilly n’a pas besoin de fixateur ni de siphon, seulement d’une crème assez grasse et vraiment froide.",
    "Presque tous les échecs viennent de l’étiquette. Une crème légère à 12 ou 15 % ne monte pas, quoi qu’on fasse. Prenez de la crème liquide entière, et restez devant le batteur : entre la crème parfaite et le beurre, il y a moins d’une minute.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "crème chantilly",
    "chantilly maison",
    "recette chantilly",
    "crème chantilly ferme",
    "faire monter la crème",
    "chantilly sans siphon",
    "chantilly sucre glace",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 0, rest: 15 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["saladier en métal ou en verre", "batteur électrique ou fouet", "spatule souple"],
  ingredients: [
    {
      items: [
        {
          qty: 40,
          unit: "cl",
          name: "crème liquide entière",
          note: "30 % de matière grasse au moins, très froide",
          step: 1,
        },
        { qty: 40, unit: "g", name: "sucre glace", step: 5 },
        { qty: 1, unit: "cac", name: "extrait de vanille", note: "ou les graines d’une demi-gousse", step: 0.5 },
      ],
    },
  ],
  method: [
    {
      title: "La chantilly",
      steps: [
        {
          title: "Refroidir le matériel",
          text: "Mettez le saladier, les fouets et la crème 15 minutes au congélateur. La crème doit être glacée sans geler : autour de 4 °C.",
          timer: { minutes: 15, label: "Saladier au congélateur" },
        },
        {
          title: "Fouetter doucement",
          text: "Versez la crème dans le saladier froid et fouettez à vitesse moyenne. De petites bulles apparaissent, puis la crème épaissit et le fouet commence à laisser des traces.",
          tip: "Commencer trop vite fait de grosses bulles fragiles : la crème monte plus tôt, mais elle retombe.",
        },
        {
          title: "Sucrer et parfumer",
          text: "Dès que le fouet laisse des traces, ajoutez le sucre glace en pluie et la vanille, sans arrêter le batteur. Passez à une vitesse un peu plus vive.",
        },
        {
          title: "S’arrêter à temps",
          text: "Fouettez jusqu’à ce que la crème forme une pointe qui tient quand on lève le fouet. Pour accompagner un dessert, arrêtez-vous quand la pointe se courbe. Pour pocher, attendez qu’elle reste droite.",
          tip: "Finissez au fouet à main : on sent la résistance venir, et on ne dépasse pas.",
        },
        {
          title: "Servir ou garder froid",
          text: "Servez aussitôt, ou couvrez et gardez au réfrigérateur. Si elle s’est un peu relâchée, donnez-lui quelques coups de fouet avant de servir.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Ce qui la fait tenir",
      text: "Le fouet enferme de l’air dans la crème. Les gouttelettes de gras se heurtent, s’accrochent entre elles et construisent une paroi autour des bulles. En dessous de 30 % de matière grasse, il n’y en a pas assez pour entourer l’air.",
    },
    {
      title: "Pourquoi le froid est indispensable",
      text: "Froid, le gras du lait est en partie solide, et ses gouttelettes se soudent sans fondre ensemble. Au-dessus de 10 °C environ, il ramollit et la mousse s’effondre. Si on fouette trop, les gouttelettes se rassemblent en grains : c’est le début du beurre.",
    },
  ],
  tips: [
    "Lisez l’étiquette : « entière » et 30 % de matière grasse au moins. À 35 %, c’est encore plus facile.",
    "Le sucre glace se dissout aussitôt. Avec du sucre en poudre, ajoutez-le plus tôt.",
    "L’été, posez le saladier dans un bac de glaçons pendant que vous fouettez.",
    "Pour qu’elle tienne quelques heures, remplacez 100 g de crème par autant de mascarpone.",
  ],
  mistakes: [
    "Prendre une crème légère : elle mousse un peu, puis redevient liquide.",
    "Fouetter une crème sortie du placard, même entière : passez-la d’abord une nuit au réfrigérateur.",
    "Quitter le batteur des yeux : la crème grène en quelques secondes.",
    "Poser la chantilly sur un dessert encore tiède : elle fond et coule.",
  ],
  variations: [
    {
      title: "Chantilly au mascarpone",
      text: "Fouettez 30 cl de crème entière avec 100 g de mascarpone et le sucre glace. Plus ferme et plus riche, elle se poche bien et tient une journée au froid.",
    },
    {
      title: "Au chocolat",
      text: "Faites chauffer 40 cl de crème, versez-la sur 120 g de chocolat noir haché, mélangez et laissez une nuit au réfrigérateur. Fouettez le lendemain, sans sucre.",
    },
    {
      title: "Crème fouettée nature",
      text: "Sans sucre ni vanille, elle accompagne une tarte très sucrée, ou une soupe avec un peu de sel et de poivre.",
    },
  ],
  storage:
    "La chantilly se garde 24 heures au réfrigérateur, dans une boîte fermée. Elle rend un peu de liquide au fond : retirez-le et redonnez quelques coups de fouet. Ne la laissez pas plus de 2 heures hors du froid. En petits tas congelés, elle se conserve 1 mois et se pose telle quelle sur un chocolat chaud.",
  faq: [
    {
      q: "Pourquoi ma chantilly ne monte-t-elle pas ?",
      a: "La crème n’est pas assez grasse ou pas assez froide. Vérifiez qu’elle affiche 30 % de matière grasse au moins, puis remettez-la 15 minutes au congélateur avec le saladier et recommencez. Une crème légère ne montera jamais.",
    },
    {
      q: "Peut-on rattraper une chantilly trop fouettée ?",
      a: "Oui, si elle est seulement granuleuse. Ajoutez 2 ou 3 cuillerées à soupe de crème liquide froide et mélangez doucement à la spatule. Si le petit-lait s’est séparé, c’est du beurre sucré : tartinez-le.",
    },
    {
      q: "Quelle est la différence entre chantilly et crème fouettée ?",
      a: "Le sucre. La chantilly est une crème fouettée sucrée, souvent vanillée, faite avec une crème d’au moins 30 % de matière grasse. La crème fouettée peut se servir nature, même en salé.",
    },
    {
      q: "Combien de sucre mettre ?",
      a: "Comptez 10 % du poids de la crème, soit 40 g pour 40 cl. Pour accompagner un dessert déjà très sucré, la moitié suffit.",
    },
    {
      q: "Peut-on la préparer à l’avance ?",
      a: "Oui, quelques heures, au réfrigérateur et bien couverte. Au-delà, choisissez la version au mascarpone, qui se tient mieux.",
    },
    {
      q: "Peut-on faire une chantilly sans batteur ?",
      a: "Oui. Avec un fouet à main et un saladier glacé, comptez 5 à 8 minutes d’efforts pour 40 cl. Une crème à 35 % monte plus vite.",
    },
  ],
  nutrition: { calories: 165, protein: 1, fat: 15, saturatedFat: 10, carbs: 6, sugar: 6, fiber: 0, sodium: 20 },
  annotations: { hero: "la pointe tient, on s’arrête", detail: "une crème entière, sinon rien" },
  images: {
    heroAlt:
      "Crème chantilly ferme dans un saladier en verre, avec les fouets d’un batteur couverts de crème au-dessus",
    detailAlt: "Un fouet à main posé dans un saladier de crème chantilly montée en vagues souples",
    credits: {
      hero: {
        photographer: "Katerina Holmes",
        url: "https://www.pexels.com/photo/composition-on-bowl-with-delicious-whipped-cream-near-mixer-5908003/",
      },
      detail: { photographer: "Nadezhda Moryak", url: "https://www.pexels.com/photo/mixing-heavy-cream-6641182/" },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#8FA9C4", onAccent: "#1B1712", ink: "#566576", tint: "#F2F5F8", deep: "#0E1114", focus: "60% 50%" },
});
