import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pate-a-choux",
  title: "Pâte à choux",
  seoTitle: "Pâte à choux inratable : des choux qui gonflent",
  tagline: "Le dernier œuf se verse à l’œil.",
  description:
    "Pâte à choux pour 25 petits choux : 20 cl d’eau et de lait, 90 g de beurre, 120 g de farine, 4 œufs. Les repères pour qu’ils gonflent et tiennent.",
  summary:
    "Pour 25 choux de 5 cm, portez à ébullition 10 cl d’eau et 10 cl de lait avec 90 g de beurre, ajoutez 120 g de farine d’un coup et desséchez 1 minute sur le feu. Incorporez 4 œufs battus peu à peu, pochez et cuisez 35 minutes à 170 °C sans ouvrir la porte. Comptez 1 h 15 en tout.",
  intro: [
    "Éclairs, profiteroles, chouquettes, gougères : tout part de cette pâte cuite deux fois, à la casserole puis au four. Il n’y a pas de levure. Les choux gonflent à la vapeur, et c’est leur croûte qui les empêche de retomber.",
    "La seule vraie difficulté est de savoir quand arrêter les œufs. Leur poids varie, l’évaporation aussi : aucune recette ne tombe juste à chaque fois. On garde donc un peu d’œuf battu et on regarde la pâte.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "pâte à choux",
    "recette pâte à choux",
    "pâte à choux maison",
    "choux qui gonflent",
    "pâte à choux inratable",
    "cuisson pâte à choux",
    "petits choux",
  ],
  diet: ["vegetarian"],
  servings: 25,
  servingsLabel: { one: "chou", other: "choux" },
  times: { prep: 25, cook: 50 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "casserole à fond épais",
    "spatule solide",
    "poche et douille unie de 12 mm",
    "deux plaques et du papier cuisson",
  ],
  ingredients: [
    {
      items: [
        { qty: 10, unit: "cl", name: "eau", step: 1 },
        { qty: 10, unit: "cl", name: "lait entier", step: 1 },
        { qty: 90, unit: "g", name: "beurre doux", note: "en petits dés", step: 5 },
        { qty: 1, unit: "cac", name: "sucre en poudre", note: "à supprimer pour des choux salés", step: 0.5 },
        { qty: 0.5, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 120, unit: "g", name: "farine T55", note: "tamisée", step: 5 },
        { qty: 4, name: "œuf", plural: "œufs", note: "environ {200 g} sans la coquille, battus", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Faire bouillir le liquide",
          text: "Dans la casserole, chauffez l’eau, le lait, le beurre, le sucre et le sel à feu moyen. Le beurre doit être entièrement fondu quand l’ébullition arrive. Retirez aussitôt du feu.",
          tip: "Coupez le beurre petit : si l’eau bout longtemps en l’attendant, elle s’évapore et les proportions changent.",
        },
        {
          title: "Dessécher la panade",
          text: "Versez la farine d’un coup et mélangez vivement jusqu’à former une boule. Remettez sur feu doux 1 minute en écrasant la pâte contre la casserole. Elle est prête quand elle se détache des parois et laisse une fine pellicule au fond.",
          timer: { minutes: 1, label: "Dessèchement de la pâte" },
        },
        {
          title: "Tiédir la pâte",
          text: "Mettez la pâte dans un saladier et étalez-la contre les parois. Laissez-la perdre sa chaleur 5 minutes, en remuant de temps en temps : trop chaude, elle cuirait les œufs. Préchauffez le four à 170 °C, chaleur tournante.",
          timer: { minutes: 5, label: "La pâte tiédit" },
        },
        {
          title: "Incorporer les œufs",
          text: "Ajoutez les œufs battus en quatre fois, en mélangeant jusqu’à ce que la pâte redevienne lisse. Versez la dernière part cuillerée par cuillerée. Arrêtez quand la pâte brille et tombe de la spatule en formant une pointe souple, comme un bec d’oiseau.",
          tip: "Un sillon tracé au doigt doit se refermer lentement. S’il reste ouvert, ajoutez encore un peu d’œuf.",
        },
      ],
    },
    {
      title: "Les choux",
      steps: [
        {
          title: "Pocher les choux",
          text: "Pochez des boules de 4 cm sur le papier cuisson, à 4 cm les unes des autres, douille droite et immobile. Aplatissez les pointes avec un doigt mouillé.",
        },
        {
          title: "Cuire sans ouvrir",
          text: "Enfournez pour 30 à 35 minutes. N’ouvrez pas la porte pendant les 25 premières. Les choux sont cuits quand ils sont bien dorés, jusque dans les fissures, et légers dans la main.",
          timer: { minutes: 35, label: "Cuisson des choux" },
          tip: "Un chou encore pâle retombe toujours. Dans le doute, laissez cuire un peu plus.",
        },
        {
          title: "Sécher les choux",
          text: "Éteignez le four, coincez une cuillère en bois dans la porte et laissez sécher 10 minutes. Posez ensuite les choux sur une grille et garnissez-les une fois froids.",
          timer: { minutes: 10, label: "Séchage, porte entrouverte" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Ce qui fait gonfler les choux",
      text: "La pâte contient beaucoup d’eau. Au four, elle devient vapeur et pousse la pâte de l’intérieur, comme un ballon. L’amidon et les protéines de l’œuf figent ensuite cette coque creuse. Si on ouvre trop tôt, la vapeur retombe avant que la coque soit prise.",
    },
    {
      title: "Pourquoi cuire la farine d’abord",
      text: "Dans le liquide bouillant, l’amidon gonfle et retient l’eau. La pâte peut alors absorber beaucoup d’œuf sans devenir liquide. Le dessèchement retire l’eau en trop, ce qui laisse la place aux œufs.",
    },
  ],
  tips: [
    "Battez et pesez les œufs avant de commencer : on dose mieux un liquide qu’un œuf entier.",
    "Le lait donne des choux plus dorés et plus tendres. Tout à l’eau, ils sont plus secs et plus croquants.",
    "Tracez des cercles de 4 cm sous le papier cuisson pour des choux réguliers, qui cuisent ensemble.",
    "Pour garnir sans couper, percez le dessous avec une petite douille et remplissez à la poche.",
  ],
  mistakes: [
    "Ajouter tous les œufs d’un coup : la pâte tranche et devient trop liquide sans qu’on puisse revenir en arrière.",
    "Ouvrir le four pour vérifier : les choux s’affaissent et ne remontent pas.",
    "Sortir les choux dès qu’ils sont blonds : l’intérieur humide les fait retomber en refroidissant.",
    "Garnir à l’avance : la crème ramollit la croûte en quelques heures.",
  ],
  variations: [
    {
      title: "Choux au craquelin",
      text: "Mélangez 50 g de beurre mou, 50 g de cassonade et 50 g de farine. Étalez sur 2 mm entre deux papiers, durcissez au congélateur et posez un disque de 4 cm sur chaque chou avant la cuisson. Ils montent plus ronds.",
    },
    {
      title: "Pâte à choux salée",
      text: "Supprimez le sucre, remplacez le lait par de l’eau et ajoutez 100 g de comté râpé à la fin : ce sont des gougères.",
    },
    {
      title: "Éclairs et couronnes",
      text: "Pochez des boudins de 12 cm pour des éclairs, ou deux anneaux accolés pour un paris-brest. Comptez 5 à 10 minutes de cuisson en plus.",
    },
  ],
  storage:
    "La pâte crue se poche tout de suite, ou attend 24 heures au réfrigérateur dans la poche fermée. Les choux cuits et vides se gardent 24 heures dans une boîte, ou 2 mois au congélateur : repassez-les 5 minutes à 160 °C pour les rendre croustillants. Une fois garnis de crème, gardez-les au froid et mangez-les dans la journée.",
  faq: [
    {
      q: "Pourquoi mes choux ne gonflent-ils pas ?",
      a: "La pâte est trop liquide ou trop sèche. Trop d’œuf, elle s’étale ; pas assez, la croûte se fige avant de monter. Visez la pointe en bec d’oiseau, et vérifiez que le four est bien chaud avant d’enfourner.",
    },
    {
      q: "Pourquoi mes choux retombent-ils à la sortie du four ?",
      a: "Parce qu’ils ne sont pas assez cuits. La croûte paraît dorée, mais l’intérieur est encore humide et ne porte pas le chou. Prolongez la cuisson de 5 minutes, puis laissez sécher 10 minutes porte entrouverte.",
    },
    {
      q: "Chaleur tournante ou chaleur statique ?",
      a: "Les deux marchent. En chaleur tournante, comptez 170 °C et vous pouvez cuire deux plaques. En chaleur statique, montez à 190 °C et cuisez une plaque à la fois, au milieu du four.",
    },
    {
      q: "Peut-on congeler les choux crus ?",
      a: "Oui. Pochez-les, congelez-les à plat sur la plaque, puis mettez-les en sac pour 1 mois au plus. Enfournez-les encore congelés, avec 5 minutes de cuisson en plus.",
    },
    {
      q: "Peut-on rattraper une pâte trop liquide ?",
      a: "Oui, en partie. Préparez une demi-panade sans œuf et mélangez-la peu à peu à la pâte trop souple. N’ajoutez jamais de farine crue : elle fait des grumeaux et alourdit les choux.",
    },
  ],
  nutrition: { calories: 60, protein: 2, fat: 4, saturatedFat: 2, carbs: 4, sugar: 0, fiber: 0, sodium: 60 },
  annotations: { hero: "dorés jusque dans les fissures", detail: "douille droite, main immobile" },
  images: {
    heroAlt: "Assiette de choux en pâte à choux, bien gonflés et dorés, vus de dessus sur un fond blanc",
    detailAlt:
      "Une poche à douille dépose de la pâte à choux crue en petits boudins sur une plaque garnie de papier cuisson",
    credits: {
      hero: { photographer: "Pervane Mustafa27", url: "https://www.pexels.com/photo/a-plate-of-cream-puffs-18532492/" },
      detail: {
        photographer: "Anete Lusina",
        url: "https://www.pexels.com/photo/close-up-of-person-using-a-pastry-bag-to-squeeze-pastry-onto-a-tray-with-parchment-paper-14800887/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#E0912F", onAccent: "#1B1712", ink: "#8B5A1D", tint: "#FBF2E6", deep: "#160E05", focus: "70% 50%" },
});
