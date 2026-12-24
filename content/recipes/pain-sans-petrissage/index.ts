import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pain-sans-petrissage",
  title: "Pain sans pétrissage",
  seoTitle: "Pain sans pétrissage en cocotte : croûte croustillante",
  tagline: "Cinq minutes de travail, une nuit d’attente.",
  description:
    "Pain sans pétrissage en cocotte : 400 g de farine, 290 ml d’eau, 1 g de levure sèche et du temps. Une mie alvéolée et une croûte qui chante.",
  summary:
    "Pour 12 tranches, mélangez 400 g de farine T65, 8 g de sel, 1 g de levure sèche et 290 ml d’eau, sans pétrir. Laissez lever 12 heures à température ambiante, façonnez, attendez encore 1 heure, puis cuisez en cocotte à 230 °C : 30 minutes à couvert, 15 minutes à découvert. Comptez 14 heures en tout, dont 15 minutes de travail.",
  intro: [
    "On mélange le soir, on cuit le lendemain matin. Ce pain a été rendu célèbre par le boulanger new-yorkais Jim Lahey : très peu de levure, beaucoup de temps, et une cocotte brûlante à la place du four de boulanger.",
    "La pâte est collante, et c’est voulu. Ne cherchez pas à la raffermir avec de la farine. Le temps fait le travail du pétrissage, et la cocotte garde la vapeur qui donne la croûte.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "pain sans pétrissage",
    "pain maison",
    "pain en cocotte",
    "recette pain sans pétrissage",
    "pain maison facile",
    "pain cocotte levure sèche",
    "pain croustillant maison",
  ],
  diet: ["vegan", "vegetarian"],
  servings: 12,
  servingsLabel: { one: "tranche", other: "tranches" },
  times: { prep: 15, cook: 45, rest: 780 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "grand saladier",
    "cocotte en fonte de 4 à 5 l avec son couvercle",
    "papier cuisson",
    "grille",
    "gants de cuisine épais",
  ],
  ingredients: [
    {
      items: [
        { qty: 400, unit: "g", name: "farine de blé T65", note: "plus un peu pour le plan de travail", step: 10 },
        { qty: 8, unit: "g", name: "sel fin", step: 1 },
        { qty: 1, unit: "g", name: "levure de boulanger sèche", note: "un quart de cuillerée à café", step: 0.5 },
        { qty: 290, unit: "ml", name: "eau", note: "à température ambiante", step: 10 },
      ],
    },
  ],
  method: [
    {
      title: "La veille",
      steps: [
        {
          title: "Mélanger sans pétrir",
          text: "Dans le saladier, mélangez la farine, le sel et la levure. Versez l’eau et remuez à la cuillère, juste le temps qu’il ne reste plus de farine sèche. La pâte est collante et irrégulière.",
        },
        {
          title: "Laisser lever la nuit",
          text: "Couvrez d’une assiette ou d’un film et laissez 12 heures à température ambiante, entre 18 et 22 °C. La pâte a doublé, sa surface est plate et couverte de petites bulles.",
          timer: { minutes: 720, label: "Longue levée" },
          tip: "Elle peut attendre jusqu’à 18 heures dans une pièce fraîche. S’il fait plus de 24 °C, réduisez à 8 ou 10 heures.",
        },
      ],
    },
    {
      title: "Le jour même",
      steps: [
        {
          title: "Façonner la boule",
          text: "Farinez le plan de travail et renversez la pâte. Farinez vos mains, repliez les quatre bords vers le centre, puis retournez la boule sur une feuille de papier cuisson, plis en dessous.",
        },
        {
          title: "Laisser regonfler",
          text: "Couvrez d’un torchon et laissez lever 1 heure. La boule s’étale un peu et gonfle. Une légère pression du doigt laisse une marque qui remonte lentement.",
          timer: { minutes: 60, label: "Seconde levée" },
        },
        {
          title: "Chauffer la cocotte",
          text: "Une demi-heure avant la fin de la levée, mettez la cocotte vide et son couvercle dans le four et préchauffez à 230 °C, chaleur statique.",
          tip: "Vérifiez avant tout dans la notice que la cocotte peut chauffer à vide et que le bouton du couvercle supporte 230 °C : certains, en plastique, s’arrêtent vers 190 à 200 °C. Regardez aussi la limite du papier cuisson.",
        },
        {
          title: "Cuire à couvert",
          text: "Sortez la cocotte avec des gants. Farinez le pain, entaillez-le d’un coup de lame et déposez-le dedans avec son papier. Couvrez et enfournez pour 30 minutes.",
          timer: { minutes: 30, label: "Cuisson à couvert" },
          tip: "La cocotte est brûlante, bords compris. Tenez le papier par les coins et descendez le pain sans le lâcher.",
        },
        {
          title: "Dorer à découvert",
          text: "Retirez le couvercle et cuisez encore 15 minutes. La croûte doit être bien brune, plus foncée que ce qu’on ose d’habitude, et le pain sonner creux quand on tape dessous.",
          timer: { minutes: 15, label: "Cuisson à découvert" },
        },
        {
          title: "Refroidir sur grille",
          text: "Posez le pain sur une grille et attendez qu’il soit complètement froid, une bonne heure, avant de le couper. La croûte craque en refroidissant.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le temps remplace le pétrissage",
      text: "Dans une pâte bien hydratée, les protéines de la farine finissent par s’assembler seules, et les bulles de gaz les étirent. Douze heures suffisent pour former le réseau que dix minutes de pétrissage construisent à la main.",
    },
    {
      title: "À quoi sert la cocotte",
      text: "La pâte libère de la vapeur, que le couvercle retient. La surface reste souple et le pain peut gonfler avant que la croûte se fige. Cette humidité transforme aussi l’amidon de surface en gel, qui sèche ensuite en une croûte fine et brillante.",
    },
  ],
  tips: [
    "Pesez la levure, ou prenez un quart de cuillerée à café rase. Avec un sachet entier, la pâte déborde et sent l’alcool.",
    "Avec une farine complète ou semi-complète, ajoutez 10 à 20 ml d’eau.",
    "Une spatule ou un coupe-pâte aide à décoller la pâte sans l’écraser.",
    "Un thermomètre lève le doute : le pain est cuit vers 96 °C à cœur.",
  ],
  mistakes: [
    "Ajouter de la farine parce que la pâte colle : la mie devient serrée. Farinez seulement les mains et le plan de travail.",
    "Mettre le pain dans une cocotte froide : il s’étale et la croûte reste épaisse.",
    "Le sortir dès qu’il est doré : la croûte ramollit en refroidissant. Laissez-la brunir.",
    "Le couper chaud : la vapeur s’échappe et la mie colle au couteau.",
  ],
  variations: [
    {
      title: "Aux graines",
      text: "Ajoutez 60 g de graines de tournesol, de lin ou de courge et 20 ml d’eau. Avec des graines de sésame, pensez aux allergies.",
    },
    {
      title: "Au seigle",
      text: "Remplacez 100 g de farine blanche par de la farine de seigle et ajoutez 15 ml d’eau. La mie est plus dense et le pain se garde plus longtemps.",
    },
    {
      title: "Noix et miel",
      text: "Incorporez 80 g de cerneaux de noix concassés et une cuillerée à soupe de miel dès le mélange. Il contient alors des fruits à coque.",
    },
    {
      title: "Sans cocotte",
      text: "Cuisez-le sur une plaque brûlante, avec un plat d’eau chaude posé en bas du four pendant les 20 premières minutes. La croûte est plus mate.",
    },
  ],
  storage:
    "Gardez le pain 2 à 3 jours à température ambiante, la face coupée contre la planche, dans un torchon ou un sac en papier. Le réfrigérateur le fait rassir plus vite. Il se congèle 2 mois, en tranches : passez-les directement au grille-pain. Rassis, il est parfait pour une soupe à l’oignon ou un pain perdu.",
  faq: [
    {
      q: "Peut-on faire un pain sans pétrissage sans cocotte en fonte ?",
      a: "Oui. N’importe quel récipient avec couvercle qui supporte 230 °C convient. Évitez de préchauffer un plat en verre à vide : le choc thermique peut le briser. À défaut, cuisez sur une plaque avec un plat d’eau chaude.",
    },
    {
      q: "Pourquoi ma pâte est-elle si liquide ?",
      a: "Elle est humide, mais ne devrait pas couler. Si elle s’étale comme une crème, votre farine absorbe peu : retirez 20 à 30 ml d’eau la prochaine fois. Celle du jour cuira très bien dans un moule à cake.",
    },
    {
      q: "Quelle farine utiliser ?",
      a: "Une T65 donne le meilleur équilibre. Une T55 convient aussi, avec 10 à 20 ml d’eau en moins. Pour une T80 ou une T110, ajoutez un peu d’eau et attendez-vous à une mie plus serrée.",
    },
    {
      q: "Peut-on mettre de la levure fraîche ?",
      a: "Oui. Comptez trois fois le poids de levure sèche, soit 3 g pour cette recette, à délayer dans l’eau. La levure chimique, elle, ne convient pas.",
    },
    {
      q: "Peut-on aller plus vite ?",
      a: "Oui, avec 5 g de levure sèche et une levée de 3 heures environ. Le pain est bon, mais il a moins de goût et rassit plus vite. Si vous pouvez attendre la nuit, attendez.",
    },
  ],
  nutrition: { calories: 115, protein: 3, fat: 0, saturatedFat: 0, carbs: 24, sugar: 0, fiber: 1, sodium: 260 },
  annotations: { hero: "plus foncé qu’on ne l’ose", detail: "la croûte craque en refroidissant" },
  images: {
    heroAlt: "Pain sans pétrissage rond à la croûte dorée et ouverte, posé sur une planche en bois sombre",
    detailAlt: "Dessus d’un pain sans pétrissage vu de près, croûte farinée, brune et largement fendue",
    credits: {
      hero: {
        photographer: "Giovanna Kamimura",
        url: "https://www.pexels.com/photo/crusty-freshly-baked-round-bread-on-wooden-board-38531158/",
      },
      detail: { photographer: "Castorly Stock", url: "https://www.pexels.com/photo/brown-bread-3973014/" },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#C77A34", onAccent: "#1B1712", ink: "#8F5825", tint: "#F8EFE7", deep: "#140C05", focus: "50% 55%" },
});
