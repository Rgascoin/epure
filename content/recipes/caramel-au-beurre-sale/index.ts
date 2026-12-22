import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t caramel-au-beurre-sale
 * Typographie : apostrophe ’, guillemets « », pas de tiret cadratin, espaces fines gérées par le site.
 */
export default defineRecipe({
  slug: "caramel-au-beurre-sale",
  title: "Caramel au beurre salé",
  seoTitle: "Caramel au beurre salé maison, à verser et à tartiner",
  tagline: "Tout se décide à la couleur.",
  description:
    "Caramel au beurre salé pour 8 : 200 g de sucre cuit à 175 °C, 20 cl de crème chaude et 80 g de beurre demi-sel. 30 minutes, et de quoi le rattraper.",
  summary:
    "Pour 8 personnes, soit un pot d’environ 30 cl, faites cuire 200 g de sucre avec 5 cl d’eau jusqu’à l’ambré, vers 175 °C, sans remuer. Hors du feu, versez en filet 20 cl de crème entière chaude, puis ajoutez 80 g de beurre demi-sel en cubes et une pincée de fleur de sel. Redonnez 1 à 2 minutes de frémissement pour lisser. La sauce épaissit beaucoup en refroidissant et se garde 3 semaines au réfrigérateur. Comptez 30 minutes en tout, dont 10 de repos.",
  intro: [
    "Le caramel au beurre salé tient en trois ingrédients : du sucre cuit jusqu’à l’ambré, de la crème pour arrêter sa cuisson, du beurre demi-sel pour l’arrondir. Tiède, il se verse en filet sur une crêpe. Froid, il fige et se tartine.",
    "Il rate au moment de la couleur. Trop clair, il n’a que le goût du sucre. Trop foncé, il est amer et rien ne le rattrape. Entre les deux, il s’écoule moins d’une minute, pendant laquelle on ne quitte pas la casserole des yeux.",
    "On le fait ici avec un peu d’eau, plus lent et plus régulier qu’un caramel à sec, et on juge la couleur sur une assiette blanche plutôt qu’au fond de la casserole. Le sucre monte à 175 °C : c’est une recette à faire sans enfants autour, et sans jamais goûter tant que c’est chaud.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "caramel au beurre salé",
    "recette caramel au beurre salé",
    "sauce caramel au beurre salé",
    "caramel beurre salé maison",
    "caramel au beurre salé à tartiner",
    "sauce caramel pour crêpes",
    "rattraper un caramel",
    "caramel qui cristallise",
    "température caramel",
    "conservation caramel beurre salé",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 8,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 15, rest: 10 },
  difficulty: "Intermédiaire",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["chandeleur"],
  equipment: [
    "casserole haute à fond épais de 20 cm (2,5 l), en inox de préférence",
    "petite casserole pour la crème",
    "cuillère en bois à long manche",
    "assiette blanche",
    "pinceau de cuisine",
    "thermomètre de cuisson, utile sans être indispensable",
    "pot en verre de 35 à 40 cl avec couvercle",
  ],
  ingredients: [
    {
      items: [
        { qty: 200, unit: "g", name: "sucre", note: "blanc, en poudre", step: 10 },
        { qty: 5, unit: "cl", name: "eau", step: 1 },
        { qty: 20, unit: "cl", name: "crème liquide entière", note: "30 % de matières grasses minimum", step: 5 },
        { qty: 80, unit: "g", name: "beurre demi-sel", note: "coupé en cubes", step: 5 },
        { qty: 1, unit: "pincee", name: "fleur de sel", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "Le caramel",
      steps: [
        {
          title: "Tout préparer",
          text: "Pesez le sucre, coupez le beurre en cubes et posez près du feu une assiette blanche, la cuillère à long manche et un bol d’eau froide. Une fois le caramel lancé, vous ne quitterez plus la casserole. Éloignez les enfants de la cuisinière : le sucre va monter à 175 °C, bien plus chaud que l’eau bouillante, et il colle à la peau.",
        },
        {
          title: "Chauffer la crème",
          text: "Faites chauffer la crème dans la petite casserole jusqu’aux premières bulles au bord, puis coupez le feu et gardez-la à portée de main. Versée chaude, elle provoque moins de projections et ne fige pas le caramel en bloc.",
        },
        {
          title: "Dissoudre le sucre",
          text: "Versez l’eau dans la casserole haute, puis le sucre en tas au centre, sans en mettre sur les parois. Chauffez sur feu moyen, sans remuer, environ 3 minutes : le sucre se dissout et le sirop, d’abord trouble, devient limpide et se met à bouillir. Si des cristaux restent collés au bord, faites-les descendre avec le pinceau mouillé.",
          timer: { minutes: 3, label: "Dissolution du sucre" },
          tip: "Ne remuez pas, même pour aider : une cuillère plongée dans le sirop suffit à le faire cristalliser.",
        },
        {
          title: "Cuire jusqu’à l’ambré",
          text: "Laissez bouillir 6 à 8 minutes sans remuer. Les grosses bulles ralentissent, puis le sirop blondit par les bords : faites tourner doucement la casserole pour égaliser. À partir de là, déposez une goutte sur l’assiette blanche toutes les 20 secondes. Arrêtez quand elle a la couleur d’un thé fort et que les premières volutes de fumée montent, vers 175 °C.",
          timer: { minutes: 6, label: "Cuisson du caramel" },
          tip: "Au fond de la casserole, le caramel paraît plus foncé qu’il ne l’est. La goutte sur l’assiette blanche donne la vraie couleur.",
        },
      ],
    },
    {
      title: "La sauce",
      steps: [
        {
          title: "Verser la crème chaude",
          text: "Retirez la casserole du feu. Versez la crème chaude en filet, en trois ou quatre fois, en remuant avec la cuillère à long manche, le bras tendu et le visage en retrait. Le caramel gronde, monte d’un coup et crache de la vapeur : c’est normal, attendez que ça retombe entre deux ajouts. Remuez jusqu’à ce qu’il ne reste plus de morceaux.",
          tip: "Ne vous penchez pas au-dessus de la casserole à ce moment-là : la vapeur brûle autant que le sucre.",
        },
        {
          title: "Ajouter le beurre",
          text: "Toujours hors du feu, ajoutez les cubes de beurre et la pincée de fleur de sel. Remuez jusqu’à ce que le beurre ait entièrement fondu : la sauce devient opaque et brillante.",
        },
        {
          title: "Lisser sur le feu",
          text: "Remettez la casserole sur feu doux et laissez frémir 1 à 2 minutes en remuant. La sauce devient lisse et nappe le dos de la cuillère. Elle semble encore très liquide : elle épaissira beaucoup en refroidissant. Pour en juger, laissez tomber une goutte sur l’assiette et attendez qu’elle refroidisse.",
          timer: { minutes: 2, label: "Retour sur le feu" },
        },
        {
          title: "Mettre en pot",
          text: "Laissez tiédir 10 minutes dans la casserole, en remuant une ou deux fois, puis versez dans un pot propre et sec. Ne goûtez pas avant : même quand il ne bout plus, le caramel reste brûlant longtemps. Servez tiède, ou fermez le pot une fois la sauce froide et rangez-le au réfrigérateur.",
          timer: { minutes: 10, label: "Repos avant la mise en pot" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Ce qui se passe à 175 °C",
      text: "Tant qu’il reste de l’eau dans le sirop, la température monte lentement. Une fois l’eau évaporée, elle grimpe vite et, au-delà de 160 °C environ, le sucre se décompose en centaines de composés aromatiques : c’est la caramélisation. Plus il fonce, moins il est sucré et plus il est amer. Vers 165 °C il est doux, vers 175 °C équilibré, vers 185 °C nettement amer.",
    },
    {
      title: "Pourquoi un peu d’eau",
      text: "L’eau dissout le sucre avant qu’il ne chauffe : tout le sirop monte en température en même temps et colore de façon régulière. À sec, le sucre du fond fond et fonce pendant que celui du dessus est encore en poudre. L’eau a un prix : un sirop concentré recristallise si on le remue ou si un grain de sucre y retombe, d’où la consigne de ne pas y toucher.",
    },
    {
      title: "Une crème chaude, pas froide",
      text: "La crème contient environ 60 % d’eau. Au contact d’un sucre à 175 °C, cette eau bout d’un coup : c’est elle qui fait monter et cracher la casserole, et c’est aussi elle qui stoppe la cuisson. Une crème sortie du réfrigérateur refroidit le caramel si brutalement qu’il durcit en bloc. Chaude, elle le dissout sans le saisir.",
    },
    {
      title: "Pourquoi il fige au froid",
      text: "La sauce est un sirop de sucre très concentré, dans lequel le gras du beurre et de la crème est dispersé en fines gouttelettes. Un sirop devient beaucoup plus visqueux en refroidissant, et la matière grasse du lait durcit au réfrigérateur. La même sauce coule donc quand elle est tiède et se tartine à 4 °C.",
    },
  ],
  tips: [
    "Prenez une casserole haute, à fond épais et clair : le caramel monte d’un coup quand la crème arrive, et sur un revêtement noir on ne voit pas sa couleur.",
    "Retirez la casserole du feu un peu avant la couleur voulue : le fond épais continue de cuire le caramel quelques secondes.",
    "Avec un thermomètre, tenez la sonde dans le sirop sans toucher le fond, qui est plus chaud. La couleur reste le repère le plus sûr.",
    "Goûtez le sel quand la sauce est tiède, jamais avant, et ajoutez quelques grains de fleur de sel si elle paraît plate.",
    "Pour nettoyer la casserole et la cuillère, remplissez la casserole d’eau et portez à ébullition : le caramel se dissout tout seul.",
  ],
  mistakes: [
    "Le sucre devient blanc et sableux au lieu de fondre : il a cristallisé, parce qu’on l’a remué ou qu’un grain est retombé dedans. Ajoutez 3 cas d’eau, laissez refondre sur feu doux sans remuer, puis reprenez la cuisson.",
    "Le caramel durcit en bloc quand la crème arrive : elle était trop froide, ou versée d’un coup. Rien n’est perdu : remettez sur feu doux et remuez 3 à 5 minutes, le bloc fond dans la crème.",
    "Une sauce trop épaisse une fois froide : elle a trop réduit. Réchauffez-la doucement avec 1 cas de crème et remuez. Trop liquide, c’est l’inverse : redonnez-lui 2 minutes de frémissement.",
    "Un caramel amer : il est allé trop loin, brun-noir sous une fumée épaisse. Ni la crème ni le beurre ne masquent ce goût, il ne se rattrape pas. Laissez refroidir la casserole avant d’y mettre de l’eau, et recommencez : il n’y a que le sucre de perdu.",
    "Goûter le caramel chaud ou y tremper le doigt : il colle à la peau et brûle en profondeur. Attendez qu’il soit tiède, et gardez le bol d’eau froide près du feu pour y plonger la main à la moindre éclaboussure.",
  ],
  variations: [
    {
      title: "Caramel à sec",
      text: "Sans eau : versez un tiers du sucre dans la casserole sur feu moyen, attendez qu’il fonde, ajoutez le deuxième tiers, puis le dernier, en faisant tourner la casserole sans remuer. C’est plus rapide, 5 à 6 minutes, mais la couleur vient moins régulièrement et file plus vite. À garder pour le jour où vous aurez déjà fait du caramel.",
    },
    {
      title: "Plus ferme, à tartiner",
      text: "Prolongez le retour sur le feu : 4 à 5 minutes de petits bouillons, jusqu’à 108 °C environ. Au réfrigérateur, la sauce prend alors la tenue d’une pâte à tartiner, pour le pain grillé et les crêpes froides.",
    },
    {
      title: "Au beurre doux",
      text: "Remplacez le beurre demi-sel par 80 g de beurre doux et 2 g de fleur de sel, soit une demi-cuillère à café rase, ajoutée à la fin pour garder quelques cristaux sous la dent.",
    },
    {
      title: "Vanille, café, rhum, chocolat",
      text: "Le labo des sauces du site règle la cuisson du blond à l’acajou et donne, quantités comprises, six caramels parfumés (vanille, café, orange, rhum, chocolat, épices) et leurs mélanges.",
    },
  ],
  storage:
    "3 semaines au réfrigérateur, dans un pot propre et fermé, en vous servant toujours avec une cuillère propre. Le caramel fige au froid : pour le verser, passez le pot ouvert 20 secondes au micro-ondes ou plongez-le dans un bain-marie tiède, puis remuez.",
  pairings: [
    { slug: "crepes", role: "with", why: "en filet sur la crêpe chaude, comme en Bretagne" },
    { slug: "gaufres", role: "with", why: "tiède dans les alvéoles, à la place du sucre glace" },
    { slug: "pancakes", role: "with", why: "à la place du sirop d’érable" },
    { slug: "pain-perdu", role: "with", why: "en filet sur les tranches dorées" },
    { slug: "riz-au-lait", role: "with", why: "une cuillerée au centre du bol, tiède ou froid" },
    { slug: "crumble-aux-pommes", role: "with", why: "en filet sur les pommes, à la sortie du four" },
    { slug: "tarte-aux-pommes", role: "with", why: "pour napper la part au moment de servir" },
    { slug: "far-breton", role: "with", why: "tiède, avec une part de far froid" },
    { slug: "brownies", role: "with", why: "en filet sur le carré encore tiède" },
    { slug: "panna-cotta", role: "with", why: "à la place du coulis de fruits rouges" },
    { slug: "porridge", role: "with", why: "une cuillère à café dans le bol, à la place du miel" },
    { slug: "quatre-quarts", role: "with", why: "pour napper une tranche le lendemain" },
    { slug: "cheesecake", role: "with", why: "en nappage, à la place du coulis" },
    { slug: "profiteroles", role: "with", why: "chaud, à la place de la sauce au chocolat" },
    { slug: "churros", role: "with", why: "tiède, pour y tremper les churros à la place du chocolat" },
    { slug: "ile-flottante", role: "with", why: "en filet sur les blancs, plus souple qu’un caramel sec" },
  ],
  lab: {
    makes: "un pot d’environ 30 cl, de quoi napper 8 desserts",
    dial: {
      label: "Cuisson",
      steps: [
        {
          id: "blond",
          label: "blond",
          effect:
            "Arrêtez la cuisson vers 165 °C, à la couleur du miel, avant toute fumée. La sauce est douce et lactée, très sucrée, sans amertume.",
          use: "pour les enfants et ceux qui n’aiment pas l’amertume",
        },
        {
          id: "ambre",
          label: "ambré",
          base: true,
          effect:
            "Vers 175 °C, la couleur d’un thé fort et les premières volutes de fumée. L’amertume équilibre le sucre : c’est la recette telle qu’elle est écrite.",
          use: "pour tout : crêpes, gaufres, glace, pommes, riz au lait",
        },
        {
          id: "acajou",
          label: "acajou",
          effect:
            "Vers 185 °C, un brun-rouge acajou et une fumée nette. L’amertume est franche, le sucre en retrait. C’est à un pas du brûlé : retirez du feu dès que la couleur est là.",
          use: "sur les desserts au chocolat et avec le café",
        },
      ],
    },
    additions: [
      {
        id: "vanille",
        label: "gousse de vanille",
        name: "Caramel au beurre salé à la vanille",
        items: [
          { qty: 1, name: "gousse de vanille", plural: "gousses de vanille", note: "fendue et grattée", step: 1 },
        ],
        how: "Grattez la gousse dans la crème froide, ajoutez-la, chauffez, puis laissez infuser 10 minutes à couvert. Retirez la gousse et réchauffez la crème avant de la verser.",
        effect:
          "La vanille arrondit le caramel et adoucit son amertume. Pour les crêpes, le riz au lait et les pommes cuites.",
      },
      {
        id: "cafe",
        label: "café serré",
        name: "Caramel au café",
        items: [
          {
            qty: 4,
            unit: "cl",
            name: "café expresso",
            note: "serré et chaud, ou 2 cac de café soluble dissous dans la crème",
            step: 1,
          },
        ],
        how: "Versez l’expresso chaud juste après la crème, hors du feu, puis prolongez d’une minute le retour sur le feu pour évaporer son eau.",
        effect:
          "L’amertume du café prolonge celle du caramel et coupe le sucre. Sur une glace à la vanille, une panna cotta ou un gâteau au chocolat.",
      },
      {
        id: "orange",
        label: "zeste et jus d’orange",
        name: "Caramel à l’orange",
        items: [
          { qty: 1, name: "orange", plural: "oranges", note: "non traitée, pour son zeste finement râpé", step: 1 },
          { qty: 3, unit: "cas", name: "jus d’orange", note: "pressé, à température ambiante", step: 1 },
        ],
        how: "Infusez le zeste dans la crème chaude. Hors du feu, versez le jus en filet sur le caramel (il crache comme la crème), puis la crème. Prolongez d’une minute le retour sur le feu.",
        effect:
          "L’acidité de l’orange allège le caramel, le zeste le parfume. Pour les crêpes, le quatre-quarts et le gâteau au chocolat.",
      },
      {
        id: "rhum",
        label: "rhum ambré",
        name: "Caramel au rhum",
        items: [{ qty: 2, unit: "cas", name: "rhum ambré", step: 1 }],
        how: "Incorporez le rhum tout à la fin, hors du feu, quand la sauce ne bout plus, puis mélangez. Tenez la bouteille loin de la flamme.",
        effect:
          "Un parfum chaud de canne et de vanille. Pour les crêpes, la banane poêlée, l’ananas rôti et le pain perdu.",
        caution: "L’alcool est à peine cuit : à éviter pour les enfants et les femmes enceintes.",
      },
      {
        id: "chocolat",
        label: "chocolat noir",
        name: "Sauce caramel-chocolat",
        items: [{ qty: 60, unit: "g", name: "chocolat noir", note: "à 60 ou 70 % de cacao, haché", step: 10 }],
        how: "Après le retour sur le feu, retirez la casserole, ajoutez le chocolat haché, laissez-le ramollir un instant, puis remuez jusqu’à ce que la sauce soit lisse et brillante.",
        effect:
          "Une sauce plus sombre et plus épaisse, entre caramel et ganache, qui fige ferme au froid. Pour les profiteroles, la glace et les poires.",
      },
      {
        id: "epices",
        label: "cannelle et gingembre",
        name: "Caramel aux épices",
        items: [
          { qty: 1, unit: "cac", name: "cannelle moulue", note: "rase", step: 0.5 },
          {
            qty: 0.5,
            unit: "cac",
            name: "gingembre moulu",
            note: "ou la même quantité de mélange pour pain d’épices",
            step: 0.5,
          },
        ],
        how: "Mélangez les épices à la crème froide avant de la chauffer : elles s’y diffusent mieux que dans la sauce finie.",
        effect:
          "Un caramel de Noël, au parfum de pain d’épices. Pour les pommes au four, les poires, le riz au lait et les gaufres.",
      },
    ],
    blends: [
      {
        with: ["vanille", "rhum"],
        name: "Caramel vanille-rhum",
        text: "La vanille infuse dans la crème, le rhum arrive à la fin, hors du feu. Pour les crêpes, la banane poêlée, l’ananas rôti et la glace à la vanille.",
      },
      {
        with: ["cafe", "chocolat"],
        name: "Caramel moka",
        text: "Café et chocolat noir dans le même caramel : une sauce sombre, amère, peu sucrée en bouche. Sur une glace à la vanille, des profiteroles ou un gâteau au chocolat.",
      },
      {
        with: ["orange", "epices"],
        name: "Caramel orange-épices",
        text: "Zeste et jus d’orange, cannelle et gingembre : un caramel d’hiver. Pour les pommes au four, les poires pochées, le pain perdu et les crêpes de la Chandeleur.",
      },
    ],
  },
  faq: [
    {
      q: "Peut-on rattraper un caramel qui a durci en bloc ?",
      a: "Oui. Le caramel a saisi parce que la crème était trop froide ou versée d’un coup. Remettez la casserole sur feu doux et remuez 3 à 5 minutes : le bloc fond dans la crème et la sauce redevient lisse. S’il reste quelques éclats durs, passez-la dans une passoire fine au moment de la mettre en pot.",
    },
    {
      q: "Peut-on rattraper un caramel au beurre salé trop dur ?",
      a: "Oui. Réchauffez-le doucement avec 1 cas de crème et remuez jusqu’à ce qu’il soit lisse ; ajoutez-en une deuxième s’il le faut. Trop liquide, c’est l’inverse : redonnez-lui 2 minutes de frémissement. Jugez toujours sur une goutte refroidie dans une assiette, car il épaissit beaucoup en refroidissant.",
    },
    {
      q: "Peut-on rattraper un caramel trop amer ?",
      a: "Non. Un caramel amer est un caramel brûlé, et ni la crème, ni le beurre, ni un ajout de sucre ne masquent ce goût. Recommencez avec 200 g de sucre et arrêtez la cuisson plus tôt, à la couleur d’un thé fort, en la contrôlant sur une assiette blanche.",
    },
    {
      q: "Peut-on rattraper un sucre qui a cristallisé ?",
      a: "Oui. Ajoutez 3 cas d’eau, laissez refondre sur feu doux sans remuer, puis reprenez la cuisson. Le sucre cristallise (on dit qu’il masse) quand on remue le sirop ou qu’un grain resté sur la paroi retombe dedans : passez un pinceau mouillé sur les bords et ne touchez plus à rien jusqu’à la couleur.",
    },
    {
      q: "Faut-il mettre de l’eau dans le caramel ?",
      a: "Oui, 5 cl pour 200 g de sucre, surtout pour un premier caramel. L’eau dissout le sucre, qui colore ensuite de façon régulière et plus lentement : on voit venir la couleur. Un caramel à sec va plus vite mais fonce de façon inégale. Avec de l’eau, la seule règle est de ne pas remuer, sinon le sucre cristallise.",
    },
    {
      q: "À quelle température cuire le sucre d’un caramel au beurre salé ?",
      a: "175 °C environ : la couleur d’un thé fort et les premières volutes de fumée. Vers 165 °C le caramel est blond et très doux, vers 185 °C il est acajou et nettement amer. Sans thermomètre, déposez une goutte sur une assiette blanche : c’est là que la couleur se lit, pas au fond de la casserole.",
    },
    {
      q: "Combien de temps se conserve le caramel au beurre salé maison ?",
      a: "3 semaines au réfrigérateur, dans un pot propre et bien fermé, en vous servant toujours avec une cuillère propre. Il fige au froid : 20 secondes au micro-ondes, pot ouvert, ou un bain-marie tiède lui rendent sa fluidité.",
    },
    {
      q: "Peut-on faire le caramel avec des enfants ?",
      a: "Non, pas la cuisson. Le sucre monte à 175 °C, colle à la peau et brûle en profondeur, et la crème provoque des projections. Gardez les enfants loin de la cuisinière, ne goûtez jamais le caramel chaud et tenez un bol d’eau froide à portée de main. En cas de brûlure, passez la peau sous l’eau fraîche au moins 10 minutes. Les enfants verseront la sauce une fois tiède.",
    },
  ],
  nutrition: { calories: 250, protein: 1, fat: 16, saturatedFat: 10, carbs: 26, sugar: 26, fiber: 0, sodium: 110 },
  annotations: { hero: "tiède, il coule en ruban", detail: "froid, il se tartine" },
  images: {
    heroAlt: "Caramel au beurre salé versé d’un pot blanc sur une boule de glace posée sur un brownie",
    detailAlt: "Caramel au beurre salé figé dans son pot en verre, creusé de volutes brillantes",
    credits: {
      hero: {
        photographer: "Nadin Sh",
        url: "https://www.pexels.com/photo/decadent-dessert-with-pouring-caramel-sauce-31745180/",
      },
      detail: {
        photographer: "Kiro Wang",
        url: "https://www.pexels.com/photo/caramel-in-a-jar-7213879/",
      },
    },
  },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  hero,
  detail,
  theme: {
    accent: "#C9772B",
    onAccent: "#1B1712",
    ink: "#8A4A12",
    tint: "#FAF0E3",
    deep: "#1A0E07",
    focus: "48% 50%",
  },
});
