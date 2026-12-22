import type { FishGestureGuide } from "../guide";

export const trancherUnGravlax: FishGestureGuide = {
  category: "poisson",
  slug: "trancher-un-saumon-gravlax",
  title: "Trancher un saumon gravlax",
  gesture: "Trancher",
  tagline: "La lame presque couchée, un seul long geste.",
  seoTitle: "Trancher un saumon gravlax en biais, en 3D",
  description:
    "Comment trancher un saumon gravlax ou fumé : lame presque à plat, tranches de 2 à 3 mm prises depuis la queue, sans couper la peau. Le geste montré en 3D.",
  summary:
    "Pour trancher un saumon gravlax, posez-le bien froid côté peau sur la planche, la queue vers vous. Couchez un long couteau presque à plat, tranchant vers la queue, et retirez une première tranche irrégulière. Reculez ensuite de quelques millimètres à chaque passage : des tranches de 2 à 3 mm, d’un seul long geste, qui s’arrêtent sur la peau sans la couper.",
  keywords: [
    "trancher un saumon gravlax",
    "couper un gravlax",
    "trancher un saumon fumé",
    "découper un saumon fumé entier",
    "couteau à saumon",
    "tranches de saumon fines",
  ],
  species: { slug: "saumon", name: "Saumon", latin: "Salmo salar" },
  plate: "gravlax",
  boneless: true,
  supply: "1 morceau de gravlax, avec la peau",
  level: "Facile",
  minutes: 10,
  tools: ["Couteau à saumon", "Planche à découper", "Papier absorbant"],
  steps: [
    {
      title: "Poser le morceau",
      text: "Le gravlax est rincé, séché, couvert d’aneth et passé 30 minutes au congélateur : raffermi, il se tranche plus fin. Posez-le côté peau sur la planche, la queue vers vous. Prenez un couteau à saumon, à la lame longue, mince et souple, ou à défaut votre couteau le plus long, tout juste affûté.",
      tip: "Un linge humide sous la planche l’empêche de glisser. Avec une lame presque couchée, c’est important.",
      notes: [
        {
          id: "queue",
          text: "côté queue, vers vous",
          anchor: { on: "filet", u: 0.69, b: 0.2, h: 0.5, piece: "bloc" },
          dx: -90,
          dy: 30,
        },
        {
          id: "aneth",
          text: "l’aneth, bien tassé",
          anchor: { on: "filet", u: 0.5, b: 0.3, piece: "bloc" },
          dx: -90,
          dy: -50,
        },
        { id: "couteau", text: "lame longue et souple", anchor: { on: "knife", t: 0.4 }, dx: 60, dy: 44 },
      ],
    },
    {
      title: "Entamer côté queue",
      text: "Posez la lame sur le dessus, à une dizaine de centimètres du bout, presque couchée, le tranchant tourné vers la queue. Descendez en biais, en tirant le couteau sur toute sa longueur, jusqu’à toucher la peau. Ce premier morceau est épais et irrégulier : c’est l’entame. Elle ouvre le plan de coupe des tranches suivantes.",
      tip: "L’entame se mange aussi : en petits dés, sur un blini ou dans une salade de pommes de terre.",
      notes: [
        {
          id: "entame",
          text: "l’entame",
          anchor: { on: "filet", u: 0.65, b: 0.55, h: 0.8, piece: "entame" },
          dx: 96,
          dy: 10,
          after: true,
        },
        { id: "biais", text: "lame presque couchée", anchor: { on: "knife", t: 0.9 }, dx: 10, dy: 62 },
      ],
    },
    {
      title: "Trancher en biais",
      text: "Gardez le même angle et reculez de quelques millimètres vers la tête. Tirez une tranche de 2 à 3 mm d’un seul long mouvement, sans scier ni appuyer. Près de la peau, redressez à peine la lame pour détacher la tranche : la peau et la chair brune restent sur la planche. Recommencez, la main libre posée à plat derrière la lame.",
      tip: "On doit deviner la lame à travers la tranche. Si elle se déchire, le couteau accroche ou le saumon a tiédi : essuyez l’un, remettez l’autre au frais.",
      notes: [
        {
          id: "tranches",
          text: "2 à 3 mm, pas plus",
          anchor: { on: "filet", u: 0.57, b: 0.3, h: 0.6, piece: "tranche-6" },
          dx: 30,
          dy: 96,
          after: true,
        },
        {
          id: "peau",
          text: "la peau reste en place",
          anchor: { on: "filet", u: 0.675, b: 0.5, h: 0, piece: "peau" },
          dx: 40,
          dy: 70,
          after: true,
        },
      ],
    },
    {
      title: "Dresser et garder le reste",
      text: "Posez les tranches sur une assiette froide, chacune à moitié sur la précédente. Servez aussitôt, avec la sauce à la moutarde et à l’aneth. Rabattez la peau libérée sur la coupe du morceau restant, filmez-le serré et remettez-le au réfrigérateur : en bloc, il se garde 4 à 5 jours.",
      tip: "Ne tranchez que ce que vous servez. Une fois coupées, les tranches sèchent vite sur les bords.",
      notes: [
        {
          id: "assiette",
          text: "en éventail, bien froid",
          anchor: { on: "filet", u: 0.6, b: 0.3, h: 0.6, piece: "tranche-6" },
          dx: 40,
          dy: 104,
        },
        {
          id: "bloc",
          text: "le reste, en bloc",
          anchor: { on: "filet", u: 0.5, b: 0.6, piece: "bloc" },
          dx: 0,
          dy: -96,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Dans quel sens couper le gravlax ?",
      a: "En biais, en partant de la queue, le tranchant tourné vers elle. La lame est presque parallèle à la planche : les tranches sont larges et fines. Coupées d’aplomb, elles seraient étroites, plus épaisses et plus fermes sous la dent.",
    },
    {
      q: "Quel couteau pour trancher un saumon gravlax ou fumé ?",
      a: "Un couteau à saumon : une lame de 25 à 30 cm, étroite et souple, souvent alvéolée pour que la tranche ne colle pas. À défaut, un couteau à jambon ou un couteau filet de sole bien affûté. Une lame courte oblige à scier et laisse des marches sur la tranche.",
    },
    {
      q: "Faut-il retirer la peau avant de trancher ?",
      a: "Non. La peau tient le morceau en place et sert d’arrêt à la lame. On la jette quand toute la chair est tranchée, ou on la rabat sur le reste pour le protéger au réfrigérateur.",
    },
    {
      q: "La méthode est-elle la même pour un saumon fumé entier ?",
      a: "Oui, avec un contrôle de plus : passez le doigt sur la chair et retirez à la pince les arêtes qui restent, avant la première tranche. Retirez aussi la fine croûte sèche du dessus si elle est dure.",
    },
    {
      q: "Le gravlax est-il un poisson cru ?",
      a: "Oui. Le sel et le sucre ne remplacent pas la cuisson. Le saumon doit avoir été congelé au moins 24 h à −20 °C avant d’être salé. Il reste déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées.",
    },
  ],
  recipes: [{ slug: "saumon-gravlax", step: 3, gesture: "Trancher en biais", at: "Trancher en biais" }],
  recipesNote: "Deux jours de sel et de sucre au réfrigérateur, puis il ne reste qu’à trancher.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
};
