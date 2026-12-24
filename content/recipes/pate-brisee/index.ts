import { defineRecipe } from "@/lib/define-recipe";
import hero from "./hero.jpg";
import detail from "./detail.jpg";

export default defineRecipe({
  slug: "pate-brisee",
  title: "Pâte brisée",
  seoTitle: "Pâte brisée maison : la recette simple au beurre",
  tagline: "Du froid, et très peu de gestes.",
  description:
    "Pâte brisée maison pour un moule de 26 cm : 250 g de farine, 125 g de beurre très froid, un jaune et 50 ml d’eau. Prête à garnir en 1 h 30.",
  summary:
    "Pour 8 parts, soit un moule de 26 à 28 cm, sablez 250 g de farine avec 125 g de beurre très froid et une demi-cuillerée à café de sel, puis liez avec 1 jaune d’œuf et 50 ml d’eau glacée. Laissez reposer 30 minutes au frais, étalez sur 3 mm et cuisez à blanc 25 minutes à 200 °C. Comptez 1 h 30 en tout, dont 20 minutes de travail.",
  intro: [
    "C’est la pâte des quiches et des tartes salées, et celle des tartes aux fruits qui n’ont pas besoin d’un fond sucré. De la farine, moitié moins de beurre, un peu d’eau : tout le monde a déjà ça chez soi.",
    "Elle rate pour deux raisons. Le beurre a fondu dans la farine, et la pâte devient grasse et compacte ; ou bien on l’a pétrie, et elle se rétracte au four. Gardez tout au froid et arrêtez-vous dès que la boule tient.",
  ],
  category: "Base",
  cuisine: "Française",
  keywords: [
    "pâte brisée",
    "recette pâte brisée",
    "pâte brisée maison",
    "pâte brisée au beurre",
    "pâte à tarte maison",
    "pâte à quiche",
    "cuisson à blanc pâte brisée",
  ],
  diet: ["vegetarian"],
  servings: 8,
  servingsLabel: { one: "part", other: "parts" },
  times: { prep: 20, cook: 25, rest: 45 },
  difficulty: "Facile",
  cost: "€",
  season: ["Toute l’année"],
  tags: [],
  equipment: [
    "saladier",
    "rouleau à pâtisserie",
    "moule à tarte de 26 à 28 cm",
    "papier cuisson et billes de cuisson (ou haricots secs)",
  ],
  ingredients: [
    {
      items: [
        { qty: 250, unit: "g", name: "farine T55", step: 10 },
        { qty: 0.5, unit: "cac", name: "sel fin", step: 0.5 },
        { qty: 125, unit: "g", name: "beurre doux", note: "très froid, en dés", step: 5 },
        { qty: 1, name: "jaune d’œuf", plural: "jaunes d’œufs", step: 1 },
        { qty: 50, unit: "ml", name: "eau glacée", step: 5 },
      ],
    },
  ],
  method: [
    {
      title: "La pâte",
      steps: [
        {
          title: "Sabler la farine",
          text: "Mélangez la farine et le sel dans le saladier. Ajoutez le beurre froid et frottez entre le bout des doigts, vite, en soulevant la farine. Arrêtez quand le mélange ressemble à un sable grossier, avec encore quelques paillettes de beurre visibles.",
          tip: "Les mains chaudes font fondre le beurre. Passez-les sous l’eau froide et essuyez-les bien avant de commencer.",
        },
        {
          title: "Lier sans pétrir",
          text: "Battez le jaune d’œuf avec l’eau glacée et versez le tout au centre. Mélangez à la fourchette, puis rassemblez la pâte en boule du bout des doigts. Dès qu’elle tient, c’est fini. Si elle s’effrite encore, ajoutez {1 cuillerée à café} d’eau, pas plus.",
        },
        {
          title: "Laisser reposer au froid",
          text: "Aplatissez la boule en un disque de 2 cm d’épaisseur, filmez-la et mettez-la au réfrigérateur 30 minutes. Un disque refroidit plus vite qu’une boule, et il s’étale plus facilement.",
          timer: { minutes: 30, label: "Repos de la pâte" },
        },
      ],
    },
    {
      title: "Le fond de tarte",
      steps: [
        {
          title: "Étaler et foncer",
          text: "Sur un plan fariné, étalez la pâte sur 3 mm en la tournant d’un quart de tour entre deux passages. Enroulez-la sur le rouleau, déroulez-la sur le moule et poussez-la dans l’angle sans l’étirer. Coupez ce qui dépasse, piquez le fond à la fourchette.",
          tip: "Gardez une petite chute de pâte crue : elle bouchera une fissure après la cuisson.",
        },
        {
          title: "Refroidir le fond",
          text: "Préchauffez le four à 200 °C, chaleur statique. Pendant ce temps, laissez le moule garni 15 minutes au réfrigérateur : le beurre durcit, et les bords tiendront mieux.",
          timer: { minutes: 15, label: "Moule au frais" },
        },
        {
          title: "Cuire à blanc",
          text: "Couvrez la pâte de papier cuisson, remplissez de billes jusqu’en haut des bords et enfournez pour 15 minutes. Les bords doivent être pris et commencer à blondir.",
          timer: { minutes: 15, label: "À blanc, avec les billes" },
        },
        {
          title: "Sécher le fond",
          text: "Retirez les billes et le papier, puis remettez au four 8 à 10 minutes. Le fond est prêt quand il est mat, sec au toucher et blond clair. Pour une garniture qui recuit longtemps, sortez-le dès qu’il est mat.",
          timer: { minutes: 10, label: "À blanc, sans les billes" },
        },
      ],
    },
  ],
  science: [
    {
      title: "Pourquoi le beurre doit être froid",
      text: "Des morceaux de beurre encore solides séparent la farine en petits paquets. Au four, ils fondent et leur eau s’évapore : il reste des vides, et la pâte s’effrite sous la dent. Un beurre fondu enrobe tout de la même façon et donne une pâte compacte.",
    },
    {
      title: "Pourquoi elle se rétracte",
      text: "L’eau et le pétrissage forment du gluten, un réseau élastique qui tire sur la pâte à la chaleur. On ajoute donc peu d’eau, on mélange peu, et le repos au froid laisse ce réseau se détendre avant la cuisson.",
    },
  ],
  tips: [
    "Pesez l’eau comme le reste : une cuillerée de trop suffit à rendre la pâte dure.",
    "Au robot, travaillez par impulsions courtes et arrêtez-vous avant que la boule se forme.",
    "Étalez entre deux feuilles de papier cuisson si la pâte colle, plutôt que d’ajouter de la farine.",
    "Pour une garniture très humide, badigeonnez le fond chaud de blanc d’œuf battu et remettez-le au four 2 minutes.",
  ],
  mistakes: [
    "Pétrir pour obtenir une boule bien lisse : la pâte devient élastique et rétrécit. Quelques marbrures de beurre sont bon signe.",
    "Étirer la pâte pour atteindre les bords : elle reprend sa place au four. Soulevez-la et laissez-la descendre dans l’angle.",
    "Sauter le passage au froid du moule garni : les bords s’affaissent avant d’être saisis.",
    "Verser une garniture liquide sur une pâte crue : le fond reste mou. La cuisson à blanc règle le problème.",
  ],
  variations: [
    {
      title: "Pâte brisée sucrée",
      text: "Ajoutez 25 g de sucre en poudre à la farine et réduisez le sel à une pincée. Elle colore plus vite : surveillez les dernières minutes. C’est la version à prendre pour une tarte aux pommes.",
    },
    {
      title: "Sans œuf",
      text: "Supprimez le jaune et comptez 60 à 70 ml d’eau glacée en tout, versée peu à peu. La pâte est un peu moins friable et tout aussi bonne pour une quiche.",
    },
    {
      title: "À la farine complète",
      text: "Remplacez 100 g de farine blanche par de la farine complète T150 et ajoutez une cuillerée à soupe d’eau. Le goût est plus rustique, la pâte un peu plus fragile à étaler.",
    },
  ],
  storage:
    "La pâte crue se garde 2 jours au réfrigérateur, bien filmée, ou 2 mois au congélateur, en disque ou déjà dans le moule. Décongelez-la une nuit au réfrigérateur. Un fond cuit à blanc et non garni tient 2 jours dans une boîte, à température ambiante.",
  faq: [
    {
      q: "Quelle est la différence entre pâte brisée et pâte sablée ?",
      a: "La pâte brisée contient peu ou pas de sucre et se lie à l’eau : elle est croustillante et convient au salé comme au sucré. La pâte sablée contient du sucre et de l’œuf, elle est plus fondante et plus fragile. On la réserve aux desserts.",
    },
    {
      q: "Faut-il toujours cuire une pâte brisée à blanc ?",
      a: "Non. C’est nécessaire quand la garniture est liquide ou cuit peu, comme dans une quiche ou une tarte aux fruits crus. Une tarte aux pommes qui passe 40 minutes ou plus au four peut se faire sur une pâte crue.",
    },
    {
      q: "Pourquoi ma pâte brisée est-elle dure ?",
      a: "Parce qu’elle a reçu trop d’eau ou qu’elle a été trop travaillée. Les deux développent le gluten. La prochaine fois, ajoutez l’eau en deux fois et arrêtez-vous dès que les morceaux se tiennent.",
    },
    {
      q: "Combien de temps doit-elle reposer ?",
      a: "Trente minutes au réfrigérateur suffisent pour l’étaler sans qu’elle se rétracte trop. Une nuit entière convient très bien aussi : sortez-la alors 10 à 15 minutes avant de l’étaler, sinon elle casse.",
    },
    {
      q: "Quelle quantité de pâte pour un moule ?",
      a: "Avec 250 g de farine, on fonce un moule de 26 à 28 cm avec un peu de chutes. Pour un moule de 22 à 24 cm, 200 g de farine et 100 g de beurre suffisent.",
    },
  ],
  nutrition: { calories: 235, protein: 4, fat: 14, saturatedFat: 9, carbs: 23, sugar: 0, fiber: 1, sodium: 150 },
  annotations: { hero: "piquée, puis au frais", detail: "on pousse, on n’étire pas" },
  images: {
    heroAlt:
      "Pâte brisée crue foncée et piquée dans un moule blanc cannelé, avec des chutes et des emporte-pièces à côté",
    detailAlt: "Des mains pressent une pâte brisée contre le bord d’un moule à tarte, sur un plan de travail en bois",
    credits: {
      hero: {
        photographer: "Anna Pyshniuk",
        url: "https://www.pexels.com/photo/pie-crust-on-white-ceramic-plate-6145736/",
      },
      detail: {
        photographer: "Ciro Palomba",
        url: "https://www.pexels.com/photo/close-up-of-hands-preparing-pie-crust-at-home-31684207/",
      },
    },
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  hero,
  detail,
  theme: { accent: "#C9A067", onAccent: "#1B1712", ink: "#79603E", tint: "#F9F4ED", deep: "#14100A", focus: "40% 62%" },
});
