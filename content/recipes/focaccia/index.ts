import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "focaccia",
  title: "Focaccia",
  seoTitle: "Focaccia maison au romarin : moelleuse et dorée",
  tagline: "De l’huile, des doigts, et du sel.",
  description:
    "Focaccia maison au romarin et à l’oignon rouge : une pâte très souple, sans pétrissage, 500 g de farine et une plaque bien huilée. En 3 heures.",
  summary:
    "Pour 8 personnes, mélangez 500 g de farine, 375 ml d’eau, 5 g de levure sèche, 10 g de sel et 2 cuillerées à soupe d’huile d’olive. Laissez lever 1 h 30 en repliant la pâte une fois, étalez-la dans une plaque huilée de 30 × 40 cm et attendez encore 45 minutes. Arrosez de saumure à l’huile et cuisez 25 minutes à 220 °C. Comptez 3 heures en tout.",
  intro: [
    "Une pâte presque trop molle, qu’on ne pétrit pas et qu’on étale du bout des doigts dans l’huile. La focaccia est sans doute le pain le plus simple à réussir quand on débute : il n’y a rien à façonner.",
    "Sa réussite tient à l’huile. Il en faut sous la pâte, pour frire le dessous, et dessus, dans les creux. L’eau salée qu’on verse avant la cuisson, comme on le fait en Ligurie, garde la mie souple et sale la surface.",
  ],
  category: "Base",
  cuisine: "Italienne",
  keywords: [
    "focaccia",
    "recette focaccia",
    "focaccia maison",
    "focaccia romarin",
    "focaccia moelleuse",
    "focaccia sans pétrissage",
    "pain italien",
  ],
  diet: ["vegan", "vegetarian"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 25, rest: 135 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["apero", "pique-nique"],
  equipment: ["grand saladier", "plaque à rebords de 30 × 40 cm", "petit bol", "grille"],
  ingredients: [
    {
      title: "La pâte",
      items: [
        { qty: 375, unit: "ml", name: "eau", note: "tiède, 30 °C au plus", step: 5 },
        { qty: 5, unit: "g", name: "levure de boulanger sèche", note: "ou {15 g} de levure fraîche", step: 1 },
        { qty: 500, unit: "g", name: "farine", note: "T55 ou T65", step: 10 },
        { qty: 10, unit: "g", name: "sel fin", step: 1 },
        { qty: 2, unit: "cas", name: "huile d’olive", step: 1 },
      ],
    },
    {
      title: "La plaque et le dessus",
      items: [
        {
          qty: 4,
          unit: "cas",
          name: "huile d’olive",
          note: "{2 cuillerées} pour la plaque, {2 cuillerées} pour la saumure",
          step: 1,
        },
        { qty: 3, unit: "cas", name: "eau", step: 1 },
        { qty: 0.5, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 2, unit: "branche", name: "romarin frais", step: 1 },
        { qty: 0.5, name: "oignon rouge", plural: "oignons rouges", note: "en fines lamelles", step: 0.5 },
        { qty: 1, unit: "pincee", name: "fleur de sel", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Mélanger la pâte",
          text: "Versez l’eau dans le saladier, délayez la levure, puis ajoutez la farine, le sel et {2 cuillerées à soupe} d’huile. Mélangez à la cuillère jusqu’à ce qu’il ne reste plus de farine sèche. Couvrez et laissez reposer 30 minutes.",
          timer: { minutes: 30, label: "Premier repos" },
        },
        {
          title: "Replier la pâte",
          text: "Mouillez votre main, attrapez un bord de la pâte, étirez-le et rabattez-le au centre. Tournez le saladier et recommencez sur tout le tour, deux fois. La pâte se resserre et devient plus lisse.",
          tip: "Une main mouillée ne colle pas. Remouillez-la aussi souvent qu’il le faut.",
        },
        {
          title: "Laisser lever",
          text: "Couvrez et laissez lever 1 heure à température ambiante. La pâte double, avec de grosses bulles sous la surface.",
          timer: { minutes: 60, label: "Levée de la pâte" },
        },
      ],
    },
    {
      title: "La focaccia",
      steps: [
        {
          title: "Étaler dans l’huile",
          text: "Versez {2 cuillerées à soupe} d’huile sur la plaque. Renversez la pâte dessus, retournez-la pour l’huiler et poussez-la vers les bords du bout des doigts. Si elle résiste, attendez un peu et reprenez.",
        },
        {
          title: "Laisser gonfler",
          text: "Laissez lever 45 minutes, sans couvrir si la surface est bien huilée. La pâte remplit la plaque et tremble quand on la secoue. Préchauffez le four à 220 °C, chaleur statique, à mi-parcours.",
          timer: { minutes: 45, label: "Seconde levée" },
        },
        {
          title: "Creuser et arroser",
          text: "Fouettez {2 cuillerées à soupe} d’huile, l’eau et le sel fin. Huilez vos doigts et enfoncez-les jusqu’au fond de la plaque, partout. Versez la saumure dans les creux, puis ajoutez l’oignon et le romarin en les enfonçant un peu.",
          tip: "Le romarin posé en surface brûle. Roulez-le dans l’huile avant de l’enfoncer.",
        },
        {
          title: "Cuire et dorer",
          text: "Enfournez en bas du four pour 25 minutes, jusqu’à ce que le dessus soit bien doré et le dessous croustillant. Soulevez un coin pour vérifier. Parsemez de fleur de sel.",
          timer: { minutes: 25, label: "Cuisson de la focaccia" },
        },
        {
          title: "Refroidir sur grille",
          text: "Sortez la focaccia de la plaque aussitôt, sinon la vapeur ramollit le dessous. Laissez-la tiédir sur une grille avant de la couper.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi une pâte si humide",
      text: "Avec 75 g d’eau pour 100 g de farine, la pâte s’étire facilement et les bulles grossissent sans rencontrer de résistance. À la cuisson, l’eau devient vapeur et agrandit encore les alvéoles. Une pâte plus sèche donne un pain plus serré.",
    },
    {
      title: "Ce que fait l’huile",
      text: "Sur la plaque, elle conduit la chaleur bien mieux que l’air et frit le dessous. Dans les creux, elle retient l’humidité et empêche la surface de sécher trop vite. Le contraste entre la croûte et la mie vient de là.",
    },
  ],
  tips: [
    "Prenez une plaque en métal, sombre si possible : le dessous dore mieux que dans un plat en verre.",
    "Enfoncez les doigts franchement, jusqu’à toucher la plaque. Des creux timides disparaissent à la cuisson.",
    "Goûtez votre huile d’olive : c’est elle qu’on sent en premier.",
    "Pour la réchauffer, 5 minutes à 180 °C suffisent. Le micro-ondes la rend caoutchouteuse.",
    "Coupée en bandes, elle remplace le pain à l’apéritif, avec un houmous par exemple.",
  ],
  mistakes: [
    "Fariner la pâte pour l’étaler : elle sèche et perd ses bulles. Huilez vos doigts à la place.",
    "Mettre trop peu d’huile sur la plaque : la focaccia colle et le dessous reste pâle.",
    "Écraser la pâte après la dernière levée : creusez avec les doigts, sans aplatir de la paume.",
    "La laisser refroidir dans la plaque : le dessous devient mou.",
  ],
  variations: [
    {
      title: "Aux tomates cerises",
      text: "Coupez 200 g de tomates cerises en deux, enfoncez-les dans la pâte côté coupé vers le haut et ajoutez de l’origan. Comptez 3 à 5 minutes de cuisson en plus.",
    },
    {
      title: "Aux olives",
      text: "Remplacez l’oignon par 80 g d’olives noires dénoyautées et réduisez la fleur de sel.",
    },
    {
      title: "Avec une nuit au froid",
      text: "Mettez 2 g de levure sèche au lieu de 5 g et laissez lever 12 à 18 heures au réfrigérateur. Étalez la pâte froide et laissez-la gonfler 2 heures dans la plaque. Elle a plus de goût.",
    },
  ],
  storage:
    "La focaccia est à son meilleur le jour même. Gardez-la 2 jours dans un torchon ou un sac fermé, à température ambiante, et repassez-la au four avant de servir. Elle se congèle 2 mois, coupée en parts.",
  pairing:
    "À l’apéritif, une eau pétillante au citron ou un jus de tomate bien poivré. À table, un vermentino, blanc sec aux notes d’herbes et d’agrumes, servi à 10 °C.",
  faq: [
    {
      q: "Pourquoi ma focaccia n’a-t-elle pas de bulles ?",
      a: "La pâte manque d’eau ou n’a pas assez levé. Respectez les 375 ml pour 500 g de farine et attendez qu’elle ait vraiment doublé. Évitez aussi de l’aplatir de la paume en l’étalant : on chasse le gaz.",
    },
    {
      q: "À quoi sert la saumure ?",
      a: "L’eau salée mêlée d’huile assaisonne la surface et la garde humide au début de la cuisson. La mie reste plus souple et le dessus forme une croûte fine. L’eau s’évapore au four, il n’en reste que le sel.",
    },
    {
      q: "Quelle est la différence entre focaccia et pizza ?",
      a: "La focaccia est plus épaisse, plus humide et bien plus huilée. Elle cuit dans une plaque et se mange comme un pain. La pizza est fine, cuit à même une surface brûlante et porte une garniture.",
    },
    {
      q: "Peut-on utiliser une plaque plus petite ?",
      a: "Oui. Dans un moule de 25 × 35 cm, la focaccia est plus haute : comptez 5 minutes de cuisson en plus. Dans une plaque plus grande, elle sera plus fine et plus croustillante.",
    },
    {
      q: "Peut-on préparer la focaccia la veille ?",
      a: "Oui, et la pâte y gagne. Réduisez la levure sèche à 2 g et laissez la pâte une nuit au réfrigérateur, puis étalez-la et laissez-la gonfler 2 heures avant de la cuire.",
    },
  ],
  nutrition: { calories: 310, protein: 6, fat: 11, saturatedFat: 2, carbs: 45, sugar: 1, fiber: 2, sodium: 610 },
  annotations: { hero: "les doigts jusqu’à la plaque", detail: "une mie pleine de trous" },
  images: {
    heroAlt: "Focaccia dorée au romarin et à l’oignon, creusée de trous, sur du papier cuisson dans un plat",
    detailAlt: "Tranche de focaccia au romarin vue de près, mie blanche aux grandes alvéoles et croûte dorée",
    credits: {
      hero: {
        photographer: "George Piskov",
        url: "https://www.pexels.com/photo/fresh-homemade-focaccia-with-rosemary-and-onion-38860516/",
      },
      detail: {
        photographer: "Natalia Olivera",
        url: "https://www.pexels.com/photo/close-up-of-freshly-baked-focaccia-bread-30666814/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#D08A3A", onAccent: "#1B1712", ink: "#895B26", tint: "#F9F1E7", deep: "#150E06", focus: "50% 48%" },
});
