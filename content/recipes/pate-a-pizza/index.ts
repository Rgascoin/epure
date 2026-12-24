import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pate-a-pizza",
  title: "Pâte à pizza",
  seoTitle: "Pâte à pizza maison rapide, à faire le jour même",
  tagline: "Commencée à 17 heures, mangée le soir.",
  description:
    "Pâte à pizza maison du jour même : 500 g de farine, 320 ml d’eau, 5 g de levure sèche. Quatre pizzas souples et dorées, en 3 h 05 repos compris.",
  summary:
    "Pour 4 personnes, soit 4 pizzas de 28 cm, mélangez 500 g de farine, 320 ml d’eau tiède, 5 g de levure sèche, 10 g de sel et 2 cuillerées à soupe d’huile d’olive. Pétrissez 10 minutes, laissez lever 1 h 30, formez 4 boules et attendez encore 20 minutes. Chaque pizza cuit 8 à 10 minutes à 250 °C. Comptez 3 h 05 en tout, avec la cuisson des 4 pizzas.",
  intro: [
    "La meilleure pâte à pizza passe une nuit au froid, et c’est ce qu’on fait pour la pizza margherita. Mais quand l’envie arrive dans l’après-midi, cette version suffit : un peu plus de levure, une levée à température ambiante, et on dîne le soir même.",
    "Elle a un peu moins de goût, et elle est aussi facile à étaler, à une condition : la laisser se détendre une fois en boules. Une pâte qui se rétracte sous les doigts n’est pas ratée, elle demande dix minutes de plus.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "pâte à pizza",
    "pâte à pizza maison",
    "recette pâte à pizza",
    "pâte à pizza rapide",
    "pâte à pizza levure sèche",
    "pâte à pizza sans robot",
    "pâte à pizza italienne",
  ],
  diet: ["vegan", "vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 35, cook: 40, rest: 110 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["saladier", "balance", "plaque épaisse ou pierre à pizza", "papier cuisson"],
  ingredients: [
    {
      items: [
        { qty: 320, unit: "ml", name: "eau", note: "tiède, 30 °C au plus", step: 10 },
        { qty: 5, unit: "g", name: "levure de boulanger sèche", note: "ou {15 g} de levure fraîche", step: 1 },
        { qty: 500, unit: "g", name: "farine", note: "type 00 pour pizza, ou T55", step: 10 },
        { qty: 10, unit: "g", name: "sel fin", step: 1 },
        { qty: 2, unit: "cas", name: "huile d’olive", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Délayer la levure",
          text: "Versez l’eau tiède dans le saladier, ajoutez la levure et la moitié de la farine. Mélangez à la cuillère jusqu’à obtenir une pâte à crêpes épaisse.",
          tip: "L’eau doit sembler à peine tiède au doigt. Au-delà de 45 °C, elle abîme la levure.",
        },
        {
          title: "Pétrir dix minutes",
          text: "Ajoutez le sel, l’huile et le reste de la farine. Mélangez, puis pétrissez 10 minutes sur le plan de travail : poussez la pâte avec la paume, repliez, tournez. Elle doit devenir lisse et souple, un peu collante.",
          timer: { minutes: 10, label: "Pétrissage" },
          tip: "Au robot, comptez 7 minutes au crochet, à petite vitesse.",
        },
        {
          title: "Laisser lever",
          text: "Mettez la pâte en boule dans un saladier huilé et couvrez. Laissez lever 1 h 30 dans une pièce à 22 °C environ, jusqu’à ce qu’elle double de volume.",
          timer: { minutes: 90, label: "Première levée" },
        },
      ],
    },
    {
      title: "Les pizzas",
      steps: [
        {
          title: "Chauffer le four",
          text: "Quand la pâte a presque doublé, posez une plaque retournée au tiers supérieur du four. Préchauffez à 250 °C, ou au maximum de votre four, en chaleur statique, pendant 30 minutes : la plaque doit être brûlante.",
          timer: { minutes: 30, label: "Préchauffage de la plaque" },
        },
        {
          title: "Former les boules",
          text: "Divisez la pâte en {4 morceaux} d’environ {=210 g}. Repliez les bords vers le centre, retournez et roulez sous la main pour tendre le dessus. Couvrez et laissez détendre 20 minutes.",
          timer: { minutes: 20, label: "Repos des boules" },
        },
        {
          title: "Étaler à la main",
          text: "Farinez une boule et posez-la sur du papier cuisson. Appuyez du bout des doigts en partant du centre, sans toucher au bord, puis étirez doucement jusqu’à 28 cm.",
          tip: "Si elle se rétracte, passez à la suivante et revenez-y ensuite.",
        },
        {
          title: "Garnir et cuire",
          text: "Garnissez légèrement, puis glissez la pizza et son papier sur la plaque chaude. Cuisez 8 à 10 minutes, jusqu’à ce que le bord soit gonflé et taché de brun. Enchaînez avec les suivantes.",
          timer: { minutes: 10, label: "Cuisson d’une pizza" },
          tip: "Vérifiez la température maximale indiquée sur votre papier cuisson, et ne le laissez pas dépasser de la plaque.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi pétrir, puis attendre",
      text: "Mouillées et travaillées, les protéines de la farine s’assemblent en un réseau élastique, le gluten, qui retient le gaz de la levure. Juste après le pétrissage, ce réseau est tendu comme un ressort. Le repos le relâche, et la pâte s’étale sans revenir.",
    },
    {
      title: "Le goût vient du temps",
      text: "La levure et les enzymes de la farine produisent peu à peu des arômes et des sucres, qui colorent la croûte. En deux heures, il y en a moins qu’en deux jours. On compense avec un four très chaud, qui dore la pâte avant de la dessécher.",
    },
  ],
  tips: [
    "Pesez l’eau et la farine : 20 ml de trop changent une pâte souple en pâte collante.",
    "Huilez vos mains plutôt que d’ajouter de la farine quand la pâte colle.",
    "Deux ou trois garnitures suffisent. Trop chargée, la pizza reste molle au centre.",
    "Égouttez la mozzarella 30 minutes avant de l’utiliser : son eau détrempe la pâte.",
  ],
  mistakes: [
    "Utiliser le rouleau : il chasse le gaz et le bord ne gonfle plus. Les doigts suffisent.",
    "Ajouter de la farine jusqu’à ce que la pâte ne colle plus du tout : elle devient sèche et dure à étaler.",
    "Cuire à 200 °C : la pâte sèche avant de dorer. Mettez le four au maximum.",
    "Étaler toutes les pizzas à l’avance : elles collent. Étalez la suivante pendant que la première cuit.",
  ],
  variations: [
    {
      title: "La nuit au réfrigérateur",
      text: "Réduisez la levure sèche à 2 g, laissez lever 1 heure, puis gardez la pâte 24 heures au réfrigérateur. Sortez-la 2 heures avant de l’étaler. Le goût est nettement meilleur.",
    },
    {
      title: "À la semi-complète",
      text: "Remplacez 150 g de farine par de la farine T110 et ajoutez 15 ml d’eau. La pâte lève un peu moins et a plus de goût.",
    },
    {
      title: "En grande pizza sur plaque",
      text: "Étalez toute la pâte sur une plaque huilée de 30 × 40 cm, laissez-la gonfler 30 minutes, garnissez et cuisez 18 à 20 minutes à 230 °C.",
    },
  ],
  storage:
    "Après la première levée, la pâte se garde 24 heures au réfrigérateur dans une boîte huilée. En boules, elle se congèle 1 mois : décongelez-la une nuit au réfrigérateur, puis laissez-la 2 heures à température ambiante avant de l’étaler.",
  faq: [
    {
      q: "Quelle farine choisir pour une pâte à pizza ?",
      a: "Une farine italienne type 00 pour pizza, ou une T55 ordinaire. Regardez le taux de protéines : autour de 11 à 12 %, la pâte s’étire bien sans se déchirer. Une farine à gâteaux, plus faible, donne une pâte cassante.",
    },
    {
      q: "Pourquoi ma pâte ne lève-t-elle pas ?",
      a: "La levure est périmée, l’eau était trop chaude, ou la pièce est froide. À 18 °C, il faut parfois 2 h 30 au lieu de 1 h 30. Fiez-vous au volume : la pâte doit doubler.",
    },
    {
      q: "Peut-on faire une pâte à pizza sans levure ?",
      a: "Oui, avec 10 g de levure chimique, mais ce n’est plus la même chose. La pâte est plus proche d’une galette épaisse, sans bulles ni goût de pain. Elle dépanne, sans repos.",
    },
    {
      q: "Combien de pâte par pizza ?",
      a: "Environ 210 g pour une pizza de 28 cm à pâte fine et bord gonflé. Pour une pâte plus épaisse, ou une pizza de 32 cm, comptez 250 à 270 g.",
    },
    {
      q: "Faut-il précuire la pâte ?",
      a: "Non, si la plaque est brûlante. Si votre four plafonne à 220 °C ou si la garniture est humide, cuisez la pâte 3 minutes avec la sauce tomate seule, puis ajoutez le fromage.",
    },
  ],
  nutrition: { calories: 500, protein: 13, fat: 8, saturatedFat: 1, carbs: 90, sugar: 1, fiber: 4, sodium: 980 },
  annotations: { hero: "en boules, puis on attend", detail: "les doigts, pas le rouleau" },
  images: {
    heroAlt: "Boules de pâte à pizza farinées qui reposent, espacées, sur une plaque en métal",
    detailAlt: "Disque de pâte à pizza étalé et couvert de farine sur un plan de travail noir",
    credits: {
      hero: {
        photographer: "Christina Voinova",
        url: "https://www.pexels.com/photo/beige-dough-on-gray-table-7368023/",
      },
      detail: {
        photographer: "Magda Ehlers",
        url: "https://www.pexels.com/photo/pizza-dough-lying-in-flour-13772571/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#C98F4E", onAccent: "#1B1712", ink: "#855E33", tint: "#F9F2EA", deep: "#140E08", focus: "50% 50%" },
});
