import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "vinaigrette",
  title: "Vinaigrette classique à la moutarde",
  seoTitle: "Vinaigrette maison : les proportions justes, 1 pour 3",
  tagline: "Le sel d’abord, dans le vinaigre.",
  description:
    "Vinaigrette maison pour 4 : 1 cuillère à soupe de vinaigre, 1 cuillère à café de moutarde, 3 cuillères à soupe d’huile. Liée en 5 minutes, 1 semaine au frais.",
  summary:
    "Pour 4 personnes, soit une salade verte et environ 6 cl de sauce, faites fondre 2 pincées de sel dans 1 cuillère à soupe de vinaigre de vin (15 ml), délayez 1 cuillère à café de moutarde de Dijon, puis versez 3 cuillères à soupe d’huile (45 ml) en filet en fouettant, et poivrez. La proportion de base : 1 volume de vinaigre pour 3 d’huile. Comptez 5 minutes. Elle se garde 1 semaine au réfrigérateur dans un bocal, à secouer avant de servir.",
  intro: [
    "La vinaigrette à la moutarde est celle du saladier de tous les jours : du vinaigre, de la moutarde, de l’huile, du sel, du poivre. Cinq minutes de travail et une proportion à retenir, un volume de vinaigre pour trois d’huile.",
    "Elle rate de deux façons. Le sel, ajouté après l’huile, reste en grains au fond du bol, parce qu’il ne fond que dans le vinaigre. Et l’huile, versée d’un coup, flotte en surface au lieu de se lier. Dans l’ordre, tout tient : le sel et le vinaigre, la moutarde, puis l’huile en filet.",
    "Au repos, elle finit toujours par se séparer. Ce n’est pas grave, dix secondes de fourchette la ramènent. Montez-la au fond du saladier et ne mélangez les feuilles qu’au moment de passer à table.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "vinaigrette",
    "vinaigrette maison",
    "recette vinaigrette",
    "vinaigrette moutarde",
    "vinaigrette classique",
    "proportions vinaigrette",
    "sauce vinaigrette",
    "vinaigrette pour salade verte",
    "conservation vinaigrette maison",
    "rattraper une vinaigrette",
    "vinaigrette qui se sépare",
  ],
  diet: ["vegetarian", "vegan", "glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 5, cook: 0 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: ["bol ou saladier", "fourchette ou petit fouet", "bocal de 20 cl avec couvercle, pour la garder"],
  ingredients: [
    {
      items: [
        { qty: 2, unit: "pincee", name: "sel fin", step: 1 },
        { qty: 1, unit: "cas", name: "vinaigre de vin rouge", note: "ou de cidre", step: 0.5 },
        { qty: 1, unit: "cac", name: "moutarde de Dijon", note: "forte", step: 0.5 },
        { qty: 3, unit: "cas", name: "huile de colza", note: "ou de tournesol, ou moitié huile d’olive", step: 0.5 },
        { qty: 3, unit: "tour", name: "poivre noir", note: "du moulin", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La vinaigrette",
      steps: [
        {
          title: "Faire fondre le sel",
          text: "Dans un bol, ou directement au fond du saladier, mettez le sel fin et versez le vinaigre dessus. Remuez une vingtaine de secondes à la fourchette ou au petit fouet, jusqu’à ne plus sentir de grains crisser au fond.",
          tip: "Le sel ne fond pas dans l’huile. Ajouté après elle, il reste en cristaux : la sauce paraît fade, puis trop salée à la dernière bouchée.",
        },
        {
          title: "Délayer la moutarde",
          text: "Ajoutez la moutarde et fouettez jusqu’à obtenir une crème lisse, jaune pâle, sans aucun grumeau. C’est elle qui retiendra l’huile : mieux elle est délayée maintenant, mieux la vinaigrette se liera.",
        },
        {
          title: "Verser l’huile en fouettant",
          text: "Versez l’huile en filet, ou cuillerée par cuillerée, en fouettant sans arrêt pendant 30 à 40 secondes. La sauce devient opaque, d’un jaune crème, et épaissit assez pour napper le dos d’une cuillère. Il ne doit plus rester de flaque d’huile en surface. Si l’huile flotte, vous êtes allé trop vite : fouettez franchement 20 secondes avant d’en remettre.",
          tip: "Calez le bol sur un torchon humide : il ne tourne plus pendant qu’une main verse et que l’autre fouette.",
        },
        {
          title: "Poivrer et goûter",
          text: "Donnez les tours de moulin, mélangez, puis goûtez sur une feuille de salade plutôt qu’à la cuillère : seule, une vinaigrette paraît toujours trop forte. Trop acide, ajoutez une cuillerée d’huile. Trop plate, une pincée de sel ou quelques gouttes de vinaigre.",
        },
      ],
    },
    {
      title: "Le service",
      steps: [
        {
          title: "Relier si elle a attendu",
          text: "Si la vinaigrette a patienté, l’huile est remontée en surface : elle s’est séparée, et c’est normal. Fouettez-la 10 secondes, ou secouez-la dans un bocal fermé, jusqu’à ce qu’elle redevienne opaque et homogène.",
        },
        {
          title: "Assaisonner au dernier moment",
          text: "Essorez bien la salade : sur des feuilles mouillées, la sauce glisse et se dilue. Juste avant de passer à table, versez la vinaigrette sur les feuilles, ou posez les feuilles sur la sauce restée au fond du saladier, et retournez-les avec deux couverts jusqu’à ce que chacune brille. Il ne doit pas rester de flaque au fond. Servez tout de suite : assaisonnées, les feuilles s’affaissent vite.",
          tip: "Comptez une cuillère à soupe de vinaigrette par personne, pour une belle poignée de feuilles.",
        },
      ],
    },
  ],
  science: [
    {
      title: "La moutarde tient l’émulsion",
      text: "L’huile et le vinaigre ne se mélangent pas. En fouettant, on casse l’huile en gouttelettes minuscules dispersées dans le vinaigre, et la sauce devient opaque parce qu’elles diffusent la lumière. Les mucilages des graines de moutarde et ses fines particules se placent autour de ces gouttelettes et les empêchent de se regrouper.",
    },
    {
      title: "Pourquoi elle se sépare",
      text: "Une vinaigrette est une émulsion instable. Au repos, les gouttelettes d’huile, plus légères que le vinaigre, remontent et fusionnent jusqu’à reformer une couche en surface. La moutarde retarde ce retour, elle ne l’empêche pas. Rien n’est abîmé : il suffit de redonner de l’énergie, à la fourchette ou en secouant le bocal, pour disperser l’huile à nouveau.",
    },
    {
      title: "Le sel fond dans le vinaigre",
      text: "Le sel se dissout dans l’eau, pas dans les corps gras. Or le vinaigre est fait d’eau à plus de 90 % : les grains y disparaissent en quelques secondes. Versé dans l’huile, ou après elle, le sel reste en cristaux qui tombent au fond du bol.",
    },
    {
      title: "Un volume pour trois",
      text: "Un vinaigre de vin titre au moins 6 % d’acide acétique, un vinaigre de cidre 5 % : c’est écrit sur l’étiquette. Trois volumes d’huile tapissent la bouche et ramènent cette acidité à un niveau agréable sur des feuilles crues. Avec un vinaigre plus fort, on monte à quatre volumes d’huile. Sur un féculent tiède, qui absorbe et adoucit, on descend à deux.",
    },
  ],
  tips: [
    "Montez la vinaigrette au fond du saladier, croisez les couverts par-dessus et posez les feuilles sur les couverts : la salade attend sans tremper, il n’y a plus qu’à retourner au moment de servir.",
    "Version bocal : mettez tout dans un bocal de 20 cl, dans le même ordre, vissez le couvercle et secouez 15 secondes. C’est aussi la façon la plus rapide de la relier avant chaque usage.",
    "Ces 6 cl assaisonnent environ 200 g de feuilles essorées, soit une laitue moyenne. Versez-en les trois quarts, mélangez, et n’ajoutez le reste que si toutes les feuilles ne brillent pas.",
    "Goûtez sur une feuille de la salade du jour : une roquette poivrée ou une frisée amère ne demandent pas le même sel qu’une laitue.",
  ],
  mistakes: [
    "Saler après l’huile : le sel ne fond plus et reste en grains au fond. Pour rattraper, ajoutez une cuillère à café de vinaigre ou d’eau et fouettez 20 secondes, les grains s’y dissolvent.",
    "Verser toute l’huile d’un coup : elle flotte et la sauce reste tranchée. Fouettez vigoureusement 30 secondes. Si rien n’y fait, mettez une demi-cuillère à café de moutarde dans un bol propre et versez la vinaigrette ratée dessus, en filet, en fouettant.",
    "Avoir la main lourde sur le vinaigre : elle pique la gorge. Ajoutez de l’huile, une cuillerée à la fois, en goûtant sur une feuille, ou une demi-cuillère à café de miel si vous ne voulez pas en faire davantage.",
    "Trop saler : le sel ne se retire pas. Doublez le vinaigre, la moutarde et l’huile sans resaler, et gardez le surplus au réfrigérateur dans un bocal.",
    "Assaisonner la salade à l’avance : l’huile traverse la fine couche cireuse des feuilles et le sel en tire l’eau. En dix minutes elles sont flétries, et cela ne se rattrape pas. Gardez la sauce au fond du saladier et mélangez à table.",
  ],
  variations: [
    {
      title: "Le bocal de la semaine",
      text: "Multipliez par quatre : 4 cuillères à soupe de vinaigre (6 cl), 4 cuillères à café de moutarde, 12 cuillères à soupe d’huile (18 cl), une demi-cuillère à café rase de sel fin et 12 tours de moulin. Secouez dans un bocal de 30 cl. Vous obtenez 25 cl, soit seize portions de salade.",
    },
    {
      title: "Avec un autre vinaigre",
      text: "Cidre : plus doux, il garde la proportion de 1 pour 3 et va bien avec les endives et les pommes. Xérès : plus fort et boisé, passez à 1 volume pour 4 d’huile. Balsamique : il est déjà sucré, gardez 1 pour 3 et n’ajoutez pas de miel.",
    },
    {
      title: "Avec de l’huile de noix",
      text: "Remplacez 1 ou 2 des 3 cuillères d’huile par de l’huile de noix ou de noisette, pour les endives, la mâche ou le chèvre chaud. Elle rancit vite : gardez la bouteille au réfrigérateur. Ce sont des fruits à coque, prévenez vos invités.",
    },
    {
      title: "Dans le labo des sauces",
      text: "Échalote, miel, herbes, câpres et cornichons, ail, citron à la place du vinaigre : le labo des sauces du site donne chaque version dérivée avec ses quantités pour 4, jusqu’à la ravigote et la citronnette, et permet de régler l’acidité.",
    },
  ],
  storage:
    "Nature, sans échalote, ail ni herbes fraîches, la vinaigrette se garde 1 semaine au réfrigérateur dans un bocal fermé. Avec l’un de ces ajouts frais, 2 jours, toujours au froid. Elle se sépare au repos : secouez le bocal 10 secondes avant de servir. Avec de l’huile d’olive, qui fige au froid, sortez le bocal 15 minutes avant. Inutile de la congeler, elle se refait en 5 minutes.",
  pairings: [
    {
      slug: "salade-de-chevre-chaud",
      role: "base",
      why: "c’est l’assaisonnement de la salade, monté au fond du saladier",
    },
    {
      slug: "poireaux-vinaigrette",
      role: "base",
      why: "c’est la sauce du plat, versée sur les poireaux encore tièdes",
    },
    { slug: "salade-d-endives", role: "base", why: "la même base, avec une part d’huile de noix" },
    {
      slug: "salade-de-pommes-de-terre",
      role: "base",
      why: "versée sur les pommes de terre encore chaudes, qui la boivent",
    },
    { slug: "avocat-crevettes", role: "with", why: "en version légère, à la place de la sauce cocktail" },
    { slug: "terrine-de-campagne", role: "with", why: "pour la salade verte qui accompagne la tranche" },
    { slug: "quiche-lorraine", role: "with", why: "pour la salade verte servie à côté" },
    { slug: "quiche-aux-poireaux", role: "with", why: "pour la salade verte servie à côté" },
    { slug: "omelette", role: "with", why: "pour la salade verte qui en fait un dîner" },
    { slug: "croque-monsieur", role: "with", why: "pour la salade verte qui allège l’assiette" },
    { slug: "tartiflette", role: "with", why: "pour la salade verte, indispensable à côté" },
    { slug: "pot-au-feu", role: "with", why: "sur les restes de viande froide, le lendemain" },
  ],
  lab: {
    makes: "environ 6 cl, de quoi assaisonner une salade verte pour 4",
    dial: {
      label: "Acidité",
      steps: [
        {
          id: "douce",
          label: "douce",
          set: { "huile de colza": 4 },
          effect:
            "1 volume de vinaigre pour 4 d’huile : plus ronde, elle pique à peine et donne 7,5 cl. Fouettez un peu plus longtemps, il y a davantage d’huile à lier.",
          use: "les feuilles tendres (mâche, laitue, jeunes pousses) ou un vinaigre fort comme le xérès",
        },
        {
          id: "classique",
          label: "classique",
          base: true,
          effect:
            "1 volume de vinaigre pour 3 d’huile : l’équilibre de base, franc sans agresser, qui convient à presque toutes les salades.",
          use: "la salade verte de tous les jours, les crudités, les tomates",
        },
        {
          id: "vive",
          label: "vive",
          set: { "huile de colza": 2 },
          effect:
            "1 volume de vinaigre pour 2 d’huile : nettement plus acide, elle donne 4,5 cl et paraît trop forte goûtée seule. Sur un féculent tiède ou un plat gras, elle retombe juste.",
          use: "pommes de terre, lentilles, poireaux, charcuterie grasse : tout ce qui la boit ou l’adoucit",
        },
      ],
    },
    additions: [
      {
        id: "echalote",
        label: "échalote ciselée",
        name: "Vinaigrette à l’échalote",
        items: [
          { qty: 1, name: "échalote", plural: "échalotes", note: "petite (20 g), ciselée très finement", step: 0.5 },
        ],
        how: "Ciselez-la très finement et laissez-la 5 minutes dans le vinaigre salé, avant la moutarde : elle s’attendrit et perd son piquant.",
        effect:
          "Du croquant et une pointe piquante, un peu sucrée. Pour les poireaux, les pommes de terre, les tomates, les lentilles.",
        caution: "Avec de l’échalote fraîche, elle ne se garde que 2 jours au réfrigérateur.",
      },
      {
        id: "miel",
        label: "miel",
        name: "Vinaigrette miel-moutarde",
        items: [{ qty: 1, unit: "cac", name: "miel liquide", note: "acacia ou toutes fleurs", step: 0.5 }],
        how: "Délayez-le dans le vinaigre en même temps que la moutarde, avant l’huile. S’il a figé, tiédissez le pot quelques minutes au bain-marie.",
        effect:
          "Arrondit l’acidité et donne une sauce plus nappante. Pour le chèvre chaud, les endives, les carottes râpées, le magret froid.",
        caution: "Pas de miel pour un enfant de moins de 1 an.",
      },
      {
        id: "herbes",
        label: "herbes fraîches",
        name: "Vinaigrette aux herbes",
        items: [
          { qty: 1, unit: "cas", name: "ciboulette", note: "ciselée", step: 0.5 },
          { qty: 1, unit: "cas", name: "persil plat", note: "haché", step: 0.5 },
          { qty: 1, unit: "cac", name: "estragon", note: "feuilles hachées", step: 0.5 },
        ],
        how: "Hachez-les au dernier moment, avec un couteau bien affûté, et ajoutez-les à la fin, une fois la vinaigrette montée.",
        effect:
          "Du vert et de la fraîcheur, avec la note anisée de l’estragon. Pour les tomates, les pommes de terre, les œufs durs, le poisson froid.",
        caution:
          "Les herbes noircissent dans le vinaigre : à faire au dernier moment, 2 jours au réfrigérateur au plus.",
      },
      {
        id: "capres-cornichons",
        label: "câpres et cornichons",
        name: "Vinaigrette aux câpres et cornichons",
        items: [
          { qty: 1, unit: "cas", name: "câpres", note: "égouttées, hachées grossièrement", step: 0.5 },
          { qty: 3, name: "cornichon", plural: "cornichons", note: "petits, hachés (20 g)", step: 1 },
        ],
        how: "Égouttez-les, hachez-les et ajoutez-les à la fin. Ne mettez qu’une pincée de sel au départ : ils apportent le leur.",
        effect:
          "De l’acidulé et du croquant, pour réveiller les viandes froides, la langue, le pot-au-feu de la veille, les pommes de terre.",
      },
      {
        id: "ail",
        label: "ail",
        name: "Vinaigrette à l’ail",
        items: [{ qty: 0.5, unit: "gousse", name: "ail", note: "dégermée, râpée ou écrasée en purée", step: 0.5 }],
        how: "Retirez le germe, râpez l’ail ou écrasez-le en purée avec le sel, puis délayez-le dans le vinaigre avant la moutarde.",
        effect:
          "Un parfum net qui monte vite : une demi-gousse suffit pour 4. Pour les tomates, les haricots verts, la frisée, les pois chiches.",
        caution: "Ail cru : toujours au réfrigérateur, 2 jours au plus. Son goût durcit dès le lendemain.",
      },
      {
        id: "citron",
        label: "jus de citron",
        name: "Citronnette",
        items: [{ qty: 1, unit: "cas", name: "jus de citron", note: "pressé à l’instant, sans pépins", step: 0.5 }],
        replaces: ["vinaigre de vin rouge"],
        how: "Pressez le citron, retirez les pépins et faites fondre le sel dans le jus, à la place du vinaigre. La suite ne change pas.",
        effect:
          "Une acidité plus fruitée, moins piquante que celle du vinaigre. Pour le poisson, les crudités, l’avocat, le fenouil, les carottes râpées.",
        caution: "Le jus de citron frais s’évente : 2 jours au réfrigérateur au plus.",
      },
    ],
    blends: [
      {
        with: ["echalote", "herbes", "capres-cornichons"],
        name: "Sauce ravigote",
        text: "La ravigote froide : une vinaigrette chargée d’échalote, d’herbes, de câpres et de cornichons. Elle accompagne la tête de veau, les restes de pot-au-feu, les pommes de terre tièdes et les viandes froides.",
      },
      {
        with: ["citron", "herbes"],
        name: "Citronnette aux herbes",
        text: "Du jus de citron, de l’huile et des herbes fraîches, sans vinaigre : pour le poisson poché ou grillé, les crustacés, les crudités et les légumes vapeur. À faire au dernier moment, les herbes ternissent vite dans le citron.",
      },
    ],
  },
  faq: [
    {
      q: "Quelles sont les proportions d’une vinaigrette ?",
      a: "1 volume de vinaigre pour 3 volumes d’huile. Pour une salade de 4 personnes : 1 cuillère à soupe de vinaigre, 3 cuillères à soupe d’huile, 1 cuillère à café de moutarde, 2 pincées de sel et du poivre, soit environ 6 cl. On passe à 1 pour 4 avec un vinaigre fort ou des feuilles tendres, à 1 pour 2 pour des pommes de terre ou des lentilles.",
    },
    {
      q: "Pourquoi ma vinaigrette se sépare-t-elle ?",
      a: "Parce que l’huile et le vinaigre ne se mélangent pas durablement : la moutarde retarde la séparation sans l’empêcher. Ce n’est pas un raté, ni le signe qu’elle a tourné. Fouettez-la 10 secondes ou secouez-la dans un bocal fermé, elle redevient opaque et liée.",
    },
    {
      q: "Comment rattraper une vinaigrette trop acide ou trop salée ?",
      a: "Trop acide : ajoutez de l’huile, une cuillère à soupe à la fois, en goûtant sur une feuille, ou une demi-cuillère à café de miel. Trop salée : le sel ne se retire pas, doublez le vinaigre, la moutarde et l’huile sans resaler, et gardez le surplus au réfrigérateur.",
    },
    {
      q: "Combien de temps se conserve une vinaigrette maison ?",
      a: "1 semaine au réfrigérateur, dans un bocal fermé, quand elle ne contient que du vinaigre, de la moutarde, de l’huile, du sel et du poivre. 2 jours seulement si vous y avez mis de l’échalote, de l’ail ou des herbes fraîches, et jamais à température ambiante dans ce cas. Secouez-la avant chaque usage.",
    },
    {
      q: "Quelle quantité de vinaigrette pour une salade ?",
      a: "1 cuillère à soupe par personne, soit 1,5 cl pour une belle poignée de feuilles (environ 50 g). Pour une salade verte de 4, comptez donc 6 cl, la quantité de cette recette. Les féculents en boivent davantage : prévoyez une fois et demie à deux fois plus pour une salade de pommes de terre ou de lentilles.",
    },
    {
      q: "Peut-on faire une vinaigrette sans moutarde ?",
      a: "Oui. Faites fondre le sel dans le vinaigre, poivrez et fouettez l’huile : le goût est plus net, mais plus rien ne retient l’huile et la sauce se sépare presque aussitôt. Fouettez-la juste avant de la verser. C’est la solution en cas d’allergie à la moutarde, un allergène à signaler à vos invités quand vous en mettez.",
    },
    {
      q: "Quelle huile choisir pour une vinaigrette ?",
      a: "Une huile neutre, colza ou tournesol, pour la vinaigrette de tous les jours : elle laisse la place à la moutarde et reste fluide au réfrigérateur. L’huile d’olive a plus de caractère mais fige au froid. Les huiles de noix et de noisette, très parfumées, se mélangent à une huile neutre plutôt que de s’employer seules.",
    },
  ],
  nutrition: { calories: 92, protein: 0, fat: 10, saturatedFat: 1, carbs: 0, sugar: 0, fiber: 0, sodium: 130 },
  annotations: { hero: "liée, elle nappe la cuillère", detail: "l’huile en filet, jamais d’un coup" },
  images: {
    heroAlt:
      "Vinaigrette à la moutarde, jaune et liée, dans un bol à pois rouges, avec une cuillère et du poivre noir moulu",
    detailAlt:
      "Huile versée en filet sur une noix de moutarde dans un cul-de-poule en inox, un fouet posé dedans, pour monter la vinaigrette",
    credits: {
      hero: {
        photographer: "Canto Photography",
        url: "https://www.pexels.com/photo/yellow-liquid-in-a-bowl-7679118/",
      },
      detail: {
        photographer: "jeffreyw",
        url: "https://commons.wikimedia.org/wiki/File:Making_vinaigrette.jpg",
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
    accent: "#D9A521",
    onAccent: "#1B1712",
    ink: "#7A5A00",
    tint: "#FAF3DC",
    deep: "#171204",
    focus: "50% 46%",
  },
});
