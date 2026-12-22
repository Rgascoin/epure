import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t aioli
 */
export default defineRecipe({
  slug: "aioli",
  title: "Aïoli",
  seoTitle: "Aïoli maison au mortier, monté sur l’ail pilé",
  tagline: "L’ail d’abord, l’huile ensuite, lentement.",
  description:
    "Aïoli maison pour 6 : 4 gousses d’ail pilées au sel, 1 jaune d’œuf et 25 cl d’huile d’olive versée en filet. En 20 minutes, au mortier ou au bol.",
  summary:
    "Pour 6 personnes, soit environ 25 cl, pilez 4 gousses d’ail dégermées avec une demi-cuillère à café de gros sel jusqu’à une pommade. Ajoutez 1 jaune d’œuf, puis 25 cl d’huile d’olive douce, goutte à goutte au début, en filet ensuite, en tournant sans arrêt. Finissez par 1 cuillère à café de jus de citron. Comptez 20 minutes. Le jaune est cru : au réfrigérateur, et 24 heures au plus.",
  intro: [
    "L’aïoli est la sauce à l’ail et à l’huile d’olive de Provence. Il accompagne la morue pochée, les légumes vapeur et les œufs durs, au point de donner son nom au plat entier, le grand aïoli.",
    "Ce n’est pas une mayonnaise à laquelle on ajoute de l’ail. Ici, on part de l’ail, pilé en pommade, et on monte l’huile dessus. Les puristes s’arrêtent là, sans œuf ; c’est très bon et très capricieux. Nous mettons un jaune, comme beaucoup de cuisines provençales, et la sauce tient.",
    "Il rate quand l’huile arrive trop vite, ou quand il reste des morceaux d’ail. Prenez cinq minutes de plus au pilon, et une huile douce : une huile ardente rendrait la sauce amère.",
  ],
  category: "Sauce",
  cuisine: "Provençale",
  keywords: [
    "aïoli",
    "aioli",
    "recette aïoli",
    "aïoli maison",
    "aïoli au mortier",
    "aïoli provençal",
    "sauce aïoli",
    "rattraper un aïoli",
    "aïoli sans œuf",
    "différence aïoli mayonnaise",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 0 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["ete"],
  equipment: [
    "mortier d’environ 15 cm et son pilon",
    "verre doseur à bec verseur",
    "torchon humide, pour caler le mortier",
    "pot à couvercle de 30 cl",
  ],
  ingredients: [
    {
      items: [
        { qty: 4, unit: "gousse", name: "ail", note: "ferme et sans germe vert, environ {20 g}", step: 1 },
        { qty: 0.5, unit: "cac", name: "gros sel", step: 0.25 },
        { qty: 1, name: "jaune d’œuf", plural: "jaunes d’œufs", note: "extra-frais, à température ambiante", step: 1 },
        { qty: 25, unit: "cl", name: "huile d’olive", note: "douce, à température ambiante", step: 1 },
        { qty: 1, unit: "cac", name: "jus de citron", step: 0.5 },
      ],
    },
  ],
  method: [
    {
      title: "L’aïoli au mortier",
      steps: [
        {
          title: "Préparer l’ail",
          text: "Sortez l’œuf à l’avance pour qu’il ne soit plus froid. Épluchez les gousses, fendez-les en deux et retirez le germe s’il est vert. Coupez-les grossièrement. Calez le mortier dans un torchon humide roulé en couronne : vous aurez besoin de vos deux mains.",
        },
        {
          title: "Piler en pommade",
          text: "Mettez l’ail et le gros sel dans le mortier. Écrasez, puis tournez le pilon contre la paroi pendant 5 minutes. Le sel râpe l’ail et l’aide à rendre son jus. Arrêtez-vous quand il n’y a plus un seul morceau : une pâte lisse et collante, qui s’accroche au pilon.",
          timer: { minutes: 5, label: "Pilage de l’ail" },
          tip: "Cette étape décide de tout. Un morceau d’ail oublié ne fondra plus jamais dans la sauce.",
        },
        {
          title: "Ajouter le jaune",
          text: "Ajoutez le jaune et tournez avec le pilon jusqu’à ce que le mélange soit homogène et un peu plus pâle. Lavez-vous les mains après avoir cassé l’œuf.",
        },
        {
          title: "Verser goutte à goutte",
          text: "Versez l’huile goutte à goutte, en tournant toujours dans le même mouvement régulier. Attendez que chaque goutte ait disparu avant la suivante. Après {3 cuillères à soupe} environ, la sauce épaissit et le pilon commence à coller : la prise est faite.",
          tip: "Le pilon vous fatigue ? Une fois la sauce prise, continuez au fouet dans un bol.",
        },
        {
          title: "Finir en filet",
          text: "Passez à un filet très fin, sans cesser de tourner, jusqu’à la fin de l’huile. Si la sauce devient si ferme qu’elle se détache, détendez-la avec une cuillère à café d’eau tiède. Elle est prête quand le pilon laisse des sillons profonds.",
        },
        {
          title: "Citronner et réfrigérer",
          text: "Ajoutez le jus de citron, goûtez et salez si besoin. Transvasez l’aïoli dans un pot fermé et mettez-le aussitôt au réfrigérateur jusqu’au repas. L’ail s’affirme en reposant : ne corrigez pas trop tôt.",
        },
      ],
    },
  ],
  science: [
    {
      title: "L’ail est aussi un émulsifiant",
      text: "Écrasé très finement, l’ail libère des composés et des fibres qui aident à retenir de petites gouttes d’huile. C’est ce qui rend possible l’aïoli sans œuf. Mais ce pouvoir est faible : le jaune, avec sa lécithine et ses protéines, rend la sauce beaucoup plus stable.",
    },
    {
      title: "D’où vient le piquant",
      text: "Une gousse entière sent à peine. Quand on brise ses cellules, une enzyme, l’alliinase, transforme l’alliine en allicine, piquante et odorante. Plus l’ail est écrasé, plus il pique, d’où un aïoli plus fort au mortier qu’avec de l’ail haché.",
    },
    {
      title: "Pourquoi éviter le mixeur",
      text: "L’huile d’olive vierge contient des polyphénols amers, enrobés de gras. Les lames d’un mixeur la divisent si finement que ces composés passent dans l’eau de la sauce, et l’amertume ressort. Le pilon, plus doux, l’évite en grande partie.",
    },
  ],
  tips: [
    "Pas de mortier ? Écrasez l’ail au plat du couteau avec le gros sel, en pommade, puis montez la sauce au fouet dans un bol à fond rond.",
    "Goûtez l’huile avant de commencer. Si elle gratte la gorge, mélangez-la à moitié avec de l’huile de tournesol.",
    "Tout doit être à la même température. Un œuf froid et une huile froide prennent mal.",
    "En hiver, l’ail a germé et pique davantage : trois gousses suffisent.",
  ],
  mistakes: [
    "Verser l’huile trop vite : l’aïoli se sépare. Mettez 1 cuillère à café d’eau tiède dans un bol propre, ou un nouveau jaune, et incorporez-y la sauce ratée goutte à goutte.",
    "Laisser des morceaux d’ail : ils restent durs et agressifs. Pilez jusqu’à la pommade avant d’ajouter quoi que ce soit.",
    "Une huile d’olive trop ardente : l’amertume domine et ne se corrige pas. Prenez une huile fruitée douce, ou coupez-la.",
    "Le laisser sur la table au soleil : jaune cru et ail cru ne supportent pas la chaleur. Pas plus de 2 heures dehors, 1 heure s’il fait chaud.",
  ],
  variations: [
    {
      title: "Sans œuf, à l’ancienne",
      text: "Pilez 6 gousses avec le sel et montez seulement 15 cl d’huile, vraiment goutte à goutte. La sauce est plus dense, plus forte, et tranche facilement. Une cuillère à café d’eau tiède en cours de route aide à la tenir.",
    },
    {
      title: "À la pomme de terre",
      text: "Pilez une petite pomme de terre cuite à l’eau et refroidie avec l’ail, à la place du jaune, puis montez 15 cl d’huile. L’aïoli est plus épais, plus doux, et ne contient pas d’œuf cru.",
    },
    {
      title: "Au labo des sauces",
      text: "De 2 à 6 gousses, au safran, au piment, aux anchois ou aux herbes : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "Au réfrigérateur, dans un pot fermé, 24 heures au maximum : il contient un jaune d’œuf cru. Ne le laissez jamais à température ambiante plus de 2 heures, 1 heure s’il fait chaud, et jetez ce qui a passé le repas dehors. Il ne se congèle pas, l’émulsion casse.",
  pairings: [
    { slug: "crevettes-a-l-ail", role: "with", why: "à côté, pour y tremper les crevettes à l’apéritif" },
    { slug: "frites-maison", role: "with", why: "froid, pour y tremper les frites chaudes" },
    { slug: "moules-marinieres", role: "with", why: "une cuillerée à côté des moules, avec du pain grillé" },
    { slug: "legumes-rotis-au-four", role: "with", why: "froid, sur les légumes à la sortie du four" },
    { slug: "pommes-de-terre-roties", role: "with", why: "en version douce, pour y tremper les pommes de terre" },
    { slug: "saumon-au-four", role: "with", why: "froid, une cuillerée à côté du pavé chaud" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi accompagner 6 personnes",
    dial: {
      label: "Force de l’ail",
      steps: [
        {
          id: "doux",
          label: "doux",
          set: { ail: 2 },
          effect:
            "Avec 2 gousses, l’ail parfume sans piquer. La pommade est mince : prenez votre temps sur les premières gouttes d’huile.",
          use: "les enfants, un poisson délicat, des légumes vapeur",
        },
        {
          id: "franc",
          label: "franc",
          base: true,
          effect: "4 gousses pour 25 cl d’huile : le goût d’ail est net et tient tête à une morue ou à des frites.",
          use: "un grand aïoli, des frites, des crudités",
        },
        {
          id: "fort",
          label: "fort",
          set: { ail: 6 },
          effect:
            "Avec 6 gousses, il pique vraiment, et davantage encore après une heure au frais. Retirez bien les germes.",
          use: "les amateurs d’ail, une soupe de poisson",
        },
      ],
    },
    additions: [
      {
        id: "safran",
        label: "safran",
        name: "Aïoli au safran",
        items: [{ qty: 1, unit: "pincee", name: "safran en filaments", note: "environ 0,1 g", step: 1 }],
        how: "Faites infuser le safran une dizaine de minutes dans une cuillère à café d’eau chaude, puis versez le tout avec le jaune.",
        effect: "Une couleur dorée et un parfum un peu miellé, pour les poissons et les moules.",
      },
      {
        id: "piment",
        label: "piment",
        name: "Aïoli pimenté",
        items: [{ qty: 0.5, unit: "cac", name: "piment de Cayenne", step: 0.25 }],
        how: "Pilez le piment avec l’ail et le sel, avant d’ajouter le jaune. Commencez par la moitié et goûtez.",
        effect: "Une chaleur franche, pour des frites, des crevettes ou une viande grillée.",
      },
      {
        id: "anchois",
        label: "anchois",
        name: "Aïoli aux anchois",
        items: [{ qty: 4, name: "filet d’anchois", plural: "filets d’anchois", note: "à l’huile, égouttés", step: 1 }],
        how: "Pilez les anchois avec l’ail, sans mettre le gros sel : ils salent assez. Goûtez avant d’en rajouter.",
        effect: "Salé et profond, pour des crudités, des œufs durs ou du chou-fleur.",
        caution: "Contient du poisson : l’aïoli n’est plus végétarien.",
      },
      {
        id: "herbes",
        label: "persil et basilic",
        name: "Aïoli aux herbes",
        items: [
          { qty: 1, unit: "cas", name: "persil plat", note: "haché fin", step: 0.5 },
          { qty: 1, unit: "cas", name: "basilic", note: "haché fin", step: 0.5 },
        ],
        how: "Lavez et séchez les herbes, hachez-les au dernier moment et mélangez-les à l’aïoli terminé.",
        effect: "Plus frais et plus vert, il adoucit le piquant de l’ail.",
      },
    ],
    blends: [
      {
        with: ["safran", "piment"],
        name: "Aïoli façon rouille",
        text: "Ail, safran et piment dans une sauce à l’huile d’olive : c’est l’esprit de la rouille, qu’on étale sur des croûtons avec une soupe de poisson.",
      },
    ],
  },
  faq: [
    {
      q: "Quelle est la différence entre l’aïoli et la mayonnaise à l’ail ?",
      a: "L’aïoli part de l’ail pilé et se monte entièrement à l’huile d’olive. Une mayonnaise à l’ail est une mayonnaise, à la moutarde et à l’huile neutre, parfumée d’un peu d’ail. L’aïoli est plus fort, plus dense et plus fruité.",
    },
    {
      q: "Comment rattraper un aïoli qui a tranché ?",
      a: "Mettez un jaune d’œuf, ou une cuillère à café d’eau tiède, dans un bol propre. Versez-y l’aïoli tranché goutte à goutte en fouettant, comme si c’était l’huile. Dès qu’il a repris, vous pouvez aller un peu plus vite.",
    },
    {
      q: "Combien de temps se garde l’aïoli maison ?",
      a: "24 heures au plus, au réfrigérateur et dans un pot fermé, à cause du jaune cru. À table, ne le laissez pas dehors plus de 2 heures, 1 heure en plein été.",
    },
    {
      q: "Les femmes enceintes peuvent-elles manger de l’aïoli ?",
      a: "Non, pas l’aïoli maison au jaune cru, à cause du risque de salmonelles. Il est aussi déconseillé aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées. La version à la pomme de terre, sans œuf, ou un jaune pasteurisé règlent la question.",
    },
    {
      q: "Peut-on faire l’aïoli au mixeur plongeant ?",
      a: "Oui, mais plutôt avec une moitié d’huile neutre : l’huile d’olive mixée peut devenir amère. Écrasez d’abord l’ail en pommade, mettez tout dans un verre étroit et remontez lentement le mixeur quand la sauce prend.",
    },
    {
      q: "Qu’est-ce qu’un grand aïoli ?",
      a: "Un plat complet autour de la sauce : de la morue dessalée et pochée, des pommes de terre, des carottes, des haricots verts, du chou-fleur, des œufs durs, et parfois des bulots. On sert tout tiède, l’aïoli au centre.",
    },
  ],
  nutrition: {
    calories: 358,
    protein: 0.7,
    fat: 39,
    saturatedFat: 5.7,
    carbs: 1,
    sugar: 0.1,
    fiber: 0.1,
    sodium: 170,
  },
  annotations: { hero: "le pilon laisse des sillons", detail: "bien ferme, sans germe vert" },
  images: {
    heroAlt:
      "Aïoli jaune pâle et épais dans un bol en verre, sur une ardoise, avec des gousses d’ail et des olives noires",
    detailAlt: "Trois têtes d’ail rosé dans un bol en céramique vert pâle, prêtes pour un aïoli",
    credits: {
      hero: {
        photographer: "Demian Grygorchuk",
        url: "https://www.pexels.com/photo/a-flatlay-of-a-white-sauce-in-a-glass-bowl-8053728/",
      },
      detail: {
        photographer: "kaboompics",
        url: "https://www.pexels.com/photo/bowl-with-whole-garlic-heads-on-table-4197438/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#D9D07A",
    onAccent: "#1B1712",
    ink: "#625A12",
    tint: "#F9F7E4",
    deep: "#12130C",
    focus: "50% 48%",
  },
});
