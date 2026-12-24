import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "brioche",
  title: "Brioche maison",
  seoTitle: "Brioche maison moelleuse : la recette pas à pas",
  tagline: "Beaucoup de beurre, encore plus de patience.",
  description:
    "Brioche maison pur beurre : 250 g de farine, 3 œufs, 125 g de beurre. Le pétrissage, le repos au froid et la cuisson, étape par étape, en 6 h 05.",
  summary:
    "Pour 8 tranches, pétrissez 250 g de farine T45 avec 3 œufs froids, 30 g de sucre, 5 g de sel et 10 g de levure fraîche, puis incorporez 125 g de beurre. Laissez lever 1 heure, refroidissez 2 heures, façonnez 3 boules et attendez encore 2 heures. Cuisez 30 minutes à 180 °C. Comptez 6 h 05 en tout, dont 35 minutes de travail.",
  intro: [
    "Deux fois moins de beurre que de farine, des œufs à la place de l’eau : voilà une vraie brioche, celle qui se tient en tranches et s’effiloche quand on tire dessus. On la cuit ici en moule, en trois boules côte à côte.",
    "Il faut un robot, ou de bons bras. La pâte colle longtemps, puis se décolle d’un coup : c’est le moment qu’on attend. Le passage au froid n’est pas facultatif non plus, sans lui le beurre fond et la pâte ne se façonne pas.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "brioche maison",
    "recette brioche",
    "brioche moelleuse",
    "brioche pur beurre",
    "brioche nanterre",
    "brioche au robot",
    "brioche filante",
  ],
  diet: ["vegetarian"],
  servings: 8,
  servingsLabel: { one: "tranche", other: "tranches" },
  times: { prep: 35, cook: 30, rest: 300 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["robot avec crochet", "moule à cake de 24 cm", "pinceau", "grille"],
  ingredients: [
    {
      title: "La pâte",
      items: [
        { qty: 250, unit: "g", name: "farine T45", note: "ou farine de gruau", step: 10 },
        { qty: 30, unit: "g", name: "sucre en poudre", step: 5 },
        { qty: 5, unit: "g", name: "sel fin", step: 1 },
        { qty: 10, unit: "g", name: "levure de boulanger fraîche", note: "ou {4 g} de levure sèche", step: 1 },
        { qty: 3, name: "œuf", plural: "œufs", note: "froids, environ {150 g} sans la coquille", step: 1 },
        { qty: 125, unit: "g", name: "beurre doux", note: "souple mais frais, en dés", step: 5 },
      ],
    },
    {
      title: "La dorure",
      items: [
        { qty: 1, name: "jaune d’œuf", plural: "jaunes d’œufs", step: 1, fixed: true },
        { qty: 1, unit: "cas", name: "lait", step: 1, fixed: true },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Pétrir sans le beurre",
          text: "Mettez la farine, le sucre et le sel dans le bol, puis la levure émiettée d’un autre côté. Ajoutez les œufs et pétrissez 10 minutes à petite vitesse. La pâte est ferme, puis devient lisse et commence à se décoller du bol.",
          timer: { minutes: 10, label: "Pétrissage sans beurre" },
        },
        {
          title: "Incorporer le beurre",
          text: "Ajoutez le beurre en quatre fois, en attendant que chaque part ait disparu. Pétrissez encore 10 minutes à vitesse moyenne, jusqu’à ce que la pâte brille, claque contre le bol et s’en détache.",
          timer: { minutes: 10, label: "Pétrissage avec le beurre" },
          tip: "Elle s’étire en un voile fin sans se déchirer ? Elle est prête. Si elle chauffe, mettez le bol un moment au réfrigérateur.",
        },
        {
          title: "Première levée",
          text: "Rassemblez la pâte en boule dans un saladier, couvrez et laissez lever 1 heure à température ambiante. Elle gonfle nettement, presque du double.",
          timer: { minutes: 60, label: "Première levée" },
        },
        {
          title: "Refroidir la pâte",
          text: "Appuyez sur la pâte pour chasser le gaz, reformez la boule, filmez et mettez au réfrigérateur 2 heures. Elle doit être ferme et froide au toucher.",
          timer: { minutes: 120, label: "Pâte au froid" },
          tip: "Elle peut y passer la nuit : la brioche se cuit alors le lendemain matin, et elle a plus de goût.",
        },
      ],
    },
    {
      title: "Le façonnage et la cuisson",
      steps: [
        {
          title: "Façonner trois boules",
          text: "Beurrez le moule. Divisez la pâte en 3 morceaux égaux, repliez les bords de chacun vers le centre et roulez-les sous la main pour les tendre. Rangez les boules côte à côte dans le moule, plis dessous.",
        },
        {
          title: "Seconde levée",
          text: "Couvrez sans serrer et laissez lever 2 heures dans une pièce à 24 °C environ. Les boules se touchent et arrivent presque en haut du moule. Vingt minutes avant la fin, préchauffez le four à 180 °C, chaleur statique.",
          timer: { minutes: 120, label: "Seconde levée" },
          tip: "Pas de four à 40 °C pour aller plus vite : le beurre fondrait et la brioche serait grasse.",
        },
        {
          title: "Dorer au pinceau",
          text: "Mélangez le jaune et le lait, puis passez-les au pinceau sur les boules, sans appuyer et sans en laisser couler contre le moule.",
        },
        {
          title: "Cuire la brioche",
          text: "Enfournez dans le tiers inférieur du four pour 30 minutes. La brioche est brune et brillante, et une lame plantée au centre ressort sèche. Si elle colore trop vite, couvrez-la d’une feuille de papier cuisson.",
          timer: { minutes: 30, label: "Cuisson de la brioche" },
        },
        {
          title: "Démouler sans attendre",
          text: "Laissez la brioche 5 minutes dans son moule, puis démoulez-la sur une grille. Attendez qu’elle soit tiède pour la couper, ou déchirez-la à la main.",
          timer: { minutes: 5, label: "Repos dans le moule" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le beurre vient en dernier",
      text: "Le gras enrobe les protéines de la farine et les empêche de s’accrocher entre elles. On construit donc d’abord le réseau de gluten avec les œufs, puis on y glisse le beurre. Dans l’autre sens, la pâte reste molle et la brioche est friable.",
    },
    {
      title: "Ce que le froid apporte",
      text: "Au réfrigérateur, le beurre durcit et la pâte devient facile à façonner. La levure ralentit sans s’arrêter, et elle continue à produire des arômes. C’est pour cela qu’une nuit au froid donne une brioche plus parfumée.",
    },
  ],
  tips: [
    "Prenez des œufs froids : le pétrissage chauffe la pâte, et elle ne doit pas dépasser 25 °C.",
    "Une farine riche en protéines, T45 de gruau par exemple, donne une mie qui file.",
    "Pesez les trois morceaux de pâte pour que les boules lèvent ensemble.",
    "Un thermomètre aide à juger : la brioche est cuite vers 90 °C à cœur.",
  ],
  mistakes: [
    "Ajouter de la farine parce que la pâte colle : la brioche sera sèche. Continuez à pétrir, elle finit par se décoller.",
    "Mettre un beurre fondu : la pâte devient huileuse et lève mal.",
    "Façonner sans passer par le froid : la pâte colle aux mains et les boules s’affaissent.",
    "Enfourner trop tôt : la brioche se déchire sur le côté et reste compacte.",
  ],
  variations: [
    {
      title: "Brioche tressée",
      text: "Divisez la pâte froide en trois boudins de 30 cm, tressez-les et laissez lever 2 heures sur une plaque ou dans le moule. La cuisson est un peu plus courte sur plaque : 25 minutes.",
    },
    {
      title: "Aux pépites de chocolat",
      text: "Ajoutez 80 g de pépites très froides à la fin du pétrissage, à petite vitesse, juste le temps de les répartir.",
    },
    {
      title: "À la fleur d’oranger",
      text: "Ajoutez une cuillerée à soupe d’eau de fleur d’oranger avec les œufs, et 10 g de farine pour compenser.",
    },
    {
      title: "Moins riche",
      text: "Réduisez le beurre à 80 g. La brioche est plus légère et plus proche d’un pain au lait, mais elle rassit plus vite.",
    },
  ],
  storage:
    "Bien enfermée, la brioche se garde 2 à 3 jours à température ambiante. Dès le lendemain, elle est meilleure toastée. Elle se congèle 1 mois, entière ou en tranches. Rassie, elle fait un excellent pain perdu.",
  pairing:
    "Un chocolat chaud, un café au lait ou un thé noir au petit-déjeuner ; un verre de lait froid pour les enfants.",
  faq: [
    {
      q: "Peut-on faire une brioche sans robot ?",
      a: "Oui, mais comptez 25 à 30 minutes de pétrissage. Étirez la pâte et rabattez-la sur le plan de travail, sans ajouter de farine. Si le beurre commence à fondre, mettez-la 15 minutes au réfrigérateur et reprenez.",
    },
    {
      q: "Pourquoi ma brioche est-elle compacte ?",
      a: "Elle n’a pas assez levé, ou le gluten n’était pas assez développé. Attendez que les boules arrivent presque en haut du moule, même s’il faut 3 heures dans une pièce fraîche.",
    },
    {
      q: "Pourquoi ma brioche est-elle sèche ?",
      a: "Elle a trop cuit, ou la pâte a reçu de la farine en trop. Sortez-la quand elle atteint 90 °C à cœur, et emballez-la dès qu’elle est froide.",
    },
    {
      q: "Comment obtenir une mie filante ?",
      a: "Pétrissez jusqu’à ce que la pâte s’étire en voile, avec une farine riche en protéines, et façonnez des boules bien tendues. Une pâte peu pétrie donne une mie de gâteau.",
    },
    {
      q: "Peut-on préparer la brioche la veille ?",
      a: "Oui. Laissez la pâte au réfrigérateur toute la nuit après la première levée. Le matin, façonnez-la froide et comptez 2 heures à 2 h 30 pour la seconde levée.",
    },
  ],
  nutrition: { calories: 275, protein: 6, fat: 16, saturatedFat: 9, carbs: 26, sugar: 4, fiber: 1, sodium: 270 },
  annotations: { hero: "trois boules, bien serrées", detail: "tressée, c’est la même pâte" },
  images: {
    heroAlt: "Brioche maison en trois boules dorées, sortie du moule et posée sur une planche en bois",
    detailAlt: "Brioche maison tressée, brune et brillante, vue de dessus sur un plan en marbre clair",
    credits: {
      hero: {
        photographer: "Cats Coming",
        url: "https://www.pexels.com/photo/loaf-of-bread-on-brown-flat-board-7568494/",
      },
      detail: { photographer: "Ilaria M", url: "https://www.pexels.com/photo/a-loaf-of-bread-7884507/" },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#C97B2B", onAccent: "#1B1712", ink: "#91591F", tint: "#F9EFE6", deep: "#140C04", focus: "52% 50%" },
});
