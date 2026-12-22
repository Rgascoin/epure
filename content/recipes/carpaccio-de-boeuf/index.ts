import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t carpaccio-de-boeuf
 */
export default defineRecipe({
  slug: "carpaccio-de-boeuf",
  title: "Carpaccio de bœuf",
  seoTitle: "Carpaccio de bœuf maison : le trancher fin et sûr",
  tagline: "Une heure de froid, puis le couteau.",
  description:
    "Carpaccio de bœuf pour 4 en entrée : 320 g de filet du jour, raffermi 1 heure au congélateur, tranché fin, avec citron, roquette et parmesan. 1 h 20.",
  summary:
    "Pour 4 personnes en entrée, placez 320 g de filet de bœuf du jour 1 heure au congélateur : raffermi, il se tranche à 2 mm au couteau. Étalez les tranches sur des assiettes froides, assaisonnez au dernier moment de 4 cuillères à soupe d’huile d’olive et d’un demi-citron, puis ajoutez roquette, câpres et 40 g de parmesan. Comptez 1 h 20, dont 20 minutes de travail. La viande est crue : servez aussitôt.",
  intro: [
    "Le carpaccio, ce sont des tranches de bœuf cru assez fines pour qu’on devine l’assiette au travers. Le plat est né à Venise au milieu du XXe siècle. La version servie ici, au citron, à la roquette et au parmesan, est celle de presque toutes les tables italiennes de France.",
    "La viande est crue, donc tout commence chez le boucher. On lui dit que c’est pour un carpaccio, on achète le jour même, on garde au froid et on sert sans attendre.",
    "À la maison, ce qui coince, c’est la tranche. Une viande souple glisse sous la lame. Une heure au congélateur la raffermit juste assez, et un bon couteau suffit.",
  ],
  category: "Entrée",
  cuisine: "Italienne",
  keywords: [
    "carpaccio de bœuf",
    "recette carpaccio de bœuf",
    "carpaccio de bœuf maison",
    "carpaccio bœuf parmesan roquette",
    "quelle viande pour carpaccio",
    "trancher un carpaccio au couteau",
    "sauce carpaccio citron huile d’olive",
    "carpaccio de bœuf câpres",
  ],
  diet: ["glutenFree"],
  servings: 4,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 20, cook: 0, rest: 60 },
  difficulty: "Intermédiaire",
  cost: "€€€",
  season: ["Toute l’année"],
  tags: ["ete"],
  equipment: [
    "couteau à trancher long et bien affûté",
    "planche propre, réservée à la viande crue",
    "film alimentaire et papier cuisson",
    "rouleau à pâtisserie",
    "économe, pour les copeaux de parmesan",
  ],
  ingredients: [
    {
      items: [
        {
          qty: 320,
          unit: "g",
          name: "filet de bœuf",
          note: "ou rumsteck bien paré, d’un seul morceau, acheté le jour même",
          step: 10,
        },
        { qty: 40, unit: "g", name: "parmesan", note: "en morceau", step: 5 },
        { qty: 50, unit: "g", name: "roquette", step: 10 },
        { qty: 4, unit: "cas", name: "huile d’olive", note: "fruitée", step: 0.5 },
        { qty: 0.5, name: "citron", plural: "citrons", note: "le jus", step: 0.5 },
        { qty: 1, unit: "cas", name: "câpres", note: "égouttées", step: 0.5 },
        { qty: 2, unit: "pincee", name: "fleur de sel", step: 1 },
        { qty: 6, unit: "tour", name: "poivre", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La viande",
      steps: [
        {
          title: "Raffermir au froid",
          text: "Épongez la viande, retirez la moindre membrane, puis serrez-la dans du film en un cylindre régulier. Placez-la 1 heure au congélateur. Elle doit être ferme dessus et céder encore un peu sous le doigt : si elle est dure comme un bloc, attendez quelques instants avant de trancher.",
          timer: { minutes: 60, label: "Viande au congélateur" },
          tip: "Ce passage au froid sert seulement à trancher. Il ne rend pas la viande plus sûre : les bactéries survivent à la congélation.",
        },
        {
          title: "Préparer la garniture",
          text: "Mettez {quatre assiettes} au réfrigérateur. Taillez le parmesan en copeaux à l’économe, lavez et essorez la roquette, égouttez les câpres. Tout doit être prêt avant que la viande sorte du froid.",
        },
        {
          title: "Trancher finement",
          text: "Lavez-vous les mains. Sur la planche propre, coupez la viande perpendiculairement aux fibres, en tranches de 2 mm environ, avec de longs mouvements, sans appuyer. Essuyez la lame de temps en temps. Si la viande ramollit, remettez-la quelques minutes au froid.",
          tip: "Une tranche trop épaisse se rattrape : glissez-la entre deux feuilles de papier cuisson et passez le rouleau, sans taper.",
        },
      ],
    },
    {
      title: "Le dressage",
      steps: [
        {
          title: "Étaler sur l’assiette",
          text: "Disposez les tranches sur les assiettes froides, en une seule couche, à peine chevauchées. Si vos invités ne sont pas à table, filmez au contact et gardez au réfrigérateur, une demi-heure au plus.",
        },
        {
          title: "Assaisonner et servir",
          text: "Au moment de servir, versez l’huile d’olive en filet, puis le jus de citron. Ajoutez la fleur de sel, le poivre, les câpres, la roquette au centre et les copeaux de parmesan. Portez à table sans attendre. Lavez ensuite planche, couteau et mains à l’eau chaude et au savon.",
          tip: "L’huile avant le citron : elle protège un peu la viande, qui garde sa couleur rouge plus longtemps.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le froid tient la tranche",
      text: "L’eau contenue dans la viande commence à geler un peu en dessous de 0 °C. À ce stade, une partie seulement est en glace : le muscle devient ferme sans être dur. La lame ne le déforme plus et peut couper très fin.",
    },
    {
      title: "Le citron cuit sans chaleur",
      text: "L’acide du citron déforme les protéines de surface, un peu comme la chaleur. La viande perd son rouge et devient gris-brun au bout de quelques minutes. Cela ne la stérilise pas : c’est une question de couleur et de texture, rien de plus.",
    },
    {
      title: "Couper en travers des fibres",
      text: "Un muscle est un faisceau de fibres longues. Tranchées en travers, elles deviennent très courtes et la tranche fond sous la dent. Coupées dans leur longueur, elles restent filandreuses, même sur 2 mm.",
    },
  ],
  tips: [
    "Dites au boucher que la viande sera mangée crue. Il peut aussi la trancher à la machine : gardez-la alors au froid et servez-la dans les heures qui suivent.",
    "Rapportez-la dans un sac isotherme, et rangez-la aussitôt dans la zone la plus froide du réfrigérateur.",
    "Goûtez les câpres et le parmesan avant de saler : à eux deux, ils salent déjà beaucoup.",
    "Prévoyez du pain grillé et une salade à côté, ou une assiette de frites pour en faire un plat. Comptez alors 120 g de viande par personne.",
  ],
  mistakes: [
    "Utiliser un steak en barquette ou une viande achetée l’avant-veille : le cru demande une pièce entière, fraîche du jour. Dans le doute, faites-la cuire.",
    "Assaisonner à l’avance : le citron grise la viande et le sel fait sortir son jus. Tout se fait à la dernière minute.",
    "Laisser la viande une nuit au congélateur : elle devient dure comme la pierre et rend de l’eau. Une heure suffit pour un petit cylindre.",
    "Trancher avec un couteau émoussé : il écrase et déchire. Affûtez-le avant, c’est aussi moins dangereux.",
  ],
  variations: [
    {
      title: "Au pesto",
      text: "Remplacez le citron et la moitié de l’huile par 2 cuillères à soupe de pesto détendu avec un filet d’huile. Gardez le parmesan, supprimez les câpres.",
    },
    {
      title: "Au vinaigre balsamique",
      text: "Remplacez le citron par 1 cuillère à soupe de vinaigre balsamique, versée en gouttes. Ajoutez quelques noisettes concassées, en prévenant vos invités : c’est un fruit à coque.",
    },
    {
      title: "Juste saisi",
      text: "Poêlez le morceau entier à feu très vif, 1 minute sur chaque face, puis refroidissez-le et tranchez-le de la même façon. Le cœur reste cru, avec un bord grillé. Les précautions sont les mêmes.",
    },
  ],
  storage:
    "Le carpaccio ne se garde pas : on le mange dès qu’il est assaisonné, et on jette les restes crus. La viande entière reste au réfrigérateur, entre 0 et 4 °C, et se prépare le jour de l’achat. S’il vous reste un morceau non assaisonné, faites-le cuire le jour même, à cœur.",
  pairing: "Un rouge léger servi frais, bardolino ou gamay, ou un blanc italien sec.",
  easy: {
    shortcut: "carpaccio de bœuf prêt à servir, rayon frais",
    note: "Vous gagnez l’heure de congélateur et la découpe, l’étape la plus délicate. Les tranches sont fines et régulières, la viande a souvent moins de goût qu’un filet de boucher. Lisez la date limite, gardez la chaîne du froid, et préférez une barquette nature à une version déjà marinée.",
    times: { prep: 10, cook: 0 },
    ingredients: [
      {
        items: [
          { qty: 320, unit: "g", name: "carpaccio de bœuf nature", note: "au rayon frais, non mariné", step: 10 },
          { qty: 40, unit: "g", name: "parmesan", note: "en copeaux", step: 5 },
          { qty: 50, unit: "g", name: "roquette", step: 10 },
          { qty: 4, unit: "cas", name: "huile d’olive", note: "fruitée", step: 0.5 },
          { qty: 0.5, name: "citron", plural: "citrons", note: "le jus", step: 0.5 },
          { qty: 1, unit: "cas", name: "câpres", note: "égouttées", step: 0.5 },
          { qty: 2, unit: "pincee", name: "fleur de sel", step: 1 },
          { qty: 6, unit: "tour", name: "poivre", step: 1 },
        ],
      },
    ],
    method: [
      {
        title: "Le dressage",
        steps: [
          {
            title: "Étaler les tranches",
            text: "Sortez la viande au dernier moment. Décollez les tranches une à une et étalez-les sur des assiettes froides, en une seule couche.",
          },
          {
            title: "Assaisonner et servir",
            text: "Versez l’huile, puis le citron. Ajoutez la fleur de sel, le poivre, les câpres, la roquette et le parmesan, et servez aussitôt.",
          },
        ],
      },
    ],
  },
  faq: [
    {
      q: "Quelle viande choisir pour un carpaccio de bœuf ?",
      a: "Le filet, tendre et sans nerf, est le plus facile. Le rumsteck ou la tranche conviennent aussi, moins chers et plus goûteux, à condition d’être bien parés. Prenez une pièce entière chez le boucher, en précisant qu’elle sera mangée crue.",
    },
    {
      q: "Le carpaccio de bœuf est-il dangereux ?",
      a: "Le risque existe, comme pour toute viande crue : elle peut porter des bactéries comme E. coli ou les salmonelles, et des parasites. Une viande du jour, un froid constant et des mains propres le réduisent, sans le supprimer. Les personnes fragiles doivent s’en passer.",
    },
    {
      q: "Peut-on manger du carpaccio enceinte ?",
      a: "Non. La viande crue expose à la toxoplasmose, à la listériose et à d’autres infections. Elle est aussi déconseillée aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées. Pour eux, servez les mêmes garnitures sur un bœuf cuit à cœur.",
    },
    {
      q: "Comment trancher un carpaccio sans machine ?",
      a: "Mettez la viande filmée 1 heure au congélateur, puis tranchez-la à 2 mm avec un long couteau bien affûté, en travers des fibres. Aplatissez les tranches trop épaisses au rouleau, entre deux feuilles de papier cuisson.",
    },
    {
      q: "Peut-on préparer le carpaccio à l’avance ?",
      a: "Oui, mais très peu : les tranches nature attendent une demi-heure au réfrigérateur, filmées au contact. L’assaisonnement se fait à table. Préparez plutôt d’avance le parmesan, la roquette et les assiettes froides.",
    },
    {
      q: "Quelle quantité de carpaccio par personne ?",
      a: "80 g en entrée, 120 à 150 g en plat. Avec des tranches de 2 mm, 80 g couvrent déjà une assiette de taille normale.",
    },
  ],
  nutrition: {
    calories: 268,
    protein: 21,
    fat: 19.8,
    saturatedFat: 5.4,
    carbs: 1,
    sugar: 0.6,
    fiber: 0.4,
    sodium: 390,
  },
  annotations: { hero: "assaisonné à la dernière minute", detail: "une seule couche, pas deux" },
  images: {
    heroAlt: "Carpaccio de bœuf en fines tranches rouges, couvert de roquette et de larges copeaux de parmesan",
    detailAlt: "Tranches de carpaccio de bœuf aux câpres sur une assiette blanche, avec huile d’olive et poivre à côté",
    credits: {
      hero: {
        photographer: "Nadin Sh",
        url: "https://www.pexels.com/photo/carpaccio-served-in-a-restaurant-20807274/",
      },
      detail: {
        photographer: "Malidate Van",
        url: "https://www.pexels.com/photo/meat-with-vegetable-and-seasonings-on-plate-769290/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: {
    accent: "#C8414B",
    onAccent: "#FFFFFF",
    ink: "#9E2632",
    tint: "#FCEEEE",
    deep: "#190B0D",
    focus: "50% 50%",
  },
});
