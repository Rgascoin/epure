import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "cabillaud-en-papillote",
  title: "Cabillaud en papillote",
  seoTitle: "Cabillaud en papillote au four, citron et légumes",
  tagline: "Le poisson cuit dans son parfum.",
  description:
    "Cabillaud en papillote pour 4 : pavés de 150 g sur une julienne de carotte et de poireau, citron et thym, 15 minutes au four. Prêt en 30 minutes.",
  summary:
    "Pour 4 personnes, posez 4 pavés de cabillaud de 150 g sur une julienne de 2 carottes et 2 blancs de poireau déjà attendrie à la poêle. Ajoutez citron, thym et huile d’olive, fermez le papier cuisson et enfournez 15 minutes à 200 °C. La chair est prête quand elle se sépare en larges pétales. En tout, 30 minutes.",
  intro: [
    "Une feuille de papier bien pliée remplace la casserole et la hotte. Le poisson cuit dans la vapeur de ses légumes, sans dessécher et sans odeur dans la cuisine.",
    "Le piège vient des carottes : crues, elles sont encore dures quand le cabillaud est prêt. Trois minutes à la poêle avant de fermer mettent tout le monde d’accord.",
  ],
  category: "Plat",
  cuisine: "Française",
  keywords: [
    "cabillaud en papillote",
    "papillote de cabillaud",
    "cabillaud au four",
    "papillote poisson citron",
    "cabillaud poireaux carottes",
    "temps de cuisson cabillaud papillote",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 15 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Automne", "Hiver", "Printemps"],
  tags: [],
  equipment: ["papier cuisson", "plaque de four", "poêle", "épluche-légumes et couteau fin"],
  ingredients: [
    {
      items: [
        {
          qty: 4,
          name: "pavé de cabillaud",
          plural: "pavés de cabillaud",
          note: "{=150 g} chacun, sans peau",
          step: 1,
        },
        { qty: 2, name: "carotte", plural: "carottes", note: "environ {200 g}", step: 1 },
        { qty: 2, name: "blanc de poireau", plural: "blancs de poireau", step: 1 },
        { qty: 1, name: "citron non traité", plural: "citrons non traités", step: 1 },
        { qty: 3, unit: "cas", name: "huile d’olive", step: 1 },
        { qty: 8, unit: "brin", name: "thym", step: 1 },
        { qty: 6, unit: "brin", name: "persil plat", step: 1 },
        { qty: 1, unit: "cac", name: "sel fin", step: 1 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Les légumes",
      steps: [
        {
          title: "Préchauffer et tailler",
          text: "Préchauffez le four à 200 °C. Coupez les carottes et les blancs de poireau en bâtonnets très fins, de 5 cm de long. Tranchez la moitié du citron en rondelles et gardez l’autre moitié.",
          tip: "Un épluche-légumes fait des rubans de carotte très fins : moins joli, mais deux fois plus rapide.",
        },
        {
          title: "Attendrir la julienne",
          text: "Faites revenir carottes et poireaux 3 minutes à feu moyen avec {1 cuillerée à soupe} d’huile et la moitié du sel. Ils doivent plier sans être cuits.",
          timer: { minutes: 3, label: "Julienne à la poêle" },
        },
        {
          title: "Préparer le poisson",
          text: "Épongez les pavés avec du papier absorbant et passez le doigt sur la chair pour repérer les arêtes. Salez, poivrez. Hachez le persil.",
        },
      ],
    },
    {
      title: "Les papillotes",
      steps: [
        {
          title: "Garnir les papillotes",
          text: "Coupez une feuille de papier cuisson de {=40 cm} par personne. Au centre, posez un lit de légumes, un pavé, une ou deux rondelles de citron et le thym. Arrosez du reste d’huile.",
        },
        {
          title: "Fermer",
          text: "Ramenez les deux grands bords au-dessus du poisson et pliez-les ensemble trois fois. Tordez les extrémités comme un papier de bonbon. Laissez un peu d’air à l’intérieur, la vapeur doit circuler.",
        },
        {
          title: "Cuire au four",
          text: "Posez les papillotes sur la plaque et enfournez 15 minutes à 200 °C. Le papier gonfle et brunit à peine. Pour des pavés de plus de 3 cm d’épaisseur, comptez 3 minutes de plus.",
          timer: { minutes: 15, label: "Papillotes au four" },
        },
        {
          title: "Vérifier et servir",
          text: "Ouvrez une papillote en vous écartant de la vapeur. La chair est opaque et se sépare en pétales sous la fourchette. Parsemez de persil et pressez le reste du citron.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une petite cuisson à la vapeur",
      text: "L’eau du poisson et des légumes se transforme en vapeur, piégée par le papier. La température autour du cabillaud reste proche de 100 °C, même dans un four à 200 °C : il cuit vite sans sécher ni dorer.",
    },
    {
      title: "Pourquoi la chair s’effeuille",
      text: "Les muscles du poisson sont disposés en feuillets, reliés par un collagène fragile. Vers 55 à 60 °C, ce collagène fond et les feuillets se séparent. Au-delà, ils perdent leur jus.",
    },
  ],
  tips: [
    "Choisissez des pavés de même épaisseur, ils seront prêts ensemble.",
    "Le dos de cabillaud, plus épais, se dessèche moins que le bout de queue.",
    "Les papillotes se préparent 3 heures avant et attendent au réfrigérateur : ajoutez alors 2 minutes de cuisson.",
    "Chacun ouvre la sienne à table, c’est là que le parfum sort.",
  ],
  mistakes: [
    "Mettre les carottes crues : elles restent dures. Passez-les d’abord 3 minutes à la poêle.",
    "Serrer le papier contre le poisson : la vapeur ne circule pas et la cuisson est inégale. Laissez du volume.",
    "Prolonger la cuisson par prudence : le cabillaud devient sec et cotonneux. Vérifiez dès 15 minutes.",
    "Utiliser de l’aluminium avec du citron : l’acide attaque le métal. Préférez le papier cuisson.",
  ],
  variations: [
    {
      title: "À la crème et à la moutarde",
      text: "Mélangez 4 cuillerées à soupe de crème épaisse et 2 cuillerées à café de moutarde, étalez sur les pavés avant de fermer et supprimez l’huile.",
    },
    {
      title: "Aux saveurs du Sud",
      text: "Remplacez la julienne par 400 g de courgettes en fines rondelles et de tomates cerises, avec des olives noires et du basilic.",
    },
    {
      title: "Avec un autre poisson",
      text: "Lieu noir, merlu ou saumon se préparent de la même façon. Pour le saumon, comptez 12 à 15 minutes selon l’épaisseur.",
    },
  ],
  storage:
    "Le poisson cuit se garde 2 jours au réfrigérateur dans une boîte fermée. Émiettez-le froid dans une salade, ou réchauffez-le doucement, couvert, au four à 120 °C. Un cabillaud déjà décongelé ne se recongèle pas cru.",
  pairing:
    "Un muscadet, blanc sec aux notes de citron et d’embruns, servi à 9 °C ; ou une eau pétillante avec une rondelle de citron. Du riz ou des pommes de terre vapeur complètent l’assiette.",
  faq: [
    {
      q: "Combien de temps cuire un cabillaud en papillote ?",
      a: "15 minutes à 200 °C pour un pavé de 150 g et de 2 à 3 cm d’épaisseur. Au-delà de 3 cm, comptez 18 minutes. La chair doit être opaque et se défaire en pétales.",
    },
    {
      q: "Peut-on utiliser du cabillaud surgelé ?",
      a: "Oui. Décongelez-le une nuit au réfrigérateur sur une grille ou dans une passoire posée sur une assiette, puis épongez-le bien. Cuit encore gelé, il rend beaucoup d’eau et demande environ 10 minutes de plus.",
    },
    {
      q: "Papier cuisson ou aluminium ?",
      a: "Le papier cuisson. Le citron et le sel attaquent l’aluminium, qui peut passer en petite quantité dans l’aliment. Le papier supporte 200 °C sans problème ; vérifiez la température maximale indiquée sur le rouleau.",
    },
    {
      q: "Comment savoir si le poisson est cuit sans tout ouvrir ?",
      a: "Le papier doit être gonflé. Piquez la pointe d’un couteau à travers, au centre du pavé : elle entre sans résistance. Avec un thermomètre, visez 60 °C au cœur.",
    },
    {
      q: "Que servir avec ?",
      a: "Du riz, des pommes de terre vapeur ou une purée. Les légumes sont déjà dans la papillote, il ne manque que de quoi absorber le jus.",
    },
  ],
  nutrition: { calories: 220, protein: 28, fat: 9, saturatedFat: 1, carbs: 6, sugar: 5, fiber: 3, sodium: 640 },
  annotations: { hero: "la chair se défait en pétales", detail: "une julienne déjà attendrie" },
  images: {
    heroAlt:
      "Filet de cabillaud aux herbes sur une julienne de légumes, avec du citron, dans un plat rectangulaire blanc",
    detailAlt: "Cabillaud cru aux herbes posé sur une julienne de carottes et de poireaux, prêt à être emballé",
    credits: {
      hero: {
        photographer: "anjuli_ayer",
        url: "https://www.flickr.com/photos/92546986@N00/3308760003",
        source: "Flickr",
        license: "CC BY-NC 2.0",
      },
      detail: {
        photographer: "anjuli_ayer",
        url: "https://www.flickr.com/photos/92546986@N00/3308758679",
        source: "Flickr",
        license: "CC BY-NC 2.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#E08A3C", onAccent: "#1B1712", ink: "#8F5826", tint: "#FBF1E8", deep: "#160E06", focus: "50% 50%" },
});
