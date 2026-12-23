import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "riz-saute-aux-oeufs",
  title: "Riz sauté aux œufs",
  seoTitle: "Riz sauté aux œufs : la recette au wok en 20 minutes",
  tagline: "Un reste de riz, six œufs.",
  description:
    "Riz sauté aux œufs pour 4 : 800 g de riz cuit bien froid, 6 œufs, oignons nouveaux et sauce soja. Un dîner au wok prêt en 20 minutes.",
  summary:
    "Pour 4 personnes, comptez 800 g de riz cuit et froid, soit 300 g de riz cru, 6 œufs et 6 oignons nouveaux. Brouillez les œufs au wok, réservez-les, faites sauter le riz 5 minutes à feu vif jusqu’à ce qu’il soit brûlant, puis réunissez le tout avec 2 cuillerées à soupe de sauce soja. Prêt en 20 minutes, avec un riz cuit la veille et gardé au froid.",
  intro: [
    "La version la plus dépouillée du riz sauté : du riz, des œufs, de l’oignon nouveau. Pas de jambon ni de petits pois, pour cela il y a le riz cantonais.",
    "Le riz doit être froid, cuit la veille et gardé au réfrigérateur. Ses grains se sont raffermis, ils roulent dans le wok au lieu de s’écraser.",
  ],
  category: "Plat",
  cuisine: "Chinoise",
  keywords: [
    "riz sauté aux œufs",
    "riz sauté",
    "riz frit aux œufs",
    "egg fried rice",
    "recette riz sauté chinois",
    "que faire avec un reste de riz",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 10 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["wok de 32 cm ou grande sauteuse", "saladier", "spatule"],
  ingredients: [
    {
      items: [
        { qty: 800, unit: "g", name: "riz long cuit et froid", note: "environ {300 g} de riz cru", step: 50 },
        { qty: 6, name: "œuf", plural: "œufs", step: 1 },
        { qty: 6, name: "oignon nouveau", plural: "oignons nouveaux", step: 1 },
        { qty: 20, unit: "g", name: "gingembre frais", step: 5 },
        { qty: 4, unit: "cas", name: "huile neutre", note: "arachide ou tournesol", step: 1 },
        { qty: 2, unit: "cas", name: "sauce soja claire", step: 1 },
        { qty: 2, unit: "cac", name: "huile de sésame", step: 1 },
        { qty: 1, unit: "pincee", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre blanc", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Avant d’allumer",
      steps: [
        {
          title: "Égrener le riz",
          text: "Sortez le riz du réfrigérateur au dernier moment. Séparez les grains du bout des doigts mouillés, jusqu’à ce qu’il n’y ait plus de paquets.",
          tip: "Ce riz doit avoir été mis au froid dans les 2 heures suivant sa cuisson, et avoir moins de 24 heures.",
        },
        {
          title: "Préparer le reste",
          text: "Battez les œufs avec le sel. Émincez les oignons nouveaux, le blanc et le vert séparés. Hachez finement le gingembre. Posez tout à côté du feu.",
        },
      ],
    },
    {
      title: "Au wok",
      steps: [
        {
          title: "Brouiller les œufs",
          text: "Chauffez {2 cuillerées à soupe} d’huile dans le wok à feu vif. Versez les œufs, laissez-les gonfler quelques secondes, puis poussez-les en gros morceaux pendant une minute. Ils sont pris, encore moelleux. Réservez-les.",
          timer: { minutes: 1, label: "Œufs brouillés" },
        },
        {
          title: "Faire sauter le riz",
          text: "Versez le reste d’huile, le blanc des oignons et le gingembre, remuez 20 secondes, puis ajoutez le riz. Plaquez-le contre la paroi, attendez un peu, retournez. Continuez 5 minutes : il crépite et fume.",
          timer: { minutes: 5, label: "Riz brûlant" },
          tip: "Dans une poêle de moins de 30 cm, faites le riz en deux fois.",
        },
        {
          title: "Assaisonner",
          text: "Versez la sauce soja en filet sur la paroi du wok, pas sur le riz. Remettez les œufs, cassez-les à la spatule et mélangez 2 minutes, jusqu’à ce que le tout soit brûlant.",
          timer: { minutes: 2, label: "Riz et œufs réunis" },
        },
        {
          title: "Finir et servir",
          text: "Coupez le feu. Ajoutez l’huile de sésame, le vert des oignons et le poivre blanc. Mélangez et servez tout de suite.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le riz froid saute mieux",
      text: "En refroidissant, l’amidon du riz se réorganise et durcit. La surface des grains sèche un peu. Dans le wok, ils se séparent et grillent légèrement, alors qu’un riz chaud et humide se tasse.",
    },
    {
      title: "Pourquoi réserver les œufs",
      text: "Laissés dans le wok pendant toute la cuisson du riz, ils deviendraient secs et s’émietteraient. Cuits à part, puis remis à la fin, ils restent en morceaux tendres.",
    },
  ],
  tips: [
    "Cuisez 300 g de riz cru la veille pour obtenir environ 800 g de riz cuit.",
    "Chauffez le wok à vide jusqu’à ce qu’il fume à peine, puis versez l’huile.",
    "Un sachet de riz précuit dépanne : pressez-le pour séparer les grains avant de l’ouvrir.",
    "Gardez la main légère sur la sauce soja : le riz doit rester clair.",
  ],
  mistakes: [
    "Utiliser du riz tout juste cuit : il colle et tourne en bouillie. Prenez du riz de la veille.",
    "Laisser le riz cuit traîner sur le plan de travail : une toxine peut s’y former et résister à la cuisson. Au froid dans les 2 heures.",
    "Verser la sauce soja sur le riz : il se détrempe à un endroit et reste blanc ailleurs. Versez-la sur la paroi chaude.",
  ],
  variations: [
    {
      title: "Avec des crevettes",
      text: "Saisissez 250 g de crevettes crues décortiquées 3 minutes avant les œufs, jusqu’à ce qu’elles soient roses et opaques, et remettez-les à la fin.",
    },
    {
      title: "Avec des légumes",
      text: "Ajoutez 200 g de petits pois surgelés ou de carotte en petits dés avec le blanc des oignons, et prolongez de 3 minutes.",
    },
    { title: "Relevé", text: "Une cuillerée à café de pâte de piment dans la sauce soja suffit pour quatre." },
  ],
  storage:
    "Mangez-le à la sortie du wok. Le riz a été cuit puis réchauffé une fois : on ne le réchauffe pas une seconde. Préparez la bonne quantité et jetez les restes. Seul le riz blanc se cuit la veille.",
  pairing:
    "Un sylvaner d’Alsace, blanc sec et léger aux notes d’agrumes, servi à 9 °C ; ou un thé oolong. Une salade de concombre au vinaigre de riz apporte du croquant.",
  faq: [
    {
      q: "Peut-on faire un riz sauté avec du riz cuit le jour même ?",
      a: "Oui, en dépannage. Étalez-le en couche fine sur une plaque et passez-le une heure au réfrigérateur, à découvert, dès qu’il ne fume plus. Il collera un peu plus qu’un riz de la veille.",
    },
    {
      q: "Quel riz choisir ?",
      a: "Un riz long, jasmin ou basmati, cuit avec juste assez d’eau. Le riz rond contient plus d’un amidon qui colle, il forme des paquets dans le wok.",
    },
    {
      q: "Combien de temps se garde le riz cuit ?",
      a: "24 heures au réfrigérateur, à condition de l’y avoir mis dans les 2 heures suivant la cuisson. Un riz oublié à température ambiante se jette, même s’il sent bon.",
    },
    {
      q: "Quelle différence avec le riz cantonais ?",
      a: "Le riz cantonais contient du jambon, des petits pois et une omelette en lanières. Ici, les œufs sont brouillés en gros morceaux et il n’y a que de l’oignon nouveau. C’est plus rapide, et sans viande.",
    },
  ],
  nutrition: { calories: 525, protein: 17, fat: 22, saturatedFat: 4, carbs: 62, sugar: 1, fiber: 2, sodium: 630 },
  annotations: { hero: "des œufs en morceaux tendres", detail: "un riz de la veille, bien froid" },
  images: {
    heroAlt: "Bol gris de riz blanc sauté avec des morceaux d’œuf et du vert d’oignon nouveau, des ciboules à côté",
    detailAlt: "Riz sauté garni de morceaux d’omelette et de brins de ciboulette dans un bol bleu",
    credits: {
      hero: {
        photographer: "asiansupper",
        url: "https://www.flickr.com/photos/50972149@N05/5639194653",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
      detail: {
        photographer: "Nano Erdozain",
        url: "https://www.pexels.com/photo/delicious-egg-fried-rice-in-blue-bowl-28503596/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#E3B93C", onAccent: "#1B1712", ink: "#76601F", tint: "#FCF7E8", deep: "#171206", focus: "50% 50%" },
});
