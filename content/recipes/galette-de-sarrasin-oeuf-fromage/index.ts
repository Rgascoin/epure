import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "galette-de-sarrasin-oeuf-fromage",
  title: "Galette de sarrasin œuf et fromage",
  seoTitle: "Galette de sarrasin œuf fromage, sans jambon",
  tagline: "Le jaune coule quand on coupe.",
  description:
    "Galettes de sarrasin œuf et fromage pour 4 : galettes toutes prêtes, emmental, oignon rouge et un œuf cuit au centre. Le dîner est prêt en 30 minutes.",
  summary:
    "Pour 4 personnes, prenez 4 galettes de sarrasin toutes prêtes, 4 œufs, 160 g d’emmental râpé et un oignon rouge. Chauffez une galette dans une poêle beurrée, cassez l’œuf au centre, entourez-le de fromage et d’oignon, couvrez 3 minutes, puis rabattez les bords. Comptez 5 minutes par galette et 30 minutes en tout, avec une salade verte.",
  intro: [
    "Avec un paquet de galettes au frais, le dîner tient dans la porte du réfrigérateur : des œufs, du fromage, un oignon. La galette doit croustiller sur les bords et rester souple au centre.",
    "Le seul point délicat est l’œuf. Le blanc doit être pris et le jaune rester coulant : un couvercle posé 3 minutes règle la question.",
  ],
  category: "Plat",
  cuisine: "Bretonne",
  keywords: [
    "galette de sarrasin œuf fromage",
    "galette œuf fromage",
    "galette bretonne garnie",
    "galette de sarrasin garniture",
    "galette végétarienne",
    "galette du commerce recette",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 8, cook: 22 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["chandeleur"],
  equipment: ["poêle plate ou crêpière de 28 à 30 cm", "couvercle large", "spatule souple", "petite poêle"],
  ingredients: [
    {
      title: "Les galettes",
      items: [
        { qty: 4, name: "galette de sarrasin", plural: "galettes de sarrasin", note: "toutes prêtes", step: 1 },
        { qty: 4, name: "œuf", plural: "œufs", step: 1 },
        { qty: 160, unit: "g", name: "emmental râpé", step: 10 },
        { qty: 1, name: "oignon rouge", plural: "oignons rouges", step: 1 },
        { qty: 40, unit: "g", name: "beurre demi-sel", step: 5 },
        { qty: 1, unit: "pincee", name: "poivre noir", step: 1 },
      ],
    },
    { title: "À côté", items: [{ qty: 150, unit: "g", name: "salade verte", note: "lavée et essorée", step: 25 }] },
  ],
  method: [
    {
      title: "La garniture",
      steps: [
        {
          title: "Attendrir l’oignon",
          text: "Coupez l’oignon en rondelles fines. Faites-les fondre 5 minutes à feu moyen dans la petite poêle avec {10 g} de beurre. Elles sont souples et gardent leur couleur.",
          timer: { minutes: 5, label: "Oignon fondant" },
        },
        {
          title: "Tout préparer",
          text: "Sortez le fromage, les œufs et le reste du beurre, coupé en petits morceaux. Séparez les galettes délicatement : froides, elles se déchirent facilement.",
          tip: "Des galettes trop raides s’assouplissent en 20 secondes au micro-ondes, sous un linge humide.",
        },
      ],
    },
    {
      title: "Les galettes",
      steps: [
        {
          title: "Chauffer la galette",
          text: "Faites mousser une noisette de beurre dans la grande poêle à feu moyen. Posez une galette, face lisse dessous, et laissez-la chauffer une minute.",
          timer: { minutes: 1, label: "La galette chauffe" },
        },
        {
          title: "Garnir et couvrir",
          text: "Cassez un œuf au centre et étalez un peu le blanc avec la spatule, sans toucher au jaune. Répartissez le fromage et l’oignon autour. Couvrez 3 minutes : le blanc est opaque, le fromage a fondu.",
          timer: { minutes: 3, label: "Œuf sous le couvercle" },
        },
        {
          title: "Plier et dorer",
          text: "Retirez le couvercle. Rabattez les quatre bords vers le centre en laissant le jaune visible. Glissez un peu de beurre sous la galette et laissez-la croustiller une minute.",
          timer: { minutes: 1, label: "Bords croustillants" },
        },
        {
          title: "Servir et recommencer",
          text: "Poivrez et servez avec la salade. Recommencez avec les autres galettes. Pour manger tous ensemble, gardez les premières au four à 100 °C : le jaune prendra un peu.",
        },
      ],
    },
  ],
  science: [
    {
      title: "À quoi sert le couvercle",
      text: "Il retient la vapeur, qui cuit le dessus du blanc pendant que la poêle cuit le dessous. Sans lui, il faut attendre si longtemps que le jaune durcit et que la galette sèche.",
    },
    {
      title: "Pourquoi les bords croustillent",
      text: "La pâte cuite contient encore de l’eau. Au contact du beurre chaud, elle s’évapore sur les bords, plus fins, et l’amidon du sarrasin devient cassant.",
    },
  ],
  tips: [
    "Cassez l’œuf dans une tasse avant de le verser : pas de coquille, et le jaune arrive entier.",
    "Avec deux poêles, le dîner est prêt deux fois plus vite.",
    "Gardez le fromage à distance du bord, il brûlerait sur la poêle.",
    "Du beurre demi-sel suffit à saler l’ensemble.",
  ],
  mistakes: [
    "Mettre un feu trop vif : la galette noircit avant que le blanc soit pris. Restez à feu moyen.",
    "Laisser le couvercle trop longtemps : la vapeur ramollit la galette et cuit le jaune. Trois minutes suffisent.",
    "Surcharger : au-delà de 40 g de fromage par galette, elle se déchire au pliage.",
  ],
  variations: [
    {
      title: "La complète",
      text: "Ajoutez une tranche de jambon cuit sur la galette avant de casser l’œuf. C’est la garniture la plus connue en crêperie.",
    },
    {
      title: "Aux champignons",
      text: "Faites sauter 250 g de champignons émincés 6 minutes avec l’oignon et répartissez-les autour des œufs.",
    },
    {
      title: "Aux poireaux",
      text: "Remplacez l’oignon par 2 blancs de poireau émincés, fondus 10 minutes au beurre, avec une cuillerée de crème.",
    },
  ],
  storage:
    "Une galette garnie se mange tout de suite. Les galettes nature, elles, se gardent au réfrigérateur jusqu’à la date du paquet, 2 jours une fois ouvert, et se congèlent bien avec une feuille de papier cuisson entre chacune.",
  pairing:
    "Un cidre brut de Bretagne, aux notes de pomme mûre, servi à 9 °C ; ou un jus de pomme pétillant, sans alcool. Une salade verte à la vinaigrette moutardée suffit à côté.",
  faq: [
    {
      q: "Comment réchauffer une galette de sarrasin du commerce ?",
      a: "À la poêle, à feu moyen, avec une noisette de beurre, une minute de chaque côté. Elle redevient souple au centre et croustillante sur les bords. Au micro-ondes, elle reste molle.",
    },
    {
      q: "Comment garder le jaune coulant ?",
      a: "Cuisez l’œuf 3 minutes sous un couvercle, à feu moyen, puis retirez-le aussitôt. Un jaune coulant n’est pas assez cuit pour les femmes enceintes, les jeunes enfants et les personnes âgées ou fragiles : pour elles, laissez 3 minutes de plus.",
    },
    {
      q: "Les galettes de sarrasin sont-elles sans gluten ?",
      a: "Le sarrasin n’en contient pas, mais beaucoup de galettes du commerce ajoutent de la farine de blé. Lisez l’étiquette et cherchez la mention « sans gluten » si vous devez l’éviter.",
    },
    {
      q: "Quel fromage choisir ?",
      a: "De l’emmental ou du comté, qui fondent bien. De la raclette ou un fromage de chèvre conviennent aussi. Râpez-le ou coupez-le finement, il doit fondre en 3 minutes.",
    },
  ],
  nutrition: { calories: 470, protein: 24, fat: 28, saturatedFat: 15, carbs: 30, sugar: 3, fiber: 4, sodium: 530 },
  annotations: { hero: "le fromage fond autour de l’œuf", detail: "du fromage râpé à la minute" },
  images: {
    heroAlt: "Galette de sarrasin garnie d’œuf, de fromage fondu et d’oignon rouge, bords repliés, dans une assiette",
    detailAlt: "Copeaux de fromage à pâte dure sortant d’une râpe en métal",
    credits: {
      hero: {
        photographer: "fritish",
        url: "https://www.flickr.com/photos/31752098@N03/3899213332",
        source: "Flickr",
        license: "CC BY-NC-SA 2.0",
      },
      detail: {
        photographer: "Klaus Nielsen",
        url: "https://www.pexels.com/photo/delicious-hard-cheese-grating-in-kitchen-6287524/",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#A8784A", onAccent: "#1B1712", ink: "#835E3A", tint: "#F5EFE9", deep: "#110C07", focus: "50% 50%" },
});
