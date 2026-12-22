import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t sauce-bearnaise
 * Typographie : apostrophe ’, guillemets « », pas de tiret cadratin, espaces fines gérées par le site.
 */
export default defineRecipe({
  slug: "sauce-bearnaise",
  title: "Sauce béarnaise",
  seoTitle: "Sauce béarnaise maison : la réussir et la rattraper",
  tagline: "Tout se joue à feu doux.",
  description:
    "La sauce béarnaise maison pour 4 : une réduction d’échalotes à l’estragon, 3 jaunes d’œufs, 200 g de beurre, 30 minutes, et comment la rattraper.",
  summary:
    "Pour 4 personnes (environ 25 cl de sauce), faites réduire 2 échalotes ciselées avec 5 cl de vinaigre, 5 cl de vin blanc, du poivre concassé et des tiges d’estragon jusqu’à 2 cuillerées à soupe. Fouettez-y 3 jaunes d’œufs et 1 cuillerée d’eau à feu très doux, sans dépasser 65 °C, puis incorporez hors du feu 200 g de beurre fondu tiède, en filet. Estragon et cerfeuil hachés à la fin. Comptez 30 minutes ; la sauce se sert tiède, dans l’heure.",
  intro: [
    "La béarnaise est une sauce tiède au beurre, montée comme une mayonnaise, mais sur des jaunes d’œufs tout juste épaissis par la chaleur. Ce qui la distingue de la hollandaise, c’est sa réduction : échalotes, vinaigre, vin blanc, poivre et estragon, cuits jusqu’à ce qu’il n’en reste presque rien. Toute l’acidité et tout le parfum de la sauce tiennent dans ces deux cuillerées.",
    "Elle rate de deux façons. Trop de chaleur, et les jaunes cuisent : la sauce fait des grains. Du beurre versé trop vite, et elle tourne : le gras se sépare et surnage. Dans les deux cas elle se rattrape presque toujours, et on vous dit comment plus bas.",
    "La chaleur se règle à la main plus qu’au bouton : une casserole à fond épais, un feu très doux, et on sort la casserole du feu dès que ça épaissit trop vite. Le beurre, lui, s’ajoute hors du feu, tiède, sans se presser.",
  ],
  category: "Sauce",
  cuisine: "Française",
  keywords: [
    "sauce béarnaise",
    "recette sauce béarnaise",
    "béarnaise maison",
    "sauce béarnaise facile",
    "rattraper une béarnaise",
    "béarnaise qui tourne",
    "sauce béarnaise à l’estragon",
    "béarnaise au beurre clarifié",
    "différence béarnaise hollandaise",
    "sauce choron",
    "sauce paloise",
  ],
  diet: ["vegetarian", "glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 15 },
  difficulty: "Intermédiaire",
  cost: "€€",
  season: ["Toute l’année"],
  tags: ["barbecue", "fete-des-peres"],
  equipment: [
    "casserole à fond épais de 16 à 18 cm (ou sauteuse évasée)",
    "petite casserole pour le beurre",
    "fouet",
    "passoire fine",
    "thermomètre de cuisine (facultatif)",
  ],
  ingredients: [
    {
      title: "La réduction",
      items: [
        { qty: 2, name: "échalote", plural: "échalotes", note: "moyennes, ciselées très fin", step: 1 },
        { qty: 5, unit: "cl", name: "vinaigre de vin blanc", note: "ou vinaigre à l’estragon", step: 0.5 },
        { qty: 5, unit: "cl", name: "vin blanc sec", note: "type sauvignon ou muscadet", step: 0.5 },
        { qty: 0.5, unit: "cac", name: "poivre noir", note: "en grains, concassé (mignonnette)", step: 0.5 },
        {
          qty: 6,
          unit: "brin",
          name: "estragon",
          note: "frais ; les tiges pour la réduction, les feuilles hachées pour la fin ({2 c. à soupe})",
          step: 1,
        },
      ],
    },
    {
      title: "Le sabayon et le beurre",
      items: [
        {
          qty: 3,
          name: "jaune d’œuf",
          plural: "jaunes d’œufs",
          note: "œufs extra-frais, à température ambiante",
          step: 1,
        },
        { qty: 1, unit: "cas", name: "eau", note: "froide", step: 0.5 },
        { qty: 200, unit: "g", name: "beurre", note: "doux, à faire fondre (ou à clarifier)", step: 10 },
      ],
    },
    {
      title: "La finition",
      items: [
        {
          qty: 4,
          unit: "brin",
          name: "cerfeuil",
          note: "frais, haché ({1 c. à soupe}) ; à défaut, un peu de persil plat",
          optional: true,
          step: 1,
        },
        { name: "sel fin" },
      ],
    },
  ],
  method: [
    {
      title: "La réduction",
      steps: [
        {
          title: "Faire fondre le beurre",
          text: "Coupez le beurre en morceaux et faites-le fondre à feu très doux dans une petite casserole, 5 minutes environ, sans remuer ni laisser colorer. Retirez du feu et laissez reposer : une mousse blanche monte, le petit-lait tombe au fond. Au moment de le verser, il sera redescendu autour de 50 °C, tiède au doigt.",
          timer: { minutes: 5, label: "Beurre à fondre" },
          tip: "Fondu ou clarifié ? Fondu tel quel (on laisse seulement le petit-lait blanc au fond), le beurre garde tout son goût et donne une sauce un peu plus souple. Clarifié (on écume la mousse et on ne verse que le gras jaune), il donne une sauce plus ferme, qui tient mieux au bain-marie, avec un goût plus neutre. Les deux sont justes.",
        },
        {
          title: "Réduire échalotes et vinaigre",
          text: "Dans la casserole à fond épais, réunissez les échalotes ciselées, le vinaigre, le vin blanc, le poivre concassé et les tiges d’estragon (gardez les feuilles). Faites réduire à feu moyen, à petits bouillons, 6 à 8 minutes : il ne doit rester qu’environ {2 cuillerées à soupe} de liquide sirupeux autour des échalotes, et l’odeur de vinaigre ne pique plus le nez.",
          timer: { minutes: 7, label: "Réduction" },
        },
        {
          title: "Filtrer ou non",
          text: "Retirez les tiges d’estragon. Pour une sauce lisse, façon restaurant, filtrez la réduction dans la passoire fine en pressant fort les échalotes avec le dos d’une cuillère, puis remettez le jus dans la casserole. Pour une sauce plus rustique, où l’on croque l’échalote, gardez tout. Dans les deux cas, laissez tiédir hors du feu, le temps de séparer les œufs : sur une réduction bouillante, les jaunes cuiraient aussitôt.",
        },
      ],
    },
    {
      title: "L’émulsion",
      steps: [
        {
          title: "Monter le sabayon",
          text: "Ajoutez les {3 jaunes} et la cuillerée d’eau froide à la réduction tiède. Posez la casserole sur feu très doux (ou sur un bain-marie à peine frémissant) et fouettez sans arrêt 3 à 5 minutes, en raclant le fond et les angles. Le mélange mousse, pâlit, puis épaissit : il est prêt quand le fouet laisse une trace qui montre le fond de la casserole. Ne dépassez pas 65 °C : il ne doit jamais frémir.",
          timer: { minutes: 4, label: "Sabayon" },
          tip: "Dès que ça épaissit trop vite ou que le fond accroche, sortez la casserole du feu sans cesser de fouetter, puis remettez-la. C’est la main qui règle la chaleur, pas le bouton.",
        },
        {
          title: "Incorporer le beurre",
          text: "Hors du feu, calez la casserole sur un torchon humide. Versez le beurre tiède en fouettant sans arrêt : d’abord goutte à goutte, puis en filet fin dès que la sauce a pris, épaisse et brillante comme une mayonnaise souple. Attendez que chaque ajout soit absorbé avant de verser la suite. Avec du beurre simplement fondu, arrêtez-vous avant le petit-lait blanc du fond.",
          tip: "Si la sauce devient très ferme en cours de route, détendez-la de quelques gouttes d’eau tiède avant de continuer : une émulsion trop serrée finit par tourner.",
        },
        {
          title: "Finir aux herbes",
          text: "Hachez les feuilles d’estragon et le cerfeuil au dernier moment, ajoutez-les à la sauce, salez et goûtez. La béarnaise doit napper le dos d’une cuillère et retomber du fouet en ruban épais. Trop épaisse, détendez-la de quelques gouttes d’eau tiède. Un peu plate, il lui manque du sel plus souvent que du vinaigre.",
        },
      ],
    },
    {
      title: "Le service",
      steps: [
        {
          title: "Servir tiède",
          text: "Versez la sauce dans une saucière ou un bol rincés à l’eau chaude et servez tout de suite. Pour la faire attendre, posez le bol dans un bain-marie d’eau tiède, 50 °C au plus (la chaleur de l’eau chaude du robinet), couvrez et donnez un coup de fouet de temps en temps. Elle ne retourne jamais sur le feu et se mange dans l’heure.",
          tip: "Au-delà de 2 heures au tiède, on jette ce qui reste : les jaunes ne sont qu’à peine cuits, et la sauce ne se garde ni ne se réchauffe.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Une émulsion montée à chaud",
      text: "Le beurre fondu ne se mélange pas à l’eau de la réduction : le fouet le divise en gouttelettes, et la lécithine du jaune d’œuf les enrobe pour les tenir séparées. Il y a très peu d’eau pour beaucoup de gras, environ 165 g de matière grasse pour quelques cuillerées de liquide. Versé trop vite, le beurre n’a pas le temps d’être divisé, les gouttes se rejoignent et la sauce tourne. Une cuillerée d’eau redonne de la place à l’émulsion.",
    },
    {
      title: "Des jaunes épaissis, pas cuits",
      text: "Les protéines du jaune commencent à se lier vers 62 à 65 °C et figent pour de bon autour de 70 °C. Entre les deux, il n’y a que quelques degrés. Le sabayon épaissit quand elles se déplient et retiennent l’eau ; un peu plus chaud, elles se resserrent en grains, comme dans des œufs brouillés. L’eau et l’acidité de la réduction retardent un peu ce moment, sans le supprimer.",
    },
    {
      title: "Pourquoi réduire presque à sec",
      text: "La réduction concentre l’acide du vinaigre et les arômes de l’échalote et de l’estragon dans très peu de liquide, et l’alcool du vin s’évapore en route. Arrêtée trop tôt, elle donne une sauce fluide qui pique. Poussée trop loin, elle ne laisse plus assez d’eau pour porter le beurre, et les échalotes roussissent.",
    },
    {
      title: "Tiède, ni chaude ni froide",
      text: "La matière grasse du beurre n’est entièrement liquide qu’au-dessus de 35 à 40 °C : plus froide, elle fige et la sauce durcit. Au-dessus de 65 °C, ce sont les jaunes qui cuisent. La béarnaise ne tient donc que dans une fenêtre étroite, autour de 45 à 55 °C, ce qui explique qu’elle ne supporte ni le réfrigérateur ni le réchauffage.",
    },
  ],
  tips: [
    "Prenez une casserole à fond épais ou une sauteuse évasée : le fouet y passe partout et le fond ne fait pas de point chaud. Avec une casserole fine, travaillez au bain-marie.",
    "Le beurre doit être tiède, pas chaud : vous devez pouvoir y laisser le doigt. S’il a commencé à figer en attendant, réchauffez-le quelques secondes.",
    "La réduction se prépare plusieurs heures avant, voire la veille. Le sabayon et le beurre se font au dernier moment : dix minutes, pendant que la viande repose.",
    "Hachez l’estragon au dernier moment, avec un couteau qui coupe : écrasé ou haché trop tôt, il noircit et sent l’herbe coupée.",
    "Servez la béarnaise à côté de la viande plutôt que dessus quand elle sort du gril : posée sur une surface brûlante, la sauce fond et se sépare dans l’assiette.",
  ],
  mistakes: [
    "Chauffer le sabayon trop fort : la sauce fait des grains, les jaunes commencent à cuire. Sortez la casserole du feu à l’instant, jetez-y un glaçon ou une cuillerée d’eau froide et fouettez énergiquement. Quelques grains se filtrent à la passoire fine ; de vrais morceaux d’œuf brouillé, non, il faut repartir de 3 jaunes.",
    "Verser le beurre trop vite, ou trop chaud : la sauce tourne, elle devient liquide et grasse, le beurre surnage. Mettez 1 cuillerée à soupe d’eau tiède dans un bol propre et incorporez-y la sauce tournée, cuillerée par cuillerée, en fouettant fort. Elle se reforme sous le fouet.",
    "Laisser la sauce trop épaisse : pâteuse, elle fige dans la saucière et finit par se séparer. Détendez-la avec de l’eau tiède, quelques gouttes à la fois, jusqu’à ce qu’elle retombe du fouet en ruban.",
    "La garder au chaud sur le feu ou dans un bain-marie brûlant : elle tourne en quelques minutes. L’eau du bain-marie reste tiède, 50 °C au plus, et la sauce ne revient jamais sur la plaque.",
    "Arrêter la réduction trop tôt : avec 5 ou 6 cuillerées de liquide au lieu de 2, la sauce reste fluide et trop acide. À l’inverse, si la réduction est allée jusqu’à sec, rajoutez une cuillerée d’eau avant les jaunes.",
  ],
  variations: [
    {
      title: "Les sauces dérivées",
      text: "Choron à la tomate, paloise à la menthe pour l’agneau, Foyot à la glace de viande : toutes partent de cette base. Le labo des sauces du site les montre une par une, avec les quantités pour 4 et ce qui change dans la méthode.",
    },
    {
      title: "Au mixeur plongeant",
      text: "Mettez la réduction filtrée, les 3 jaunes et la cuillerée d’eau dans un verre doseur haut et étroit. Faites chauffer le beurre jusqu’à ce qu’il mousse et grésille (il est alors autour de 100 °C), puis versez-le en filet fin sur le mixeur en marche, en 40 secondes environ. Ici, c’est la chaleur du beurre qui épaissit les jaunes. La sauce est plus dense, moins mousseuse, et elle tourne rarement.",
    },
    {
      title: "Hors saison, sans estragon frais",
      text: "En hiver, prenez un vinaigre à l’estragon pour la réduction et ajoutez-y 1 cuillerée à café d’estragon séché. À la fin, remplacez les feuilles fraîches par du cerfeuil ou du persil plat haché. Le parfum est moins vif, mais c’est bien une béarnaise.",
    },
    {
      title: "Sans vin blanc",
      text: "Remplacez les 5 cl de vin par 5 cl d’eau et gardez les 5 cl de vinaigre. La réduction se conduit de la même façon ; la sauce est un peu plus droite en acidité, ce qui va bien avec une viande grasse.",
    },
  ],
  storage:
    "La béarnaise ne se conserve pas et ne se réchauffe pas. Tenue au bain-marie tiède (eau à 50 °C au plus), couverte, elle se mange dans l’heure, 2 heures au grand maximum ; on jette ensuite ce qui reste, car les jaunes ne sont qu’à peine cuits. La réduction seule, sans les œufs, se garde 2 jours au réfrigérateur dans un bocal fermé.",
  pairings: [
    { slug: "frites-maison", role: "with", why: "pour y tremper les frites, encore tiède" },
    { slug: "burger-maison", role: "with", why: "à la place du ketchup, une cuillerée sur le steak" },
    { slug: "brochettes-de-poulet", role: "with", why: "en sauce tiède, à côté de la volaille grillée" },
    { slug: "saumon-au-four", role: "with", why: "une cuillerée sur le pavé, à la sortie du four" },
    { slug: "magret-de-canard", role: "with", why: "à la place de la sauce au miel, façon brasserie" },
    { slug: "cote-de-boeuf", role: "with", why: "en saucière tiède, l’accord de brasserie" },
    { slug: "gigot-d-agneau", role: "with", why: "avec l’agneau, surtout dans sa version à la menthe" },
    { slug: "poulet-roti", role: "with", why: "en saucière, pour le blanc qui en a besoin" },
    { slug: "pommes-de-terre-roties", role: "with", why: "pour y tremper les pommes de terre, encore tiède" },
  ],
  lab: {
    makes: "environ 25 cl, de quoi saucer une viande grillée pour 4",
    dial: {
      label: "Richesse",
      steps: [
        {
          id: "legere",
          label: "légère",
          set: { beurre: 150 },
          effect:
            "Avec 150 g de beurre pour 3 jaunes, la sauce est plus souple et plus acidulée, et l’émulsion a de la marge : elle tourne moins facilement. Environ 20 cl.",
          use: "une première béarnaise, ou avec un poisson et des légumes",
        },
        {
          id: "classique",
          label: "classique",
          base: true,
          effect:
            "200 g de beurre pour 3 jaunes : la béarnaise de brasserie, qui nappe la cuillère et tient sur la viande sans couler.",
          use: "la viande grillée, les frites, la volaille rôtie",
        },
        {
          id: "riche",
          label: "riche",
          set: { beurre: 250 },
          effect:
            "Avec 250 g de beurre, elle est plus ronde et plus ferme, mais on approche de ce que 3 jaunes peuvent tenir : versez encore plus lentement, et détendez de quelques gouttes d’eau tiède si elle serre.",
          use: "une pièce de bœuf maigre, quand on veut une sauce qui se tient",
        },
      ],
    },
    additions: [
      {
        id: "tomate",
        label: "tomate",
        name: "Sauce Choron",
        items: [
          {
            qty: 1,
            unit: "cas",
            name: "concentré de tomate",
            note: "ou 3 c. à soupe de coulis réduit jusqu’à être bien épais",
            step: 0.5,
          },
        ],
        how: "Délayez le concentré dans une cuillerée de sauce, puis incorporez-le au fouet à la béarnaise finie, hors du feu. Classiquement, on se passe alors des herbes hachées de la fin.",
        effect:
          "Une béarnaise rosée, plus douce et un peu fruitée, pour les viandes et les poissons grillés, ou les œufs.",
        excludes: ["menthe"],
      },
      {
        id: "menthe",
        label: "menthe fraîche",
        name: "Sauce paloise",
        items: [
          {
            qty: 6,
            unit: "brin",
            name: "menthe fraîche",
            note: "les tiges pour la réduction, les feuilles ciselées pour la fin (2 c. à soupe)",
            step: 1,
          },
        ],
        replaces: ["estragon", "cerfeuil"],
        how: "Mettez les tiges de menthe dans la réduction à la place de l’estragon, avec un vinaigre de vin blanc nature, et ciselez les feuilles au dernier moment pour la fin, sans cerfeuil.",
        effect: "Le frais de la menthe à la place de l’anis de l’estragon : c’est la sauce de l’agneau rôti ou grillé.",
        excludes: ["tomate"],
      },
      {
        id: "glace-de-viande",
        label: "glace de viande",
        name: "Sauce Foyot",
        items: [
          {
            qty: 1,
            unit: "cas",
            name: "glace de viande",
            note: "ou fond de veau réduit jusqu’à être sirupeux",
            step: 0.5,
          },
        ],
        how: "Faites tiédir la glace de viande pour qu’elle soit liquide, puis incorporez-la au fouet à la sauce finie, hors du feu. Salez seulement après avoir goûté.",
        effect:
          "Une béarnaise couleur café au lait, plus corsée, pour le bœuf grillé. On l’appelle aussi sauce Valois.",
        caution: "La sauce n’est plus végétarienne, et la glace de viande est déjà salée.",
      },
      {
        id: "espelette",
        label: "piment d’Espelette",
        name: "Béarnaise au piment d’Espelette",
        items: [{ qty: 2, unit: "pincee", name: "piment d’Espelette", step: 1 }],
        how: "Ajoutez le piment en même temps que les herbes, à la fin, puis attendez un instant avant de goûter : sa chaleur met un peu de temps à monter.",
        effect: "Une chaleur douce et un peu fruitée, qui relève le beurre sans couvrir l’estragon.",
      },
      {
        id: "citron",
        label: "jus de citron",
        name: "Béarnaise citronnée",
        items: [{ qty: 1, unit: "cac", name: "jus de citron", note: "fraîchement pressé", step: 0.5 }],
        how: "Ajoutez le jus de citron à la fin, goutte à goutte et en goûtant : il doit réveiller la sauce sans prendre le dessus sur le vinaigre.",
        effect: "Une acidité plus fraîche que celle du vinaigre, bienvenue avec le poisson et les légumes.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Peut-on rattraper une béarnaise qui a tourné ?",
      a: "Oui, presque toujours. Versez 1 cuillerée à soupe d’eau tiède dans un bol propre, puis incorporez la sauce tournée cuillerée par cuillerée en fouettant fort : l’émulsion se reforme. Si elle a tourné parce qu’elle était trop chaude, laissez-la d’abord tiédir. Si rien n’y fait, montez un nouveau jaune avec une cuillerée d’eau à feu très doux et versez-y la sauce comme si c’était le beurre.",
    },
    {
      q: "Peut-on rattraper une béarnaise qui fait des grains ?",
      a: "Oui, si vous réagissez tout de suite. Les grains viennent des jaunes qui commencent à cuire : sortez la casserole du feu, ajoutez un glaçon ou une cuillerée d’eau froide et fouettez énergiquement. Passez ensuite la sauce à la passoire fine s’il reste quelques grains. Si elle ressemble à des œufs brouillés, il n’y a plus rien à faire : recommencez avec 3 jaunes, en chauffant moins.",
    },
    {
      q: "Peut-on épaissir une béarnaise trop liquide ?",
      a: "Oui. Une béarnaise liquide vient d’un sabayon pas assez épaissi ou d’une réduction trop longue : remettez-la quelques instants sur feu très doux en fouettant, sans dépasser 65 °C, jusqu’à ce que le fouet laisse une trace. Si elle est au contraire trop épaisse, quelques gouttes d’eau tiède suffisent à la détendre.",
    },
    {
      q: "Peut-on préparer la béarnaise à l’avance ?",
      a: "Non pour la sauce finie, oui pour sa base. La réduction d’échalotes se prépare la veille et se garde au réfrigérateur ; le beurre peut être fondu d’avance. Le sabayon et le montage au beurre se font au dernier moment, en dix minutes. Une fois prête, la béarnaise attend au bain-marie tiède, 50 °C au plus, et se mange dans l’heure, 2 heures au grand maximum.",
    },
    {
      q: "Peut-on réchauffer ou conserver un reste de béarnaise ?",
      a: "Non. Réchauffée, elle tourne : le beurre fond d’un côté, les jaunes cuisent de l’autre. Et comme ses jaunes ne sont qu’à peine cuits, elle ne se garde pas non plus : ce qui n’est pas mangé dans les 2 heures se jette. Mieux vaut en faire la juste quantité, quitte à diviser les proportions par deux.",
    },
    {
      q: "La béarnaise est-elle déconseillée aux femmes enceintes ?",
      a: "Oui, par prudence. Les jaunes d’œufs sont seulement épaissis vers 60 à 65 °C, ce qui ne garantit pas la destruction des salmonelles. La béarnaise maison est donc déconseillée aux femmes enceintes, aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées. Pour tous les autres : des œufs extra-frais, gardés au frais, et une sauce mangée dans l’heure.",
    },
    {
      q: "Faut-il clarifier le beurre pour une béarnaise ?",
      a: "Non, ce n’est pas obligatoire. Avec du beurre simplement fondu, dont on laisse le petit-lait au fond de la casserole, la sauce a plus de goût et reste un peu plus souple. Avec du beurre clarifié, elle est plus ferme et tient mieux au bain-marie, d’où son usage en restaurant. Pour une première fois, le beurre fondu tiède suffit largement.",
    },
    {
      q: "Quelle est la différence entre béarnaise et hollandaise ?",
      a: "Une seule chose : l’assaisonnement de départ. La hollandaise se monte sur des jaunes, un peu d’eau et du jus de citron ; la béarnaise sur une réduction d’échalotes, de vinaigre, de vin blanc et d’estragon, avec des herbes hachées à la fin. La technique, sabayon puis beurre, est la même, et les rattrapages aussi.",
    },
  ],
  nutrition: { calories: 420, protein: 3, fat: 45, saturatedFat: 28, carbs: 2, sugar: 1, fiber: 0, sodium: 110 }, // par portion
  annotations: { hero: "tiède, jamais chaude", detail: "à côté de la viande" },
  images: {
    heroAlt:
      "Sauce béarnaise jaune vif parsemée d’herbes hachées, dans une saucière en inox posée sur un set de table rouge",
    detailAlt: "Pavé de bœuf grillé et pommes de terre sautées, servis avec un ramequin de sauce béarnaise aux herbes",
    credits: {
      hero: {
        photographer: "Sacha47",
        url: "https://commons.wikimedia.org/wiki/File:Sauce_Bearnaise_2.jpg",
        source: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
      },
      detail: {
        photographer: "Tangopaso",
        url: "https://commons.wikimedia.org/wiki/File:Restaurant_les_Minist%C3%A8res_(contrefilet_b%C3%A9arnaise).jpg",
        source: "Wikimedia Commons",
        license: "Public domain",
      },
    },
  },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  hero,
  detail,
  theme: {
    accent: "#E0B02A",
    onAccent: "#1B1712",
    ink: "#7A5A00",
    tint: "#FAF3D9",
    deep: "#161003",
    focus: "47% 42%",
  },
});
