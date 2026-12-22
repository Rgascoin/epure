import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t roses-des-sables
 */
export default defineRecipe({
  slug: "roses-des-sables",
  title: "Roses des sables",
  seoTitle: "Roses des sables au chocolat, sans cuisson et croustillantes",
  tagline: "Du chocolat, des corn flakes, le frigo.",
  description:
    "Roses des sables maison : 200 g de chocolat noir, 50 g de beurre et 90 g de corn flakes pour 20 roses, sans four. 20 minutes de travail, 1 heure au frais.",
  summary:
    "Pour 20 roses des sables, faites fondre 200 g de chocolat noir et 50 g de beurre au bain-marie, laissez tiédir 5 minutes, puis enrobez délicatement 90 g de corn flakes. Formez 20 petits tas avec deux cuillères sur du papier cuisson et laissez-les prendre 1 heure au réfrigérateur. Comptez 20 minutes de travail et 1 h 20 en tout.",
  intro: [
    "Les roses des sables sont de petits tas de corn flakes enrobés de chocolat, figés au froid. Pas de four, pas de pâte, trois ingrédients : c’est souvent la première recette qu’un enfant fait presque seul.",
    "Elles ratent pour deux raisons. Un chocolat chauffé trop fort, ou touché par une goutte d’eau, devient épais et granuleux. Et des corn flakes versés dans un chocolat brûlant ramollissent et s’écrasent sous la spatule : on obtient un bloc, plus des pétales.",
    "Le conseil qui change tout : laisser tiédir le chocolat fondu cinq minutes avant d’y verser les corn flakes, puis les retourner doucement, comme on incorpore des blancs en neige.",
  ],
  category: "Goûter",
  cuisine: "Française",
  keywords: [
    "roses des sables",
    "recette roses des sables",
    "roses des sables chocolat",
    "roses des sables corn flakes",
    "roses des sables sans cuisson",
    "roses des sables facile",
    "gâteau sans cuisson enfant",
  ],
  diet: ["vegetarian"],
  servings: 20,
  servingsLabel: { one: "rose", other: "roses" },
  times: { prep: 15, cook: 5, rest: 60 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "saladier résistant à la chaleur",
    "casserole pour le bain-marie",
    "spatule souple",
    "2 cuillères à café",
    "plaque et papier cuisson",
  ],
  ingredients: [
    {
      items: [
        { qty: 200, unit: "g", name: "chocolat noir pâtissier", note: "52 à 60 % de cacao", step: 10 },
        { qty: 50, unit: "g", name: "beurre", note: "doux", step: 5 },
        { qty: 90, unit: "g", name: "corn flakes", note: "nature, non sucrés", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "Le chocolat",
      steps: [
        {
          title: "Préparer la plaque",
          text: "Couvrez une plaque de papier cuisson, ou disposez-y {20 caissettes} en papier. Faites de la place dans le réfrigérateur pour la plaque : une fois les roses formées, elles doivent y aller tout de suite.",
        },
        {
          title: "Fondre au bain-marie",
          text: "Cassez le chocolat en morceaux et coupez le beurre en dés dans le saladier. Posez-le sur une casserole d’eau frémissante, sans que le fond touche l’eau, et faites fondre 5 minutes en remuant à la spatule, jusqu’à ce que le mélange soit lisse et brillant.",
          timer: { minutes: 5, label: "Chocolat au bain-marie" },
          tip: "Pas une goutte d’eau ni de vapeur dans le chocolat : il deviendrait épais et granuleux d’un coup. Essuyez le dessous du saladier en le retirant.",
        },
        {
          title: "Laisser tiédir",
          text: "Retirez le saladier du bain-marie et laissez reposer 5 minutes, en remuant une ou deux fois. Le chocolat est prêt quand le bord du saladier est juste tiède sous la main et que le mélange coule encore en ruban de la spatule.",
          timer: { minutes: 5, label: "Chocolat qui tiédit" },
          tip: "Dans un chocolat brûlant, les corn flakes ramollissent et cassent. Tiède, il les enrobe sans les détremper.",
        },
      ],
    },
    {
      title: "Les roses",
      steps: [
        {
          title: "Enrober les corn flakes",
          text: "Versez les corn flakes dans le chocolat en une fois. Avec la spatule, soulevez-les depuis le fond et retournez-les doucement, sans écraser, jusqu’à ce que chaque pétale soit brillant de chocolat et qu’il ne reste plus de flocon jaune.",
        },
        {
          title: "Former les roses",
          text: "Avec deux cuillères à café, prélevez un petit tas de la taille d’une noix et déposez-le sur la plaque en le poussant avec la seconde cuillère. Ne tassez pas : ce sont les pétales qui dépassent qui donnent la forme de rose. Faites {20 tas}.",
          tip: "Allez vite : en refroidissant, le chocolat colle moins. S’il durcit dans le saladier, reposez-le une minute sur le bain-marie chaud.",
        },
        {
          title: "Faire prendre au frais",
          text: "Glissez la plaque au réfrigérateur et laissez prendre 1 heure. Les roses sont prêtes quand elles se décollent du papier d’un seul bloc et que le chocolat ne marque plus le doigt.",
          timer: { minutes: 60, label: "Roses au réfrigérateur" },
        },
        {
          title: "Servir",
          text: "Décollez les roses du papier et servez-les fraîches, dans leurs caissettes ou sur une assiette. Gardez le reste dans une boîte fermée, au frais.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une goutte d’eau suffit à figer le chocolat",
      text: "Le chocolat est fait de sucre et de cacao en grains très fins, dispersés dans du beurre de cacao. Un peu d’eau mouille le sucre, et les grains se collent les uns aux autres : la masse devient épaisse et granuleuse. Paradoxalement, beaucoup d’eau ne fait pas cela, c’est la petite quantité qui pose problème.",
    },
    {
      title: "Le beurre remplace le tempérage",
      text: "Fondu puis refroidi sans précaution, le chocolat seul fige terne et cassant. Le beurre ajouté perturbe cette prise : l’enrobage reste plus souple, se tient bien au frais et ne s’effrite pas sous la dent.",
    },
    {
      title: "Le chocolat protège le croquant",
      text: "Les corn flakes ramollissent en absorbant l’humidité de l’air. Une couche de matière grasse tout autour les en protège : bien enrobés, ils restent croustillants plusieurs jours en boîte fermée.",
    },
  ],
  tips: [
    "Prenez un chocolat pâtissier noir entre 52 et 60 % : au-delà, les roses deviennent amères pour des enfants.",
    "Pour un chocolat au lait, comptez 30 g de beurre seulement : il est déjà plus gras et plus mou.",
    "Laissez les enfants former les tas : c’est l’étape sans danger, une fois le chocolat tiédi.",
    "Pour des roses très régulières, remplissez des caissettes en papier plutôt que de former des tas sur la plaque.",
  ],
  mistakes: [
    "Le chocolat devient épais et granuleux pendant la fonte : de l’eau ou un feu trop fort. Ajoutez une cuillère à café d’huile neutre en remuant ; s’il reste granuleux, gardez-le pour un gâteau.",
    "Des roses molles qui s’écrasent : le chocolat était trop chaud quand les corn flakes sont arrivés. Laissez-le tiédir les 5 minutes prévues, la prochaine fois.",
    "Des roses qui s’effritent : il manque du chocolat pour lier. Ajoutez 30 g de chocolat fondu au reste du mélange et reformez-les.",
    "Des roses qui fondent sur la table : elles ont passé trop de temps au chaud. Servez-les à la sortie du réfrigérateur.",
  ],
  variations: [
    {
      title: "Au chocolat au lait",
      text: "Remplacez le chocolat noir par 200 g de chocolat au lait pâtissier et réduisez le beurre à 30 g. Les roses sont plus douces et plus fragiles : laissez-les prendre 1 h 30 au réfrigérateur.",
    },
    {
      title: "Aux fruits secs",
      text: "Remplacez 30 g de corn flakes par 30 g d’amandes effilées grillées à sec, ou ajoutez 30 g de raisins secs. Signalez les fruits à coque si vous en servez à d’autres enfants.",
    },
    {
      title: "Au praliné",
      text: "Faites fondre 50 g de pâte de praliné avec le chocolat et réduisez le beurre à 30 g. Les roses ont un goût de noisette et un enrobage plus fondant.",
    },
  ],
  storage:
    "Les roses des sables se gardent 5 jours au réfrigérateur, dans une boîte hermétique, séparées par du papier cuisson. À température ambiante, elles ramollissent au-dessus de 20 °C environ. Elles se congèlent 1 mois : laissez-les revenir 10 minutes au réfrigérateur avant de servir.",
  faq: [
    {
      q: "Peut-on faire des roses des sables sans beurre ?",
      a: "Oui. Remplacez le beurre par 40 g d’huile de coco désodorisée, qui fige au froid comme lui. Avec une huile liquide, les roses restent collantes : gardez-les alors au réfrigérateur jusqu’au dernier moment.",
    },
    {
      q: "Les roses des sables sont-elles sans gluten ?",
      a: "Non, pas toujours. La plupart des corn flakes contiennent du malt d’orge, qui apporte du gluten. Pour une version sans gluten, choisissez des pétales de maïs portant la mention « sans gluten » et vérifiez l’étiquette du chocolat.",
    },
    {
      q: "Combien de temps faut-il pour que les roses des sables durcissent ?",
      a: "1 heure au réfrigérateur, 30 minutes au congélateur. À température ambiante, comptez 2 à 3 heures et elles resteront plus molles.",
    },
    {
      q: "Peut-on faire fondre le chocolat au micro-ondes ?",
      a: "Oui, par périodes de 30 secondes à puissance moyenne, en remuant entre chaque passage. Arrêtez quand il reste quelques morceaux : la chaleur du mélange finit de les fondre.",
    },
    {
      q: "Combien de roses des sables par enfant pour un goûter ?",
      a: "2 ou 3 par enfant. La recette en donne 20, de quoi servir 7 à 10 enfants avec autre chose à côté.",
    },
  ],
  nutrition: {
    calories: 87,
    protein: 0.9,
    fat: 5.3,
    saturatedFat: 3.2,
    carbs: 8.8,
    sugar: 4.9,
    fiber: 0.9,
    sodium: 20,
  },
  annotations: { hero: "des pétales, pas un bloc", detail: "en caissettes, pour les petites mains" },
  images: {
    heroAlt: "Roses des sables au chocolat noir posées sur une plaque rose, les pétales de corn flakes bien enrobés",
    detailAlt: "Roses des sables au chocolat dans des caissettes en papier blanc, vues de près sur une nappe claire",
    credits: {
      hero: {
        photographer: "eric.delcroix",
        url: "https://www.flickr.com/photos/24998164@N06/27998630175",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
      detail: {
        photographer: "cocoinzenl",
        url: "https://www.flickr.com/photos/13953807@N08/2140192353",
        source: "Flickr",
        license: "CC BY 2.0",
      },
    },
  },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  hero,
  detail,
  theme: {
    accent: "#9A5B34",
    onAccent: "#FFFFFF",
    ink: "#6E3E1F",
    tint: "#F7EEE7",
    deep: "#150D08",
    focus: "50% 50%",
  },
});
