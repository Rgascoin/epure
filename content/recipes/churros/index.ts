import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t churros
 */
export default defineRecipe({
  slug: "churros",
  title: "Churros",
  seoTitle: "Churros maison croustillants, et leur sauce au chocolat",
  tagline: "La douille étoilée n’est pas un décor.",
  description:
    "Churros maison pour 4 : 250 g de farine, 25 cl d’eau bouillante, une douille étoilée et une friture à 180 °C. Une heure, sauce au chocolat comprise.",
  summary:
    "Pour 4 personnes, soit environ 24 churros, versez 25 cl d’eau bouillante salée et huilée sur 250 g de farine, mélangez vivement et laissez reposer 10 minutes. Formez des bâtons de 12 cm à la douille étoilée et faites-les frire 3 à 4 minutes à 180 °C, par cinq ou six. Roulez-les dans le sucre à la cannelle et trempez-les dans une sauce faite de 100 g de chocolat noir et 15 cl de lait. Comptez 1 heure.",
  intro: [
    "Les churros sont des bâtons de pâte frite, striés, craquants dehors et tendres dedans, qu’on roule dans le sucre et qu’on trempe dans du chocolat chaud. La pâte ne contient ni œuf, ni beurre, ni levure : de la farine, de l’eau bouillante, un peu d’huile et du sel.",
    "Ils ratent quand la pâte est trop molle, ou l’huile trop tiède : ils s’aplatissent et se gorgent de gras. Il faut une pâte ferme, qui résiste dans la poche, et une huile contrôlée au thermomètre.",
    "La douille étoilée, elle, ne se remplace pas par une douille lisse. Un bâton lisse emprisonne la vapeur et peut éclater dans l’huile brûlante. Les cannelures évitent cet accident, et c’est aussi ce qui croustille.",
  ],
  category: "Goûter",
  cuisine: "Espagnole",
  keywords: [
    "churros",
    "recette churros",
    "churros maison",
    "pâte à churros",
    "churros sans œuf",
    "churros sans machine",
    "sauce chocolat pour churros",
    "température huile churros",
    "goûter mardi gras",
  ],
  diet: ["vegetarian"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 30, rest: 10 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["mardi-gras"],
  equipment: [
    "casserole haute et lourde de 20 à 22 cm",
    "poche à douille solide",
    "douille étoilée de 10 à 12 mm",
    "thermomètre de cuisson",
    "ciseaux",
    "écumoire ou pince",
    "grille et papier absorbant",
  ],
  ingredients: [
    {
      title: "La pâte",
      items: [
        { qty: 25, unit: "cl", name: "eau", step: 1 },
        { qty: 1, unit: "cas", name: "huile de tournesol", note: "pour la pâte", step: 0.5 },
        { qty: 0.5, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 250, unit: "g", name: "farine T55", step: 10 },
      ],
    },
    {
      title: "La friture et le sucre",
      items: [
        { qty: 1.5, unit: "l", name: "huile de friture", note: "tournesol ou arachide", fixed: true },
        { qty: 60, unit: "g", name: "sucre en poudre", step: 5 },
        { qty: 1, unit: "cac", name: "cannelle moulue", step: 0.5 },
      ],
    },
    {
      title: "La sauce au chocolat",
      items: [
        { qty: 100, unit: "g", name: "chocolat noir", note: "60 à 70 % de cacao, haché", step: 10 },
        { qty: 15, unit: "cl", name: "lait entier", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Bouillir et mélanger",
          text: "Mettez la farine dans un grand saladier. Portez à ébullition l’eau, la cuillère d’huile et le sel, puis versez d’un coup sur la farine. Mélangez aussitôt et vivement avec une cuillère en bois, jusqu’à ce qu’il n’y ait plus de farine sèche. La pâte est épaisse, un peu rugueuse, et se détache des bords.",
          tip: "Mesurez l’eau avant de la chauffer et versez-la dès le premier bouillon : si elle s’évapore, la pâte devient trop dure à pousser.",
        },
        {
          title: "Laisser reposer",
          text: "Couvrez le saladier d’un torchon et laissez la pâte tiédir 10 minutes. Elle doit rester chaude, sans brûler la main à travers la poche. Froide, elle durcit et devient très pénible à dresser.",
          timer: { minutes: 10, label: "Repos de la pâte" },
        },
        {
          title: "Remplir la poche",
          text: "Mettez la douille étoilée dans la poche et remplissez-la à moitié de pâte, en tassant bien pour chasser les poches d’air. Dressez des bâtons de 12 cm sur du papier cuisson et coupez-les aux ciseaux. Vous en obtenez environ 24.",
          tip: "Gardez la douille étoilée, toujours. Des churros lisses, ou qui enferment de l’air, peuvent éclater dans l’huile et projeter des gouttes brûlantes.",
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Fondre le chocolat",
          text: "Mélangez le sucre et la cannelle dans un plat creux. Faites frémir le lait, versez-le sur le chocolat haché, attendez quelques instants, puis remuez du centre vers les bords jusqu’à une sauce lisse. Gardez-la au chaud près du feu, hors de la flamme.",
        },
      ],
    },
    {
      title: "La friture",
      steps: [
        {
          title: "Chauffer l’huile",
          text: "Versez l’huile dans la casserole, sans dépasser la moitié de sa hauteur, et chauffez-la à 180 °C à feu moyen, environ 10 minutes. Vérifiez au thermomètre.",
          timer: { minutes: 10, label: "Chauffe de l’huile" },
          tip: "Restez à côté, manche tourné vers l’intérieur, enfants à distance, et gardez un couvercle à portée de main. Si l’huile fume, coupez le feu.",
        },
        {
          title: "Frire par petites fournées",
          text: "Glissez 5 ou 6 churros au ras de l’huile et faites-les frire 3 à 4 minutes, en les retournant à mi-cuisson. Ils sont prêts quand ils sont dorés, bien raides, et que les bulles se calment autour d’eux. Laissez remonter l’huile à 180 °C avant la fournée suivante.",
          timer: { minutes: 4, label: "Friture d’une fournée" },
        },
        {
          title: "Rouler dans le sucre",
          text: "Égouttez-les quelques secondes sur la grille garnie de papier absorbant, puis roulez-les encore chauds dans le sucre à la cannelle : sur un churro froid, il ne tient pas. Servez aussitôt avec la sauce au chocolat tiède. Laissez l’huile refroidir complètement avant de déplacer la casserole.",
        },
      ],
    },
  ],
  science: [
    {
      title: "L’eau bouillante fait une pâte ferme",
      text: "Versée bouillante, l’eau fait gonfler et gélifier l’amidon de la farine, qui en retient ainsi beaucoup plus qu’à froid. La pâte est assez hydratée pour rester tendre au centre, mais assez ferme pour garder ses stries à la friture.",
    },
    {
      title: "Pourquoi un churro lisse peut éclater",
      text: "Dans l’huile à 180 °C, l’eau de la pâte se change en vapeur, qui prend énormément plus de place. Si une croûte lisse et régulière se forme d’abord, la vapeur reste piégée et la pression monte. Les cannelures donnent une croûte irrégulière et plus de surface, par où la vapeur s’échappe.",
    },
    {
      title: "La température règle le gras",
      text: "À 180 °C, la vapeur qui sort repousse l’huile et la croûte se forme vite. Dans une huile trop tiède, la croûte tarde, la cuisson s’allonge et la surface humide se charge de gras.",
    },
  ],
  tips: [
    "Une poche en tissu ou en plastique épais tient mieux qu’une poche jetable fine : cette pâte est ferme, et elle peut faire craquer la soudure.",
    "Travaillez en deux fois : une poche à moitié pleine se presse bien plus facilement.",
    "Dressez tous les churros avant de chauffer l’huile, vous n’aurez plus qu’à surveiller la friture.",
    "Une bandelette de papier cuisson sous chaque churro aide à le glisser dans l’huile sans le déformer. Retirez-la à la pince dès qu’elle se détache.",
  ],
  mistakes: [
    "Utiliser une douille lisse ou un sac percé d’un trou rond : le churro peut éclater dans l’huile. Sans douille étoilée, faites une autre recette, des gaufres ou des crêpes par exemple.",
    "Une pâte trop molle : les stries s’effacent et les churros s’étalent. Pesez l’eau et la farine ; si la pâte coule, incorporez une cuillère à soupe de farine.",
    "Une huile à moins de 170 °C : les churros sont pâles et gras. Attendez qu’elle remonte entre deux fournées, et n’en mettez pas plus de six.",
    "Les sortir dès qu’ils blondissent : ils ramollissent en refroidissant et restent pâteux au centre. Attendez une vraie couleur dorée.",
  ],
  variations: [
    {
      title: "Au sucre seul",
      text: "Remplacez la cannelle par rien du tout, ou par un sachet de sucre vanillé mélangé aux 60 g de sucre. La pâte et la cuisson ne changent pas.",
    },
    {
      title: "En boucles",
      text: "Dressez des bandes de 18 cm sur le papier et rejoignez les deux bouts en forme de goutte, en les pinçant bien. Comptez 4 minutes de friture, par trois ou quatre.",
    },
    {
      title: "Au caramel",
      text: "Servez-les avec un caramel au beurre salé tiède à la place du chocolat, et roulez-les dans du sucre sans cannelle.",
    },
  ],
  storage:
    "Les churros se mangent dans l’heure, ils ramollissent vite. S’il en reste, gardez-les jusqu’au lendemain à température ambiante, sans les enfermer, puis passez-les 5 minutes au four à 200 °C. La sauce au chocolat se garde 2 jours au réfrigérateur et se réchauffe doucement. Une fois froide et filtrée, l’huile peut resservir pour une friture sucrée.",
  pairing: "Un chocolat chaud bien épais, ou un café noir pour les adultes.",
  faq: [
    {
      q: "Peut-on faire des churros sans machine à churros ?",
      a: "Oui, avec une poche solide et une douille étoilée de 10 à 12 mm. C’est la forme en étoile qui compte. Ne la remplacez pas par une douille lisse ou un sac congélation au coin coupé : un churro lisse peut éclater dans l’huile et vous brûler.",
    },
    {
      q: "Pourquoi les churros éclatent-ils dans l’huile ?",
      a: "La vapeur reste piégée. Cela arrive avec des churros lisses, une pâte mal mélangée ou des bulles d’air dans la poche. Une douille étoilée, une pâte homogène et bien tassée et une huile à 180 °C limitent fortement le risque. Restez tout de même à distance pendant la friture.",
    },
    {
      q: "Quelle température d’huile pour les churros ?",
      a: "180 °C. Plus bas, ils boivent l’huile ; au-delà de 190 °C, ils brunissent avant de cuire au centre. La température chute quand on ajoute la pâte : mesurez-la avant chaque fournée.",
    },
    {
      q: "Peut-on cuire les churros au four ?",
      a: "Non, pas avec cette pâte : sans friture, elle sèche et reste compacte. Les churros au four se font avec une pâte à choux, qui gonfle grâce aux œufs. C’est bon, mais c’est une autre recette, plus proche de l’éclair.",
    },
    {
      q: "Peut-on préparer la pâte à churros à l’avance ?",
      a: "Non, elle durcit en refroidissant et ne passe plus dans la douille. En revanche, les churros crus dressés sur du papier cuisson attendent facilement une demi-heure sous un torchon, le temps de chauffer l’huile.",
    },
    {
      q: "Que faire si l’huile prend feu ?",
      a: "Coupez le feu si vous pouvez l’atteindre, couvrez la casserole avec un couvercle et ne la déplacez pas. Ne jetez jamais d’eau dessus : elle projetterait l’huile enflammée. Si le feu ne s’éteint pas, sortez et appelez le 18 ou le 112.",
    },
  ],
  nutrition: {
    calories: 550,
    protein: 9.7,
    fat: 25.8,
    saturatedFat: 8.5,
    carbs: 70,
    sugar: 24,
    fiber: 5,
    sodium: 260,
  },
  annotations: { hero: "à manger dans l’heure", detail: "les stries croustillent" },
  images: {
    heroAlt:
      "Cornet de churros dorés roulés dans le sucre, à côté d’un ramequin de sauce au chocolat, sur un plateau noir",
    detailAlt: "Churro strié et sucré, le bout trempé dans la sauce au chocolat, devant une pile de churros",
    credits: {
      hero: {
        photographer: "Çiğdem Bilgin",
        url: "https://www.pexels.com/photo/delicious-churros-with-chocolate-dip-on-plate-36361401/",
      },
      detail: { photographer: "K Zoltan", url: "https://www.pexels.com/photo/close-up-shot-of-churros-12035620/" },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#D08A4A",
    onAccent: "#1B1712",
    ink: "#8A4B17",
    tint: "#FBF0E4",
    deep: "#1A110A",
    focus: "42% 55%",
  },
});
