import type { PoultryGestureGuide } from "../guide";

export const quadrillerUnMagret: PoultryGestureGuide = {
  category: "volaille",
  slug: "quadriller-un-magret-de-canard",
  title: "Quadriller un magret de canard",
  gesture: "Quadriller",
  tagline: "Ouvrir la graisse, épargner la chair.",
  seoTitle: "Quadriller un magret de canard : le geste en 3D",
  description:
    "Parer un magret de canard, quadriller la peau sans toucher la chair, puis le trancher en biais. Le geste montré en 3D, étape par étape, avec les repères utiles.",
  summary:
    "Pour quadriller un magret, retirez d’abord le gras qui dépasse de la chair, puis incisez la peau en croisillons, un trait tous les centimètres dans un sens puis dans l’autre. La lame traverse la graisse et s’arrête avant la chair. La graisse fond alors mieux et la peau dore sans se rétracter. Après cuisson et repos, tranchez le magret en biais, peau contre la planche.",
  keywords: [
    "quadriller un magret",
    "quadriller un magret de canard",
    "parer un magret",
    "inciser la peau du magret",
    "trancher un magret",
    "découper un magret de canard",
  ],
  species: { slug: "canard", name: "Magret de canard", latin: "Cairina moschata × Anas platyrhynchos" },
  plate: "magret",
  boneless: true,
  supply: "1 magret de canard de 350 à 400 g",
  level: "Facile",
  minutes: 5,
  tools: ["Couteau bien affûté", "Planche à découper", "Papier absorbant"],
  steps: [
    {
      title: "Prendre ses repères",
      text: "Posez le magret peau contre la planche. La chair rouge est bordée d’une couche de graisse qui dépasse sur les côtés. Cherchez du doigt le petit nerf blanc, côté chair. Épongez les deux faces au papier absorbant, sans rincer.",
      tip: "Travaillez le magret froid, à la sortie du réfrigérateur : la graisse est ferme et la lame y trace des traits nets.",
      notes: [
        { id: "chair", text: "la chair", anchor: { on: "bird", at: [-0.12, 0.09, 0] }, dx: -90, dy: -110 },
        { id: "nerf", text: "le petit nerf blanc", anchor: { on: "bird", at: [0.12, 0.08, 0.027] }, dx: 60, dy: -110 },
        {
          id: "gras",
          text: "le gras qui dépasse",
          anchor: { on: "bird", at: [-0.02, 0.022, 0.158], inside: true },
          dx: -110,
          dy: 66,
        },
      ],
    },
    {
      title: "Parer les bords",
      text: "Coupez la graisse au ras de la chair, tout autour, la lame bien droite. Glissez ensuite la pointe sous le nerf et retirez-le en le tenant de l’autre main.",
      tip: "Fondues à feu doux, puis filtrées, les parures donnent une graisse parfaite pour des pommes de terre sautées.",
      notes: [
        {
          id: "ras",
          text: "au ras de la chair",
          anchor: { on: "bird", at: [0.26, 0.02, 0.05] },
          dx: 50,
          dy: -92,
          after: true,
        },
        {
          id: "parure",
          text: "la parure, à fondre",
          anchor: { on: "bird", at: [-0.15, 0.022, 0.15], piece: "strip", inside: true },
          dx: -60,
          dy: 46,
          after: true,
        },
      ],
    },
    {
      title: "Quadriller la peau",
      text: "Retournez le magret, peau vers vous. Incisez en biais, un trait tous les centimètres, puis recommencez dans l’autre sens pour former des croisillons. La lame traverse la peau et la graisse, et s’arrête avant la chair.",
      tip: "Un fond d’entaille rouge signale que vous êtes allé trop loin : la chair perdra son jus à cet endroit. Laissez glisser la lame sous son propre poids.",
      notes: [
        {
          id: "cm",
          text: "un trait tous les centimètres",
          anchor: { on: "bird", at: [-0.09, 0, 0.05] },
          dx: -90,
          dy: -110,
          after: true,
        },
        {
          id: "graisse",
          text: "la graisse, pas la chair",
          anchor: { on: "bird", at: [0.12, 0, -0.03] },
          dx: 90,
          dy: 104,
          after: true,
        },
      ],
    },
    {
      title: "Cuire et laisser reposer",
      text: "Posez le magret côté peau dans une poêle froide, sans matière grasse, et laissez la graisse fondre à feu moyen-doux, 12 minutes environ. Retournez-le 3 minutes côté chair, puis laissez-le reposer 15 minutes sous une feuille d’aluminium, sans serrer.",
      tip: "Lavez la planche et le couteau pendant la cuisson : ils ont touché la chair crue et vont servir à trancher.",
      notes: [
        {
          id: "dore",
          text: "la peau dore",
          anchor: { on: "bird", at: [-0.2, 0, 0.0] },
          dx: -70,
          dy: -140,
          after: true,
        },
      ],
    },
    {
      title: "Trancher en biais",
      text: "Posez le magret peau contre la planche. Inclinez la lame et taillez des tranches de 1 cm : elle traverse la chair tendre, puis finit nette sur la peau croustillante.",
      tip: "Peau dessus, la lame écrase la croûte avant de la couper et la chair s’affaisse. Peau dessous, la tranche garde sa forme.",
      notes: [
        {
          id: "tranche",
          text: "des tranches de 1 cm",
          anchor: { on: "bird", at: [0.09, 0.075, 0.03], piece: "slice3" },
          dx: 80,
          dy: -96,
          after: true,
        },
        {
          id: "peau",
          text: "la peau, contre la planche",
          anchor: { on: "bird", at: [-0.17, 0.012, 0.13], piece: "slice9" },
          dx: -90,
          dy: 34,
          after: true,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Pourquoi quadriller la peau du magret ?",
      a: "Pour que la graisse s’échappe. Les entailles l’aident à fondre, la peau devient croustillante et le magret se rétracte moins dans la poêle. Sans quadrillage, il reste une couche de gras molle sous la peau.",
    },
    {
      q: "Jusqu’où enfoncer la lame ?",
      a: "Jusqu’au bas de la graisse, sans toucher la chair, soit 5 à 8 mm selon le magret. Le fond de l’entaille doit rester blanc. S’il est rouge, arrêtez-vous plus haut au trait suivant.",
    },
    {
      q: "Faut-il rincer le magret avant de le préparer ?",
      a: "Non. Comme toute volaille crue, il s’éponge au papier absorbant et ne se rince pas : l’eau projette les bactéries autour de l’évier. Lavez ensuite la planche, le couteau et vos mains à l’eau chaude et au savon.",
    },
    {
      q: "À quelle température servir un magret ?",
      a: "L’usage est de le servir rosé, autour de 55 à 57 °C à cœur après repos. Cette cuisson n’élimine pas toutes les bactéries : pour une femme enceinte, un jeune enfant, une personne âgée ou fragile, allez jusqu’à 74 °C à cœur, le repère de toutes les volailles.",
    },
  ],
  recipes: [
    { slug: "magret-de-canard", step: 2, gesture: "Parer les magrets", at: "Parer les magrets" },
    { slug: "magret-de-canard", step: 3, gesture: "Quadriller la peau", at: "Quadriller la peau" },
    { slug: "magret-de-canard", step: 5, gesture: "Trancher en biais", at: "Trancher et servir" },
  ],
  recipesNote: "Un seul magret, trois gestes : parer, quadriller, trancher.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
};
