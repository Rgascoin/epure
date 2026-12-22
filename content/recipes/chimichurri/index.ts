import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

/*
 * Règles : docs/recette-brief.md (résumé) et docs/guide-redaction-recettes.md (référence).
 * Vérifier : pnpm recipes:check -t chimichurri
 */
export default defineRecipe({
  slug: "chimichurri",
  title: "Chimichurri",
  seoTitle: "Chimichurri maison : la sauce verte des grillades",
  tagline: "Au couteau, pas au mixeur.",
  description:
    "Chimichurri maison pour 6 : 40 g de persil, origan, 3 gousses d’ail, piment, vinaigre et 10 cl d’huile. 15 minutes au couteau, 30 minutes de repos.",
  summary:
    "Pour 6 personnes, soit environ 20 cl, hachez au couteau 40 g de feuilles de persil plat, 3 gousses d’ail et 1 piment rouge. Mélangez avec 2 cuillères à café d’origan séché, une demi-cuillère à café de sel, 3 cuillères à soupe de vinaigre de vin rouge et 10 cl d’huile. Laissez reposer 30 minutes avant de servir sur une viande grillée. Comptez 45 minutes, dont 15 de travail.",
  intro: [
    "Le chimichurri est la sauce des grillades en Argentine et en Uruguay. Du persil, de l’origan, de l’ail, du piment, du vinaigre et de l’huile, le tout cru et haché. On le pose sur la viande à table, à la cuillère.",
    "Au mixeur, il devient une purée verte qui ressemble à un pesto acide. Ce n’est pas la même chose. Il doit rester des morceaux, dans une huile claire et parfumée.",
    "Le conseil qui change tout : du temps. Une demi-heure de repos suffit pour que l’origan sec se réhydrate et que le vinaigre calme l’ail.",
  ],
  category: "Sauce",
  cuisine: "Argentine",
  keywords: [
    "chimichurri",
    "sauce chimichurri",
    "recette chimichurri",
    "chimichurri argentin",
    "sauce pour côte de bœuf",
    "sauce verte pour viande",
    "sauce pour grillades",
    "sauce barbecue au persil",
  ],
  diet: ["vegetarian", "vegan", "glutenFree"],
  servings: 6,
  servingsLabel: { one: "personne", other: "personnes" },
  times: { prep: 15, cook: 0, rest: 30 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: ["barbecue", "ete"],
  equipment: ["grand couteau bien affûté", "planche", "bol", "bocal propre de 30 cl"],
  ingredients: [
    {
      items: [
        { qty: 2, unit: "cac", name: "origan séché", step: 0.5 },
        { qty: 0.5, unit: "cac", name: "sel fin", step: 0.25 },
        { qty: 1, unit: "cas", name: "eau tiède", step: 0.5 },
        { qty: 40, unit: "g", name: "persil plat", note: "les feuilles, soit {2 bottes} environ", step: 5 },
        { qty: 3, unit: "gousse", name: "ail", note: "dégermées", step: 1 },
        { qty: 1, name: "piment rouge frais", plural: "piments rouges frais", note: "moyen, épépiné", step: 1 },
        { qty: 3, unit: "cas", name: "vinaigre de vin rouge", step: 0.5 },
        { qty: 10, unit: "cl", name: "huile d’olive", note: "douce, ou tournesol", step: 1 },
      ],
    },
  ],
  method: [
    {
      title: "La sauce",
      steps: [
        {
          title: "Réhydrater l’origan",
          text: "Mettez l’origan et le sel dans le bol, versez l’eau tiède et mélangez. Laissez-les pendant que vous hachez le reste : le sel fond et l’origan rend son parfum.",
        },
        {
          title: "Hacher le persil",
          text: "Lavez le persil et séchez-le bien. Rassemblez les feuilles en boule serrée et hachez-les au couteau, assez finement pour qu’elles tiennent sur une cuillère, sans en faire une purée.",
          tip: "Un couteau émoussé écrase les feuilles et tache la planche en vert : c’est du goût perdu. Affûtez-le avant.",
        },
        {
          title: "Hacher ail et piment",
          text: "Hachez l’ail très finement, puis le piment en tout petits dés. Lavez-vous les mains aussitôt après et ne vous touchez pas les yeux.",
        },
        {
          title: "Mélanger",
          text: "Ajoutez le persil, l’ail et le piment dans le bol, puis le vinaigre. Mélangez, et versez l’huile en dernier. La sauce doit être souple, avec les herbes juste couvertes d’huile.",
        },
        {
          title: "Laisser reposer",
          text: "Couvrez et laissez reposer 30 minutes au frais, puis goûtez : ajoutez du sel ou un trait de vinaigre si besoin. Sortez-la quelques instants avant de servir pour que l’huile redevienne fluide, et remuez.",
          timer: { minutes: 30, label: "Repos de la sauce" },
          tip: "Posez-la sur la viande déjà cuite et tranchée. Sur le gril, les herbes et l’ail brûleraient.",
        },
      ],
    },
  ],
  science: [
    {
      title: "Le vinaigre calme l’ail",
      text: "Le piquant de l’ail naît quand on le coupe, par l’action d’une enzyme, l’alliinase. L’acide du vinaigre freine cette enzyme. Un ail haché puis mis au vinaigre reste donc plus doux qu’un ail haché laissé à l’air.",
    },
    {
      title: "L’acidité allège la viande",
      text: "Une viande grillée persillée tapisse la bouche de gras. L’acide stimule la salive et donne une sensation de fraîcheur entre deux bouchées. C’est pour cela que la sauce est bien plus vinaigrée qu’un pesto.",
    },
    {
      title: "Pourquoi le vert ternit",
      text: "En milieu acide, la chlorophylle perd son magnésium et vire au vert olive. Un chimichurri du lendemain est donc plus sombre. Le goût, lui, a gagné : les arômes sont passés dans l’huile.",
    },
  ],
  tips: [
    "Gardez l’origan sec. C’est lui qu’on attend dans cette sauce, et il supporte mieux le repos que le frais.",
    "Pour plus de piquant, laissez une partie des graines du piment, ou ajoutez une pincée de flocons.",
    "Servez-la à température ambiante : froide, l’huile d’olive fige et masque les herbes.",
    "Utilisez aussi les tiges fines du persil, hachées très menu. Elles ont autant de goût que les feuilles.",
  ],
  mistakes: [
    "Tout passer au mixeur : on obtient une purée opaque et amère. Si vous y tenez, trois ou quatre impulsions, et l’huile à la main.",
    "Servir la sauce tout de suite : l’origan croque et l’ail domine. Attendez au moins une demi-heure.",
    "Mal sécher le persil : l’eau dilue le vinaigre et la sauce se garde moins bien. Un passage à l’essoreuse suffit.",
    "Mariner longtemps la viande dedans : le vinaigre ramollit la surface. Une heure au plus, dans une portion à part que vous ne servirez pas.",
  ],
  variations: [
    {
      title: "Rouge",
      text: "Ajoutez 1 cuillère à soupe de paprika doux et 1 tomate épépinée, coupée en dés minuscules. Cette version se mange le jour même.",
    },
    {
      title: "Sans piment",
      text: "Remplacez le piment frais par un quart de poivron rouge en petits dés. La couleur reste, le piquant disparaît, et les enfants en reprennent.",
    },
    {
      title: "Au labo des sauces",
      text: "Plus ou moins vinaigré, à la coriandre, à l’échalote, au citron ou au paprika fumé : le labo des sauces du site donne chaque version avec ses quantités.",
    },
  ],
  storage:
    "3 jours au réfrigérateur, dans un bocal propre et fermé. Sortez-la un peu avant de servir. Ne la gardez jamais à température ambiante : de l’ail et des herbes crus sous l’huile présentent un risque de botulisme. Jetez ce qui a passé plus de 2 heures sur la table.",
  pairings: [
    { slug: "cote-de-boeuf", role: "with", why: "à la cuillère, sur les tranches juste coupées" },
    { slug: "brochettes-de-poulet", role: "with", why: "en filet sur les brochettes, à la sortie du gril" },
    { slug: "burger-maison", role: "with", why: "une cuillerée sur le steak, à la place des cornichons" },
    { slug: "pommes-de-terre-roties", role: "with", why: "mélangé aux pommes de terre brûlantes, hors du four" },
    { slug: "legumes-rotis-au-four", role: "with", why: "en filet sur les légumes, juste avant de servir" },
  ],
  lab: {
    makes: "environ 20 cl, de quoi assaisonner une grillade pour 6",
    dial: {
      label: "Acidité",
      steps: [
        {
          id: "douce",
          label: "douce",
          set: { "vinaigre de vin rouge": 2 },
          effect:
            "Avec 2 cuillères de vinaigre, les herbes passent devant. L’ail pique un peu plus, le vinaigre le retient moins.",
          use: "un poulet, un poisson, des légumes",
        },
        {
          id: "vive",
          label: "vive",
          base: true,
          effect: "3 cuillères de vinaigre pour 10 cl d’huile : elle tranche nettement avec le gras de la viande.",
          use: "une côte de bœuf, des saucisses, des brochettes",
        },
        {
          id: "mordante",
          label: "mordante",
          set: { "vinaigre de vin rouge": 4 },
          effect: "Avec 4 cuillères, l’acidité domine. Laissez-la reposer une heure, elle s’arrondit un peu.",
          use: "une viande très grasse, travers de porc ou entrecôte persillée",
        },
      ],
    },
    additions: [
      {
        id: "coriandre",
        label: "coriandre",
        name: "Chimichurri à la coriandre",
        items: [{ qty: 20, unit: "g", name: "coriandre fraîche", note: "feuilles et tiges fines", step: 5 }],
        how: "Hachez la coriandre au couteau avec le persil, et ajoutez une cuillère à soupe d’huile si la sauce paraît sèche.",
        effect: "Plus fraîche et plus citronnée, pour un poisson ou un poulet.",
      },
      {
        id: "echalote",
        label: "échalote",
        name: "Chimichurri à l’échalote",
        items: [{ qty: 1, name: "échalote", plural: "échalotes", note: "petite, ciselée très fin", step: 1 }],
        how: "Laissez l’échalote dans le vinaigre pendant que vous hachez les herbes, puis versez le tout dans le bol.",
        effect: "Du croquant et une douceur piquante, pour un burger.",
      },
      {
        id: "citron",
        label: "citron",
        name: "Chimichurri au citron",
        items: [{ qty: 3, unit: "cas", name: "jus de citron", step: 0.5 }],
        replaces: ["vinaigre de vin rouge"],
        how: "Versez le jus à la place du vinaigre, au dernier moment. Mangez cette version le jour même.",
        effect: "Plus légère, faite pour les poissons et les légumes grillés.",
      },
      {
        id: "paprika-fume",
        label: "paprika fumé",
        name: "Chimichurri au paprika fumé",
        items: [{ qty: 1, unit: "cac", name: "paprika fumé", step: 0.5 }],
        how: "Mélangez le paprika à l’origan et au sel, avant l’eau tiède.",
        effect: "Un goût de braise, utile quand la viande a cuit à la poêle.",
      },
    ],
    blends: [],
  },
  faq: [
    {
      q: "Avec quoi servir du chimichurri ?",
      a: "Avec une viande rouge grillée d’abord : côte de bœuf, entrecôte, bavette. Il va aussi très bien au poulet, aux saucisses, aux crevettes et aux légumes rôtis. Comptez 2 cuillères à soupe par personne.",
    },
    {
      q: "Quelle différence entre le chimichurri et le pesto ?",
      a: "Le chimichurri est une sauce au persil et à l’origan, vinaigrée et pimentée, sans fromage ni pignons. Le pesto est une pâte de basilic au parmesan, sans acidité. L’un se pose sur les grillades, l’autre se mêle aux pâtes.",
    },
    {
      q: "Peut-on préparer le chimichurri la veille ?",
      a: "Oui, il est même plus rond le lendemain. Gardez-le au réfrigérateur dans un bocal fermé et sortez-le un peu avant le repas. Sa couleur sera plus sombre, c’est le vinaigre qui agit sur le persil.",
    },
    {
      q: "Le chimichurri est-il très piquant ?",
      a: "Non, il est surtout frais et vinaigré. Avec un piment moyen épépiné, il chauffe à peine. Vous pouvez le remplacer par un peu de poivron rouge, ou au contraire garder les graines.",
    },
    {
      q: "Peut-on faire mariner la viande dans le chimichurri ?",
      a: "Oui, une heure au plus au réfrigérateur, car le vinaigre finit par ramollir la surface. Essuyez la viande avant de la griller pour que l’ail ne brûle pas, et jetez la marinade : elle a touché de la viande crue.",
    },
  ],
  nutrition: {
    calories: 143,
    protein: 0.4,
    fat: 15.4,
    saturatedFat: 2.2,
    carbs: 1,
    sugar: 0.2,
    fiber: 0.5,
    sodium: 200,
  },
  annotations: { hero: "une demi-heure, puis on goûte", detail: "sur la viande, jamais au feu" },
  images: {
    heroAlt: "Bocal de chimichurri aux herbes et au piment sous une huile rougie, à côté d’un bouquet de persil",
    detailAlt: "Pièce de bœuf rosée couverte de chimichurri vert, servie dans une assiette noire",
    credits: {
      hero: {
        photographer: "Los Muertos Crew",
        url: "https://www.pexels.com/photo/photo-of-a-jar-with-chimichurri-8279861/",
      },
      detail: {
        photographer: "Deane Bayas",
        url: "https://www.pexels.com/photo/gourmet-steak-dish-with-chimichurri-sauce-30112336/",
      },
    },
  },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  hero,
  detail,
  theme: { accent: "#A9B547", onAccent: "#1B1712", ink: "#56600F", tint: "#F6F8E6", deep: "#12140A", focus: "50% 62%" },
});
