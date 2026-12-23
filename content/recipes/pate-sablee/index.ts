import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pate-sablee",
  title: "Pâte sablée",
  seoTitle: "Pâte sablée maison : friable et facile à foncer",
  tagline: "Friable, sucrée, et fragile à étaler.",
  description:
    "Pâte sablée maison pour une tarte de 24 cm : 200 g de farine, 100 g de beurre, 70 g de sucre glace et un œuf. Repos, fonçage et cuisson à blanc.",
  summary:
    "Pour 8 parts, soit un moule de 24 cm, sablez 200 g de farine avec 100 g de beurre froid, 70 g de sucre glace et une pincée de sel, puis liez avec 1 œuf. Laissez reposer 1 heure au frais, étalez sur 3 mm et cuisez à blanc 30 minutes à 170 °C. Comptez 2 h 05 en tout, dont 20 minutes de travail.",
  intro: [
    "La pâte sablée est celle des tartes au citron, aux fraises et au chocolat : un fond sucré qui s’effrite comme un biscuit. On la cuit presque toujours à blanc, puis on la garnit une fois froide.",
    "Sa qualité est aussi son défaut : elle casse. Une heure de froid, deux feuilles de papier cuisson pour l’étaler, et il n’y a plus de drame. Si elle se déchire quand même, on répare avec les doigts, et rien ne se voit.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "pâte sablée",
    "recette pâte sablée",
    "pâte sablée maison",
    "pâte à tarte sucrée",
    "fond de tarte sablé",
    "pâte sablée sucre glace",
    "cuisson à blanc pâte sablée",
  ],
  diet: ["vegetarian"],
  servings: 8,
  servingsLabel: { one: "part", other: "parts" },
  times: { prep: 20, cook: 30, rest: 75 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "saladier",
    "rouleau à pâtisserie",
    "cercle ou moule à tarte de 24 cm",
    "papier cuisson et billes de cuisson (ou haricots secs)",
    "grille",
  ],
  ingredients: [
    {
      items: [
        { qty: 200, unit: "g", name: "farine T55", step: 10 },
        { qty: 70, unit: "g", name: "sucre glace", step: 5 },
        { qty: 1, unit: "pincee", name: "sel fin", step: 1 },
        { qty: 100, unit: "g", name: "beurre doux", note: "froid, en dés", step: 5 },
        { qty: 1, name: "œuf", plural: "œufs", note: "moyen, environ {50 g}, battu", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Sabler le mélange",
          text: "Tamisez la farine et le sucre glace dans le saladier, ajoutez le sel et le beurre froid. Frottez du bout des doigts jusqu’à ce que le beurre ait disparu et que le mélange coule comme du sable fin.",
        },
        {
          title: "Ajouter l’œuf",
          text: "Versez l’œuf battu au centre et mélangez à la fourchette. Rassemblez la pâte à la main, puis écrasez-la une ou deux fois sous la paume pour la rendre homogène. Arrêtez dès qu’il n’y a plus de traces de farine.",
          tip: "Elle est un peu collante à ce stade. N’ajoutez pas de farine : le froid va la raffermir.",
        },
        {
          title: "Reposer une heure",
          text: "Aplatissez la pâte en un disque de 2 cm, filmez et laissez 1 heure au réfrigérateur. Elle doit être ferme, mais céder sous le pouce.",
          timer: { minutes: 60, label: "Repos de la pâte" },
        },
      ],
    },
    {
      title: "Le fond de tarte",
      steps: [
        {
          title: "Étaler et foncer",
          text: "Étalez la pâte sur 3 mm entre deux feuilles de papier cuisson. Retirez la feuille du dessus, retournez la pâte sur le moule et décollez la seconde. Poussez-la dans l’angle, réparez les déchirures avec les chutes, coupez les bords et piquez le fond.",
          tip: "Trop molle pour être déplacée ? Glissez-la quelques instants au congélateur, à plat, avec son papier.",
        },
        {
          title: "Durcir au congélateur",
          text: "Mettez le moule garni 15 minutes au congélateur. Pendant ce temps, préchauffez le four à 170 °C, chaleur tournante.",
          timer: { minutes: 15, label: "Moule au congélateur" },
        },
        {
          title: "Cuire à blanc",
          text: "Couvrez de papier cuisson, remplissez de billes jusqu’en haut et enfournez pour 20 minutes. Les bords doivent être fermes et à peine blonds.",
          timer: { minutes: 20, label: "À blanc, avec les billes" },
        },
        {
          title: "Dorer le fond",
          text: "Retirez les billes et le papier, puis poursuivez 8 à 10 minutes. La pâte est cuite quand elle est blonde partout, fond compris. Elle reste souple tant qu’elle est chaude et durcit en refroidissant.",
          timer: { minutes: 10, label: "À blanc, sans les billes" },
        },
        {
          title: "Refroidir avant de garnir",
          text: "Laissez le fond tiédir dans son moule, puis démoulez-le sur une grille. Attendez qu’il soit complètement froid avant d’y mettre une crème.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi elle s’effrite",
      text: "Le beurre, frotté longuement, enrobe les grains de farine et les isole de l’eau de l’œuf. Le gluten se forme mal, et la pâte cuite se brise au lieu de résister. C’est l’inverse de ce qu’on cherche dans un pain.",
    },
    {
      title: "Le rôle du sucre glace",
      text: "Très fin, il se dissout dans le peu d’eau apporté par l’œuf et donne une pâte lisse, au grain serré. Avec du sucre en poudre, la pâte est plus croquante et un peu plus granuleuse. Le sucre favorise aussi la coloration : on cuit donc moins fort qu’une pâte brisée.",
    },
  ],
  tips: [
    "Préparez une double dose et congelez-en la moitié : elle supporte très bien le froid.",
    "Avec un cercle posé sur une plaque perforée, la pâte cuit plus régulièrement et tient souvent sans billes.",
    "Une garniture très humide attend dehors : garnissez le fond le jour même, au plus près du service.",
    "Les chutes font de bons sablés : 12 minutes environ à 170 °C, sur une plaque.",
  ],
  mistakes: [
    "Étaler une pâte à peine sortie du saladier : elle colle et se déchire. L’heure de repos n’est pas décorative.",
    "Démouler à chaud : le fond casse net. Attendez qu’il ait durci.",
    "Cuire à 200 °C comme une pâte brisée : le sucre brunit avant que le fond soit sec.",
    "Garnir un fond encore tiède : la crème se détend et la pâte ramollit.",
  ],
  variations: [
    {
      title: "Aux amandes",
      text: "Remplacez 30 g de farine par 30 g de poudre d’amandes. La pâte est plus parfumée et encore plus friable. Elle contient alors des fruits à coque : signalez-le à vos invités.",
    },
    {
      title: "Au cacao",
      text: "Remplacez 20 g de farine par 20 g de cacao non sucré tamisé. La couleur ne vous aide plus à juger la cuisson : fiez-vous au fond, qui doit être mat et ferme.",
    },
    {
      title: "Au citron ou à la vanille",
      text: "Frottez le zeste fin d’un citron, ou les graines d’une demi-gousse de vanille, avec le sucre glace avant de commencer.",
    },
  ],
  storage:
    "La pâte crue se garde 2 jours au réfrigérateur, filmée, ou 2 mois au congélateur. Un fond cuit et vide tient 2 jours dans une boîte hermétique, à température ambiante. Une fois garni de crème, il se garde au réfrigérateur et se mange dans les 24 heures.",
  faq: [
    {
      q: "Pourquoi ma pâte sablée se casse-t-elle ?",
      a: "Parce qu’elle est trop froide, ou qu’elle manque d’un peu de liant. Laissez-la 5 à 10 minutes à température ambiante avant de l’étaler. Si elle se fend encore, réparez directement dans le moule : la pâte se ressoude sous les doigts.",
    },
    {
      q: "Pâte sablée ou pâte sucrée, quelle différence ?",
      a: "Surtout la méthode. Pour la pâte sablée, on frotte le beurre froid avec la farine. Pour la pâte sucrée, on crème le beurre mou avec le sucre, puis on ajoute l’œuf et la farine. La première est plus friable, la seconde plus lisse et plus solide.",
    },
    {
      q: "Peut-on faire une pâte sablée sans œuf ?",
      a: "Oui. Remplacez l’œuf par 30 à 40 ml de lait ou d’eau froide, versés peu à peu. La pâte est un peu plus fragile, mais elle se tient.",
    },
    {
      q: "Peut-on la garnir et la cuire en une fois ?",
      a: "Oui, si la garniture cuit au moins 35 minutes, comme une crème d’amandes. Pour une crème au citron ou une crème pâtissière, qui se posent sur un fond cuit, passez toujours par la cuisson à blanc.",
    },
    {
      q: "Comment empêcher les bords de retomber ?",
      a: "Passez le moule garni 15 minutes au congélateur, puis remplissez-le de billes jusqu’en haut des bords. Une couche de billes au fond seulement ne retient rien.",
    },
  ],
  nutrition: { calories: 225, protein: 3, fat: 11, saturatedFat: 7, carbs: 27, sugar: 9, fiber: 1, sodium: 40 },
  annotations: { hero: "blonde, jamais brune", detail: "garnir une fois bien froid" },
  images: {
    heroAlt: "Petits fonds de tartelettes en pâte sablée, cuits et blonds, empilés dans un sachet de papier brun",
    detailAlt: "Mini-fonds de tartelettes en pâte sablée, vides et cannelés, alignés sur un fond vert",
    credits: {
      hero: {
        photographer: "Valeria Boltneva",
        url: "https://www.pexels.com/photo/delicious-mini-tart-shells-in-brown-paper-cup-36372525/",
      },
      detail: {
        photographer: "Nataliya Vaitkevich",
        url: "https://www.pexels.com/photo/mini-tart-shells-on-green-background-5794859/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#D9A05B", onAccent: "#1B1712", ink: "#7E5D35", tint: "#FAF4EB", deep: "#161009", focus: "50% 45%" },
});
