import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t mayonnaise
 * Typographie : apostrophe ’, guillemets « », pas de tiret cadratin, espaces fines gérées par le site.
 */
export default defineRecipe({
  slug: "mayonnaise",
  title: "Mayonnaise maison",
  seoTitle: "Mayonnaise maison au fouet, et comment la rattraper",
  tagline: "Même tranchée, elle se rattrape.",
  description:
    "La mayonnaise maison au fouet : 1 jaune d’œuf, 1 cuillère à café de moutarde, 20 cl d’huile, 15 minutes. Et le geste qui la rattrape si elle tranche.",
  summary:
    "Pour 6 personnes (environ 25 cl de sauce), fouettez 1 jaune d’œuf avec 1 cuillère à café de moutarde de Dijon et 2 pincées de sel, puis incorporez 20 cl d’huile neutre, goutte à goutte au début, en filet ensuite, jusqu’à ce que la mayonnaise tienne en pointe ferme sur le fouet. Finissez par 1 cuillère à café de vinaigre ou de jus de citron. Comptez 15 minutes, dont 5 pour tempérer l’œuf. Le jaune est cru : au réfrigérateur, et mangée dans les 24 heures.",
  intro: [
    "Une mayonnaise, c’est un jaune d’œuf qui absorbe dix fois son poids d’huile et en fait une sauce ferme et brillante. Il faut un bol, un fouet et cinq minutes de poignet. Celle-ci est prévue pour 6 : environ 25 cl, de quoi tremper des frites, lier des œufs mimosa ou accompagner un reste de poulet froid.",
    "Elle rate pour trois raisons, toujours les mêmes : des ingrédients trop froids, de l’huile versée trop vite au début, ou trop d’huile pour un seul jaune. Tout se joue dans les premières cuillerées. L’huile tombe goutte à goutte, et on ne passe au filet que lorsque le mélange a épaissi.",
    "Si elle tranche quand même, on ne la jette pas : une cuillère à café de moutarde dans un bol propre, la sauce ratée versée dessus petit à petit, et elle remonte. Une règle ne se discute pas, en revanche. Le jaune est cru, donc la mayonnaise reste au frais et se mange dans les 24 heures.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "mayonnaise maison",
    "recette mayonnaise maison",
    "mayonnaise au fouet",
    "rattraper une mayonnaise",
    "mayonnaise tranchée",
    "mayonnaise qui ne prend pas",
    "mayonnaise au mixeur plongeant",
    "conservation mayonnaise maison",
    "combien d’huile pour une mayonnaise",
    "sauce tartare maison",
    "sauce cocktail maison",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 10, cook: 0, rest: 5 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["barbecue", "pique-nique"],
  equipment: [
    "cul-de-poule ou bol à fond rond d’environ 1 l",
    "fouet à main",
    "verre doseur ou pichet à bec verseur",
    "torchon humide, pour caler le bol",
    "pot à couvercle de 30 cl",
  ],
  ingredients: [
    {
      items: [
        {
          qty: 1,
          name: "jaune d’œuf",
          plural: "jaunes d’œufs",
          note: "œuf extra-frais, gardé au réfrigérateur",
          step: 1,
        },
        { qty: 1, unit: "cac", name: "moutarde de Dijon", note: "forte", step: 0.5 },
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
        {
          qty: 20,
          unit: "cl",
          name: "huile neutre",
          note: "tournesol ou pépins de raisin, à température ambiante",
          step: 1,
        },
        { qty: 1, unit: "cac", name: "vinaigre de vin blanc", note: "ou jus de citron", step: 0.5 },
        { name: "poivre", note: "blanc de préférence, moulu fin", optional: true },
      ],
    },
  ],
  method: [
    {
      title: "La mayonnaise au fouet",
      steps: [
        {
          title: "Tempérer l’œuf",
          text: "Un jaune qui sort du réfrigérateur prend mal. Plongez l’œuf entier 5 minutes dans un bol d’eau tiède du robinet, pas chaude. Pendant ce temps, sortez la moutarde, mesurez l’huile dans un verre doseur ou un pichet à bec verseur, et roulez un torchon humide en couronne sur le plan de travail : le bol calé dedans ne bougera plus, et vous garderez une main pour verser, l’autre pour fouetter.",
          timer: { minutes: 5, label: "Œuf dans l’eau tiède" },
        },
        {
          title: "Fouetter jaune et moutarde",
          text: "Essuyez l’œuf, cassez-le et séparez le blanc du jaune. Lavez-vous les mains après avoir touché la coquille. Mettez le jaune dans le bol avec la moutarde et le sel, puis fouettez 30 secondes : vous obtenez une crème lisse, un peu plus claire, où le sel a fondu.",
        },
        {
          title: "Verser goutte à goutte",
          text: "Versez l’huile une goutte à la fois, en fouettant sans arrêt, en petits cercles au fond du bol. Attendez que chaque goutte ait disparu avant d’ajouter la suivante. Continuez ainsi pour les 3 premières cuillères à soupe d’huile : le mélange épaissit, pâlit, devient opaque, et le fouet commence à laisser des sillons.",
          tip: "Pas de bec verseur ? Trempez une cuillère à café dans l’huile et laissez-la s’égoutter au-dessus du bol : impossible d’aller trop vite.",
        },
        {
          title: "Poursuivre en filet",
          text: "Quand la base est prise, versez le reste de l’huile en filet fin comme une ficelle, toujours en fouettant. Si une flaque d’huile brille à la surface, arrêtez de verser et fouettez jusqu’à ce qu’elle soit absorbée. La mayonnaise est montée quand elle est épaisse, brillante, et qu’elle tient en pointe ferme au bout du fouet sans retomber.",
          tip: "Elle devient liquide et granuleuse d’un coup ? Elle a tranché. N’ajoutez plus d’huile : reprenez-la dans un bol propre sur {=1 cuillère à café} de moutarde, en y versant la sauce ratée petit à petit.",
        },
        {
          title: "Assaisonner",
          text: "Ajoutez le vinaigre ou le jus de citron et fouettez encore quelques secondes : la mayonnaise blanchit et s’assouplit un peu, c’est normal. Goûtez sur un morceau de pain, puis rectifiez le sel et poivrez si vous le souhaitez.",
          tip: "Trop ferme à votre goût ? {=1 cuillère à café} d’eau tiède la détend sans la faire trancher.",
        },
        {
          title: "Garder au frais",
          text: "Transférez la mayonnaise dans un pot propre, fermez-le, ou filmez le bol au contact, et mettez-la aussitôt au réfrigérateur jusqu’au moment de servir. Elle contient un jaune cru : elle ne traîne pas sur la table et se finit le lendemain au plus tard.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une émulsion d’huile dans l’eau",
      text: "Le jaune d’œuf est fait pour moitié d’eau. Le fouet y divise l’huile en gouttelettes minuscules, et les lécithines et les protéines du jaune viennent se placer à leur surface, ce qui les empêche de se ressouder. Plus on ajoute d’huile, plus ces gouttelettes sont nombreuses et serrées les unes contre les autres : c’est pour cela que la sauce épaissit au lieu de se liquéfier.",
    },
    {
      title: "Pourquoi le début se fait goutte à goutte",
      text: "Au départ, le jaune et la moutarde représentent moins de deux cuillères à soupe de liquide. Si l’huile arrive plus vite que le fouet ne peut la diviser, c’est elle qui enrobe l’eau, et non l’inverse : la sauce reste liquide et grasse. Une fois l’émulsion installée, la sauce épaisse aide elle-même à cisailler l’huile, et l’on peut verser en filet.",
    },
    {
      title: "Pourquoi trop d’huile la fait trancher",
      text: "Dans une mayonnaise montée, les gouttelettes d’huile occupent déjà plus des trois quarts du volume, séparées par un film d’eau très mince. Or cette eau ne vient que du jaune, de la moutarde et du vinaigre. Passé 25 cl d’huile pour un jaune, il n’y en a plus assez pour tenir les gouttelettes à distance : elles fusionnent et l’huile ressort. Une cuillère à café d’eau ou de vinaigre redonne de la marge.",
    },
    {
      title: "La moutarde aide, le froid gêne",
      text: "Les fines particules de graine de la moutarde et ses mucilages, des gommes naturelles, se glissent entre les gouttelettes d’huile et freinent leur fusion : la prise est plus tolérante. Le froid fait l’inverse. Une huile et un jaune froids sont plus visqueux et se divisent moins bien sous le fouet, d’où une prise plus lente et plus capricieuse.",
    },
  ],
  tips: [
    "Calez le bol dans un torchon humide roulé en couronne : il ne tourne plus, et vous avez une main pour verser, l’autre pour fouetter.",
    "Mettez l’huile dans un pichet à bec fin plutôt que de verser à la bouteille : c’est le débit des premières secondes qui compte, et il se règle bien mieux ainsi.",
    "Prenez une huile neutre, tournesol ou pépins de raisin. L’huile d’olive seule donne un goût très marqué, qui peut tirer sur l’amer : si vous l’aimez, n’en mettez que 5 cl, à la fin.",
    "Le vinaigre arrive à la fin : il détend la sauce, et l’acidité se dose plus facilement en goûtant une mayonnaise déjà montée.",
    "Servez-la dans un petit bol et laissez le reste du pot au réfrigérateur : ce qui a passé le repas sur la table ne se garde pas.",
    "Gardez le blanc dans une boîte fermée : il attend 2 jours au réfrigérateur, ou se congèle, pour des financiers ou des meringues.",
  ],
  mistakes: [
    "Verser l’huile trop vite au début : la sauce reste liquide, puis devient grasse et granuleuse, elle a tranché. Ne la jetez pas. Dans un bol propre, mettez 1 cuillère à café de moutarde (ou 1 jaune frais, ou 1 cuillère à soupe d’eau tiède), puis incorporez la sauce ratée cuillère après cuillère en fouettant, comme si c’était l’huile.",
    "Travailler avec un œuf qui sort du réfrigérateur : la mayonnaise met plus de temps à prendre et tranche plus volontiers. Cinq minutes dans un bol d’eau tiède suffisent à tempérer l’œuf entier.",
    "Forcer sur l’huile : au-delà de 25 cl pour un seul jaune, la sauce devient très compacte, se met à suinter, puis tranche. Dès qu’elle paraît trop serrée, ajoutez 1 cuillère à café d’eau ou de vinaigre, et prenez 2 jaunes pour une grande quantité.",
    "Continuer à verser quand une flaque d’huile reste en surface : elle ne sera jamais absorbée si vous en rajoutez. Arrêtez l’huile, fouettez jusqu’à ce que la surface redevienne lisse, puis reprenez plus lentement.",
    "La laisser sur la table tout l’après-midi : le jaune est cru. Pas plus de 2 heures hors du réfrigérateur, 1 heure s’il fait chaud, et en pique-nique elle voyage dans une glacière.",
  ],
  variations: [
    {
      title: "Au mixeur plongeant",
      text: "Dans un gobelet haut, à peine plus large que le pied du mixeur, mettez 1 œuf entier, 1 cuillère à café de moutarde, 1 cuillère à café de vinaigre, le sel, puis 25 cl d’huile par-dessus. Posez le pied du mixeur au fond, sur le jaune, et mixez sans bouger une dizaine de secondes : la mayonnaise monte en blanc depuis le fond. Remontez alors lentement. Elle est prête en 30 secondes, plus pâle et plus souple qu’au fouet.",
    },
    {
      title: "Sans moutarde",
      text: "Le jaune suffit à émulsionner. Remplacez la moutarde par le vinaigre, mis dès le départ avec le sel, et prolongez le goutte-à-goutte jusqu’à 4 cuillères à soupe d’huile : sans moutarde, la prise pardonne un peu moins. Le goût est plus doux, plus proche de l’œuf.",
    },
    {
      title: "Avec un peu d’huile d’olive",
      text: "Montez la mayonnaise avec 15 cl d’huile neutre, puis terminez avec 5 cl d’huile d’olive douce. La tenue est la même, avec un goût fruité qui va bien au poisson froid et aux légumes crus.",
    },
    {
      title: "Tartare, rémoulade, cocktail",
      text: "Le labo des sauces du site part de cette recette et donne, quantités comprises, les sauces qui en dérivent : tartare, rémoulade, cocktail, mayonnaise à l’ail ou aux herbes. On y règle aussi la tenue, de 15 à 25 cl d’huile pour un jaune.",
    },
  ],
  storage:
    "Au réfrigérateur, dans un pot fermé ou filmée au contact, 24 heures au maximum : elle contient un jaune d’œuf cru. Elle ne se congèle pas, l’émulsion casse à la décongélation. À table, sur un buffet ou en pique-nique, pas plus de 2 heures hors du froid, 1 heure s’il fait chaud. Ce qui a passé le repas dehors ne se garde pas.",
  pairings: [
    { slug: "oeufs-mimosa", role: "base", why: "c’est elle qui lie la farce et nappe les œufs" },
    { slug: "avocat-crevettes", role: "base", why: "la base de la sauce cocktail, relevée de ketchup et de cognac" },
    { slug: "frites-maison", role: "with", why: "pour y tremper les frites, à la belge" },
    { slug: "burger-maison", role: "with", why: "en couche fine sur le pain, nature ou relevée" },
    { slug: "pot-au-feu", role: "with", why: "avec la viande froide du lendemain et des cornichons" },
    { slug: "poulet-roti", role: "with", why: "avec les restes froids, en sandwich ou en salade" },
    { slug: "roti-de-porc", role: "with", why: "avec les tranches froides du lendemain" },
    { slug: "brochettes-de-poulet", role: "with", why: "en sauce froide à côté, relevée d’herbes ou d’ail" },
    { slug: "pommes-de-terre-roties", role: "with", why: "en sauce à tremper, relevée d’ail ou d’herbes" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi accompagner 6 personnes",
    dial: {
      label: "Tenue",
      steps: [
        {
          id: "souple",
          label: "souple",
          set: { "huile neutre": 15 },
          effect:
            "Avec 15 cl d’huile, elle se prend à la cuillère et retombe doucement. Arrêtez de verser dès qu’elle nappe le fouet sans tenir en pointe.",
          use: "pour lier une salade de pommes de terre, une macédoine ou une farce",
        },
        {
          id: "classique",
          label: "classique",
          base: true,
          effect:
            "La recette telle quelle, 20 cl d’huile pour un jaune : elle tient en pointe sur le fouet et s’étale encore au couteau.",
          use: "à table, en sandwich, et comme base des sauces dérivées",
        },
        {
          id: "ferme",
          label: "ferme",
          set: { "huile neutre": 25 },
          effect:
            "Avec 25 cl d’huile, elle garde la forme qu’on lui donne. Versez les 5 derniers centilitres très lentement : au-delà de 25 cl pour un jaune, elle risque de trancher.",
          use: "à la poche à douille, ou pour y tremper frites et crudités",
        },
      ],
    },
    additions: [
      {
        id: "ail",
        label: "ail",
        name: "Mayonnaise à l’ail",
        items: [{ qty: 2, unit: "gousse", name: "ail", note: "dégermées, écrasées en purée fine", step: 1 }],
        how: "Écrasez l’ail en purée avec une pincée de sel, puis fouettez-le avec le jaune et la moutarde avant de verser l’huile. Une seule gousse pour une sauce plus douce.",
        effect:
          "Un cousin rapide de l’aïoli, qui se monte, lui, sur l’ail pilé et à l’huile d’olive. Pour les frites, les brochettes, les pommes de terre rôties.",
      },
      {
        id: "cornichons-capres",
        label: "cornichons et câpres",
        name: "Mayonnaise aux cornichons et câpres",
        items: [
          {
            qty: 6,
            name: "cornichon",
            plural: "cornichons",
            note: "petits, environ 40 g, hachés fin",
            step: 1,
          },
          { qty: 1, unit: "cas", name: "câpres", note: "égouttées, hachées grossièrement", step: 0.5 },
        ],
        how: "Égouttez cornichons et câpres, épongez-les sur du papier absorbant, hachez-les, puis incorporez-les à la spatule dans la mayonnaise montée et assaisonnée.",
        effect:
          "Du croquant et de l’acidité, pour une viande froide ou un poisson pané. Goûtez avant de resaler : les câpres le sont déjà.",
      },
      {
        id: "herbes",
        label: "fines herbes",
        name: "Mayonnaise aux herbes",
        items: [
          { qty: 1, unit: "cas", name: "ciboulette", note: "ciselée", step: 0.5 },
          { qty: 1, unit: "cas", name: "estragon", note: "les feuilles, ciselées", step: 0.5 },
          { qty: 1, unit: "cas", name: "persil plat", note: "haché fin", step: 0.5 },
        ],
        how: "Lavez les herbes, séchez-les soigneusement, ciselez-les au dernier moment et incorporez-les à la spatule dans la mayonnaise montée.",
        effect:
          "Une sauce fraîche, mouchetée de vert, un peu anisée par l’estragon. Pour le poulet froid, le poisson poché ou les œufs durs.",
      },
      {
        id: "echalote",
        label: "échalote",
        name: "Mayonnaise à l’échalote",
        items: [
          {
            qty: 1,
            name: "échalote",
            plural: "échalotes",
            note: "petite, environ 25 g, ciselée très fin",
            step: 1,
          },
        ],
        how: "Ciselez l’échalote le plus fin possible, rincez-la quelques secondes à l’eau froide dans une passoire fine, épongez-la, puis incorporez-la à la mayonnaise montée.",
        effect:
          "Un piquant net et un peu de croquant ; le rinçage enlève l’âcreté de l’échalote crue. Pour le rôti froid et les pommes de terre.",
      },
      {
        id: "ketchup",
        label: "ketchup",
        name: "Sauce rose",
        items: [{ qty: 2, unit: "cas", name: "ketchup", step: 0.5 }],
        how: "Incorporez le ketchup au fouet dans la mayonnaise montée, une cuillère à la fois, jusqu’à une couleur rose saumon uniforme. Une troisième cuillère si vous l’aimez plus marquée.",
        effect:
          "Une sauce douce, un peu sucrée et acidulée, qui plaît aux enfants. Pour les frites, le burger ou des crevettes.",
      },
      {
        id: "cognac-piment",
        label: "cognac et piment",
        name: "Mayonnaise relevée au cognac",
        items: [
          { qty: 2, unit: "cac", name: "cognac", step: 0.5 },
          {
            qty: 4,
            name: "goutte de Tabasco",
            plural: "gouttes de Tabasco",
            note: "ou 2 pincées de piment d’Espelette",
            step: 1,
          },
        ],
        how: "Ajoutez le cognac et le piment à la fin, en fouettant, dans la mayonnaise montée. Goûtez, puis ajustez le piment goutte par goutte.",
        effect:
          "Le cognac parfume et détend un peu la sauce, le piment la réveille sans la rendre brûlante. Pour les crustacés et les viandes froides.",
        caution: "L’alcool n’est pas cuit : pas pour les enfants ni pour les femmes enceintes.",
      },
    ],
    blends: [
      {
        with: ["cornichons-capres", "herbes", "echalote"],
        name: "Sauce tartare",
        text: "Cornichons, câpres, fines herbes et échalote hachés dans la mayonnaise : c’est la sauce tartare. Pour le poisson frit ou pané, les viandes froides et les frites.",
      },
      {
        with: ["cornichons-capres", "herbes"],
        name: "Sauce rémoulade",
        text: "Cornichons, câpres et fines herbes dans une mayonnaise déjà moutardée : c’est la rémoulade. La version classique y ajoute un peu d’anchois. Pour le céleri rémoulade et les viandes froides.",
      },
      {
        with: ["ketchup", "cognac-piment"],
        name: "Sauce cocktail",
        text: "Ketchup, cognac et piment : la sauce cocktail, celle des crevettes, de l’avocat et du crabe. Le cognac reste cru, à supprimer pour les enfants et les femmes enceintes.",
      },
    ],
  },
  faq: [
    {
      q: "Comment rattraper une mayonnaise qui a tranché ?",
      a: "Dans un bol propre, mettez 1 cuillère à café de moutarde, ou 1 jaune d’œuf frais, ou 1 cuillère à soupe d’eau tiède. Versez dessus la mayonnaise tranchée, d’abord cuillère à café par cuillère à café, en fouettant sans arrêt, exactement comme vous le feriez avec l’huile. Quand la base a repris, ajoutez le reste plus vite. Elle redevient ferme et brillante à mesure que vous fouettez.",
    },
    {
      q: "Pourquoi ma mayonnaise ne prend-elle pas ?",
      a: "Trois causes, presque toujours : des ingrédients trop froids, de l’huile versée trop vite au début, ou trop d’huile pour un seul jaune. Tant que le mélange n’a pas épaissi, l’huile doit tomber goutte à goutte. Si elle reste liquide malgré tout, ne rajoutez pas d’huile : repartez d’une cuillère à café de moutarde dans un bol propre et incorporez-y la sauce ratée petit à petit.",
    },
    {
      q: "Combien de temps se conserve une mayonnaise maison ?",
      a: "24 heures au maximum, au réfrigérateur, dans un pot fermé : elle contient un jaune d’œuf cru. Ne la laissez pas plus de 2 heures à température ambiante, 1 heure s’il fait chaud, et ne la congelez pas, l’émulsion casse à la décongélation.",
    },
    {
      q: "La mayonnaise maison est-elle déconseillée aux femmes enceintes ?",
      a: "Oui, à cause du jaune d’œuf cru, qui peut porter des salmonelles. Elle est déconseillée aux femmes enceintes, aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées. Pour eux, montez-la avec du jaune d’œuf pasteurisé, ou servez une mayonnaise du commerce, faite avec des œufs pasteurisés.",
    },
    {
      q: "Combien d’huile pour un jaune d’œuf ?",
      a: "20 cl pour un jaune : c’est la mesure de cette recette, et elle donne environ 25 cl de sauce. Avec 15 cl, la mayonnaise est plus souple ; avec 25 cl, elle est ferme et se poche. Au-delà de 25 cl pour un seul jaune, elle risque de trancher : pour une grande tablée, comptez 2 jaunes pour 40 cl d’huile.",
    },
    {
      q: "Peut-on faire une mayonnaise à l’huile d’olive ?",
      a: "Oui, mais pas seule. Une mayonnaise tout à l’huile d’olive a un goût très marqué, qui peut tirer sur l’amer. Montez-la avec 15 cl d’huile neutre et finissez avec 5 cl d’huile d’olive douce : la tenue est la même et le goût reste fruité.",
    },
    {
      q: "Peut-on faire la mayonnaise au mixeur plongeant ?",
      a: "Oui, en 30 secondes. Mettez 1 œuf entier, la moutarde, le vinaigre, le sel et 25 cl d’huile dans un gobelet haut et étroit, posez le pied du mixeur au fond, mixez sans bouger jusqu’à voir la mayonnaise monter, puis remontez doucement. Elle est plus pâle et plus souple que celle au fouet, et se garde aussi 24 heures au réfrigérateur.",
    },
    {
      q: "Faut-il que l’œuf et l’huile soient à la même température ?",
      a: "Oui, c’est plus sûr : à température ambiante, la mayonnaise prend plus vite et tranche moins. L’huile l’est déjà dans le placard. L’œuf, lui, se garde au réfrigérateur : plongez-le entier 5 minutes dans l’eau tiède juste avant, ou sortez-le une demi-heure plus tôt.",
    },
  ],
  nutrition: {
    calories: 286,
    protein: 0.5,
    fat: 31.5,
    saturatedFat: 3.6,
    carbs: 0.2,
    sugar: 0.1,
    fiber: 0,
    sodium: 75,
  },
  annotations: { hero: "en pot fermé, au frais", detail: "le fouet laisse des sillons" },
  images: {
    heroAlt:
      "Mayonnaise maison jaune pâle et brillante dans un bocal en verre à fermeture mécanique, ouvert, sur une table en bois clair",
    detailAlt: "Gros plan sur un fouet qui monte une mayonnaise maison épaisse et brillante dans un bol",
    credits: {
      hero: {
        photographer: "jules",
        url: "https://commons.wikimedia.org/w/index.php?curid=35344899",
        source: "Wikimedia Commons",
        license: "CC BY 2.0",
      },
      detail: {
        photographer: "Jason Terk from Somerville, MA, US",
        url: "https://commons.wikimedia.org/w/index.php?curid=35344373",
        source: "Wikimedia Commons",
        license: "CC BY 2.0",
      },
    },
  },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  hero,
  detail,
  theme: {
    accent: "#E6B93F",
    onAccent: "#1B1712",
    ink: "#7A5A00",
    tint: "#FBF4DC",
    deep: "#17120A",
    focus: "43% 50%",
  },
});
