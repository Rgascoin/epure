import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "cacio-e-pepe",
  title: "Cacio e pepe",
  seoTitle: "Cacio e pepe : la sauce au pecorino sans grumeaux",
  tagline: "Trois ingrédients et un peu de patience.",
  description:
    "Cacio e pepe pour 4 : 400 g de spaghetti, 200 g de pecorino romano, du poivre grillé. La méthode hors du feu pour une sauce lisse, en 25 minutes.",
  summary:
    "Pour 4 personnes, comptez 400 g de spaghetti, 200 g de pecorino romano râpé très fin et 2 cuillerées à café de poivre en grains, grillé puis concassé. Délayez le fromage avec 120 ml d’eau de cuisson tiédie, finissez les pâtes dans la poêle avec le poivre, coupez le feu, attendez une minute et mélangez vivement. L’ensemble demande 25 minutes, sans crème ni beurre.",
  intro: [
    "Du fromage, du poivre, des pâtes : le cacio e pepe romain n’a rien d’autre à offrir, et rien pour cacher un raté. La sauce doit napper les spaghetti comme une crème, alors qu’il n’y a pas de crème.",
    "Tout se joue sur la température. Trop chaud, le pecorino file et fait des paquets au fond de la poêle. On le délaie donc à part, avec une eau tiédie, et on l’ajoute hors du feu.",
  ],
  category: "Plat",
  cuisine: "Italienne",
  keywords: [
    "cacio e pepe",
    "recette cacio e pepe",
    "pâtes cacio e pepe",
    "spaghetti au pecorino",
    "pâtes au fromage et au poivre",
    "cacio e pepe sans grumeaux",
  ],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 15 },
  difficulty: "Facile",
  cost: "€€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "grande casserole de 3 à 4 l",
    "grande poêle ou sauteuse de 28 cm",
    "râpe fine",
    "mortier, ou rouleau à pâtisserie",
    "saladier",
    "pince de cuisine",
  ],
  ingredients: [
    {
      items: [
        { qty: 400, unit: "g", name: "spaghetti", note: "ou tonnarelli", step: 25 },
        { qty: 200, unit: "g", name: "pecorino romano", note: "en morceau, à râper", step: 10 },
        { qty: 2, unit: "cac", name: "poivre noir en grains", step: 1 },
        { qty: 10, unit: "g", name: "gros sel", note: "pour l’eau des pâtes", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Le fromage et le poivre",
      steps: [
        {
          title: "Râper le pecorino",
          text: "Râpez {200 g} de pecorino au plus fin, jusqu’à obtenir une poudre légère, et mettez-la dans le saladier. Gardez-en {2 cuillerées à soupe} pour la fin. Laissez le reste à température ambiante pendant que l’eau chauffe.",
          tip: "Le fromage vendu râpé contient souvent un antiagglomérant et ses brins sont trop gros : il fond mal.",
        },
        {
          title: "Griller le poivre",
          text: "Faites chauffer le poivre à sec dans la poêle, à feu moyen, 2 minutes, jusqu’à ce qu’il sente fort. Concassez-le au mortier : il faut des éclats, pas de la poudre. Remettez-en les trois quarts dans la poêle, hors du feu.",
          timer: { minutes: 2, label: "Poivre grillé" },
        },
      ],
    },
    {
      title: "Les pâtes et la sauce",
      steps: [
        {
          title: "Cuire les pâtes",
          text: "Portez {=2 l} d’eau à ébullition avec {=10 g} de gros sel, soit moins de sel que d’habitude car le pecorino est très salé. Plongez les pâtes et retirez-les 2 minutes avant la fin indiquée sur le paquet, après 8 minutes environ. Avant d’égoutter, prélevez encore {300 ml} de leur eau.",
          timer: { minutes: 8, label: "Pâtes très fermes" },
          tip: "Peu d’eau pour beaucoup de pâtes : elle se charge en amidon, et c’est l’amidon qui tient la sauce.",
        },
        {
          title: "Délayer le fromage",
          text: "Pendant que les pâtes cuisent, prélevez {120 ml} de leur eau à mi-cuisson et laissez-la tiédir 3 minutes dans un bol. Versez-la peu à peu sur le pecorino en fouettant, jusqu’à une pâte lisse qui ressemble à un yaourt épais. L’eau doit être chaude au doigt sans brûler.",
          timer: { minutes: 3, label: "L’eau tiédit" },
        },
        {
          title: "Finir les pâtes",
          text: "Versez {200 ml} d’eau de cuisson sur le poivre et portez à frémissement. Ajoutez les pâtes et remuez 2 minutes à feu moyen. Il doit rester un fond de liquide trouble dans la poêle.",
          timer: { minutes: 2, label: "Pâtes dans la poêle" },
        },
        {
          title: "Lier hors du feu",
          text: "Coupez le feu, éloignez la poêle et attendez une minute. Versez la pâte de fromage et mélangez vivement à la pince, en soulevant les spaghetti, jusqu’à ce que la sauce nappe. Trop épaisse, détendez-la avec un filet d’eau de cuisson tiède.",
          timer: { minutes: 1, label: "Poêle hors du feu" },
        },
        {
          title: "Servir aussitôt",
          text: "Répartissez dans des assiettes tièdes. Parsemez du reste de poivre et du pecorino gardé de côté. La sauce fige en refroidissant : tout le monde doit déjà être à table.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le fromage fait des grumeaux",
      text: "Chauffées trop fort, les protéines du pecorino se resserrent, s’accrochent entre elles et laissent partir l’eau et le gras. On obtient des paquets élastiques dans un liquide clair. Sous 65 °C environ, elles restent dispersées et la sauce reste lisse.",
    },
    {
      title: "Le rôle de l’amidon",
      text: "Les pâtes libèrent de l’amidon dans leur eau. Il épaissit le liquide et se glisse entre les protéines du fromage, ce qui les empêche de s’agglutiner. Une eau de cuisson bien trouble pardonne donc davantage les petits écarts de température.",
    },
  ],
  tips: [
    "Râpez le pecorino vous-même, au plus fin : plus la poudre est légère, plus vite elle se délaie.",
    "Tiédissez les assiettes à l’eau chaude. Une assiette froide fige la sauce en deux minutes.",
    "Gardez toujours un verre d’eau de cuisson à portée de main : elle rattrape une sauce trop serrée.",
    "Goûtez avant de saler : le pecorino romano apporte presque tout le sel du plat.",
  ],
  mistakes: [
    "Ajouter le fromage sur le feu : il file et forme des paquets. Coupez le feu et attendez une minute.",
    "Verser le pecorino en poudre directement sur les pâtes : il fond par plaques. Délayez-le d’abord à l’eau tiède.",
    "Cuire les pâtes dans un très grand volume d’eau : l’amidon est trop dilué pour lier. Deux litres suffisent pour 400 g.",
    "Saler l’eau comme d’habitude : avec le pecorino, le plat devient trop salé.",
  ],
  variations: [
    {
      title: "Avec un filet de sécurité",
      text: "Délayez 5 g de fécule de maïs dans 50 ml d’eau froide, chauffez en remuant jusqu’à obtenir un gel, laissez tiédir et mélangez-le au pecorino avec 70 ml d’eau tiède. La fécule stabilise la sauce, qui supporte mieux la chaleur.",
    },
    {
      title: "Pecorino et parmesan",
      text: "Remplacez la moitié du pecorino par du parmesan râpé très fin. C’est moins salé et plus doux ; ce n’est plus tout à fait la recette romaine.",
    },
    {
      title: "Avec des pâtes courtes",
      text: "Des rigatoni conviennent aussi : comptez leur temps de cuisson moins 2 minutes et mélangez à la cuillère en bois.",
    },
  ],
  storage:
    "Le cacio e pepe se mange à la minute. Au réfrigérateur, la sauce fige puis tranche quand on la réchauffe. S’il en reste, gardez-le 2 jours au froid et faites-le dorer à la poêle avec un œuf battu, en galette de pâtes bien cuite.",
  pairing:
    "Un frascati, blanc sec du Latium aux notes de fleurs blanches et d’amande, servi à 10 °C ; ou une eau pétillante avec un zeste de citron. À côté, une salade de roquette ou d’endives.",
  faq: [
    {
      q: "Pourquoi mon cacio e pepe fait-il des grumeaux ?",
      a: "Parce que le fromage a eu trop chaud. Au-delà de 65 °C environ, ses protéines se resserrent en paquets. Délayez le pecorino à part avec une eau tiédie, coupez le feu et attendez une minute avant de le verser sur les pâtes.",
    },
    {
      q: "Peut-on rattraper une sauce qui a tranché ?",
      a: "En partie. Sortez les pâtes, mixez la sauce au mixeur plongeant avec 2 ou 3 cuillerées à soupe d’eau de cuisson tiède, puis remettez les pâtes hors du feu. Elle redevient lisse si les grumeaux ne sont pas encore durs.",
    },
    {
      q: "Peut-on remplacer le pecorino par du parmesan ?",
      a: "Oui. Le parmesan est moins salé et moins piquant, et la sauce se fait de la même façon. Dans ce cas, salez un peu plus l’eau des pâtes. La recette romaine se fait avec du pecorino romano, au lait de brebis.",
    },
    {
      q: "Faut-il mettre de la crème ou du beurre ?",
      a: "Non. L’onctuosité vient du fromage et de l’amidon de l’eau de cuisson. Une noix de beurre rend la sauce plus stable, mais elle adoucit le goût du pecorino et du poivre.",
    },
    {
      q: "Le cacio e pepe est-il végétarien ?",
      a: "Pas au sens strict. Le pecorino romano est fait avec de la présure animale, comme le parmesan. Pour un plat végétarien, prenez un fromage de brebis sec dont l’étiquette indique une présure microbienne ou végétale.",
    },
  ],
  nutrition: { calories: 550, protein: 26, fat: 17, saturatedFat: 10, carbs: 71, sugar: 3, fiber: 4, sodium: 1100 },
  annotations: { hero: "pecorino râpé au tout dernier moment", detail: "une sauce sans goutte de crème" },
  images: {
    heroAlt:
      "Bol blanc de spaghetti cacio e pepe couverts de fromage râpé et de poivre, un morceau de fromage et des grains de poivre à côté",
    detailAlt: "Pâtes épaisses enrobées d’une sauce claire au fromage et au poivre, dans une assiette",
    credits: {
      hero: {
        photographer: "Popo le Chien",
        url: "https://commons.wikimedia.org/wiki/File:Cacio_e_pepe.jpg",
        source: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
      },
      detail: {
        photographer: "fabulousfabs",
        url: "https://www.flickr.com/photos/14315427@N00/7315598578",
        source: "Flickr",
        license: "CC BY-NC 2.0",
      },
    },
  },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  hero,
  detail,
  theme: { accent: "#D9B25A", onAccent: "#1B1712", ink: "#756031", tint: "#FAF6EB", deep: "#161209", focus: "62% 50%" },
});
