import type { GestureGuide } from "../guide";

export const preparerUnFiletDeCabillaud: GestureGuide = {
  slug: "preparer-un-filet-de-cabillaud",
  title: "Préparer un filet de cabillaud",
  gesture: "Préparer un filet",
  tagline: "Une coupe en V, puis de beaux feuillets.",
  seoTitle: "Préparer un filet de cabillaud : le geste en 3D",
  description:
    "Comment préparer un filet de cabillaud ou de morue : membrane noire, arêtes retirées par une coupe en V, peau, découpe du dos, effeuillage. Le geste en 3D.",
  summary:
    "Pour préparer un filet de cabillaud, retirez la membrane noire du ventre, puis la rangée d’arêtes d’un bloc, par deux incisions en V qui s’arrêtent à la peau. Levez la peau, séparez le dos, le ventre et la queue. Pour une brandade, pochez la morue dessalée avec sa peau, puis effeuillez-la à la main pour sentir les dernières arêtes.",
  keywords: [
    "préparer un filet de cabillaud",
    "enlever les arêtes du cabillaud",
    "désarêter un cabillaud",
    "découper un dos de cabillaud",
    "enlever la peau du cabillaud",
    "effeuiller la morue",
    "arêtes de morue",
  ],
  species: { slug: "cabillaud", name: "Cabillaud", latin: "Gadus morhua" },
  plate: "filet-de-cabillaud",
  supply: "1 filet de cabillaud entier, avec la peau",
  level: "Facile",
  minutes: 20,
  tools: ["Couteau filet de sole", "Pince à désarêter", "Planche à découper"],
  steps: [
    {
      title: "Se repérer",
      text: "Cabillaud et morue sont le même poisson : frais, on l’appelle cabillaud ; salé, morue. Il se reconnaît à ses trois nageoires dorsales, à son barbillon sous le menton et à sa ligne latérale claire, qui s’arque au-dessus de la pectorale. Le dos donne les morceaux épais, le ventre est mince, la queue fine. Activez « Voir les arêtes » : celles du filet longent la cavité abdominale, du côté de la tête.",
      tip: "La chair du cabillaud est maigre et fragile. Travaillez-la froide et portez-la à deux mains : elle se fend sous son propre poids.",
      notes: [
        { id: "barbillon", text: "le barbillon", anchor: { on: "median", u: 0.074, y: -0.082 }, dx: -14, dy: 84 },
        { id: "dorsales", text: "trois dorsales", anchor: { on: "median", u: 0.55, y: 0.15 }, dx: -20, dy: -60 },
        {
          id: "laterale",
          text: "ligne latérale, claire",
          anchor: { on: "skin", u: 0.6, y: 0.019 },
          dx: -20,
          dy: 112,
        },
        { id: "ventre", text: "le ventre, mince", anchor: { on: "skin", u: 0.42, y: -0.08 }, dx: -20, dy: 92 },
        { id: "queue", text: "la queue", anchor: { on: "skin", u: 0.84, y: -0.008 }, dx: -4, dy: -92 },
      ],
    },
    {
      title: "Retirer la membrane noire",
      text: "Posez le filet côté peau sur la planche, le ventre vers vous. Une membrane sombre tapisse la partie mince, là où se trouvaient les viscères. Soulevez-en un coin côté tête avec la pointe du couteau, pincez-le dans du papier absorbant et tirez doucement vers la queue. Grattez ce qui résiste avec le dos de la lame.",
      tip: "Cette membrane ne présente pas de danger, mais elle a un goût amer et laisse des traces noires dans une sauce ou une brandade.",
      notes: [
        {
          id: "membrane",
          text: "la membrane noire",
          anchor: { on: "board", x: 0.05, y: 0.004, z: 0.195 },
          dx: -44,
          dy: 14,
        },
        { id: "blanc", text: "un ventre bien blanc", anchor: { on: "filet", u: 0.42, b: 0.78 }, dx: -120, dy: 36 },
        { id: "dos", text: "le dos", anchor: { on: "filet", u: 0.45, b: 0.14 }, dx: -30, dy: -84 },
      ],
    },
    {
      title: "Retirer les arêtes en V",
      text: "Repérez du doigt la rangée d’arêtes : entre 11 et 17, de la tête jusqu’au bout de la cavité abdominale. Elles tiennent fort et la chair est tendre : à la pince, elle se déchire souvent. Incisez plutôt de chaque côté de la rangée, à quelques millimètres, la lame inclinée vers les arêtes. Les deux coupes se rejoignent sur la peau, sans la percer. Soulevez la bande.",
      tip: "Vous tenez à garder le filet entier ? Prenez la pince, tirez très lentement vers la tête et retenez la chair de deux doigts, de part et d’autre de l’arête.",
      notes: [
        {
          id: "bande",
          text: "les arêtes, dans leur bande",
          anchor: { on: "filet", u: 0.5, b: 0.36, piece: "aretes" },
          dx: -40,
          dy: 16,
        },
        { id: "vee", text: "une rainure en V", anchor: { on: "filet", u: 0.44, b: 0.31, h: 0.95 }, dx: -60, dy: -92 },
        { id: "fin", text: "au-delà, plus d’arêtes", anchor: { on: "filet", u: 0.68, b: 0.45 }, dx: -30, dy: -100 },
      ],
    },
    {
      title: "Lever la peau",
      text: "Tournez la queue vers votre main libre. À 2 cm du bout, incisez la chair jusqu’à la peau. Tenez ce talon, couchez la lame et avancez vers la tête, le tranchant à peine tourné vers la peau, en tirant celle-ci dans l’autre sens. La peau du cabillaud est mince : allez doucement. Pour une morue ou un cabillaud à pocher, gardez-la, elle tient la chair ensemble.",
      tip: "Pour une cuisson à la poêle, gardez aussi la peau, bien écaillée et bien sèche.",
      notes: [
        { id: "talon", text: "le talon", anchor: { on: "filet", u: 0.966, b: 0.6 }, dx: 10, dy: 74 },
        {
          id: "peau",
          text: "la peau, à plat",
          anchor: { on: "filet", u: 0.5, b: 0.65, h: 0, piece: "peau" },
          dx: 60,
          dy: 104,
        },
        {
          id: "chair",
          text: "la chair, libérée",
          anchor: { on: "filet", u: 0.62, b: 0.3, piece: "queue" },
          dx: -40,
          dy: -66,
        },
      ],
    },
    {
      title: "Séparer le dos",
      text: "Coupez en travers au bout de la rainure : la queue se détache, et le ventre avec elle se sépare du dos. Taillez le dos en morceaux de 7 à 8 cm, tous de la même épaisseur. Cuisez-les ensemble et réservez la queue et le ventre, plus minces, pour une soupe ou des croquettes. Une morue salée se coupe de la même façon avant le dessalage, avec sa peau, en morceaux réguliers.",
      tip: "À épaisseur égale, le sel sort à la même vitesse : c’est ce qui évite une morue fade d’un côté et trop salée de l’autre.",
      notes: [
        {
          id: "dos",
          text: "le dos, en trois morceaux",
          anchor: { on: "filet", u: 0.38, b: 0.1, piece: "dos-2" },
          dx: -40,
          dy: -78,
        },
        { id: "ventre", text: "le ventre", anchor: { on: "filet", u: 0.42, b: 0.75, piece: "ventre" }, dx: 40, dy: 76 },
        { id: "queue", text: "la queue", anchor: { on: "filet", u: 0.75, b: 0.5, piece: "queue" }, dx: -20, dy: 92 },
      ],
    },
    {
      title: "Effeuiller après cuisson",
      text: "Pochée, la chair se sépare d’elle-même en feuillets, le long des membranes qui fondent. Laissez-la tiédir, retirez la peau, puis poussez du pouce : chaque feuillet glisse sur le suivant. Passez-les un à un entre le pouce et l’index : une arête oubliée se sent tout de suite. Travaillez à la main plutôt qu’à la fourchette, qui casse les feuillets et cache les arêtes.",
      tip: "Des feuillets qui résistent demandent une minute de pochage en plus. S’ils partent en filaments, l’eau a bouilli.",
      notes: [
        {
          id: "feuillets",
          text: "de grands feuillets nacrés",
          anchor: { on: "filet", u: 0.36, b: 0.08, piece: "feuillet-7" },
          dx: -60,
          dy: 150,
        },
        {
          id: "peau",
          text: "la peau, retirée d’abord",
          anchor: { on: "filet", u: 0.42, b: 0.12, h: 0, piece: "peau-pochee" },
          dx: -40,
          dy: -60,
        },
        {
          id: "aretes",
          text: "les arêtes oubliées",
          anchor: { on: "board", x: 0.1, y: 0.003, z: 0.115 },
          dx: -60,
          dy: 50,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Quelle différence entre cabillaud et morue ?",
      a: "Aucune pour le poisson : c’est la même espèce, Gadus morhua. En cuisine, on dit cabillaud quand il est frais ou surgelé, et morue quand il est salé. La morue se dessale 24 à 36 heures au réfrigérateur avant d’être cuite.",
    },
    {
      q: "Comment enlever les arêtes d’un filet de cabillaud ?",
      a: "D’un bloc, avec une coupe en V : deux incisions de part et d’autre de la rangée, inclinées l’une vers l’autre, jusqu’à la peau. On perd une fine bande de chair, mais le reste demeure intact. À la pince, les arêtes du cabillaud résistent et déchirent la chair.",
    },
    {
      q: "Le dos de cabillaud a-t-il des arêtes ?",
      a: "Presque jamais. Le dos est la partie épaisse, prise au-dessus de la rangée d’arêtes, que le poissonnier a déjà retirée. Passez quand même le doigt sur la tranche : il peut en rester une sur le bord.",
    },
    {
      q: "Qu’est-ce que la membrane noire du cabillaud ?",
      a: "Le péritoine, la membrane qui tapissait la cavité abdominale. Elle est naturelle et sans danger, mais amère et peu appétissante. Elle se retire en tirant dessus, avec du papier absorbant pour ne pas glisser.",
    },
    {
      q: "Faut-il enlever la peau de la morue avant de la pocher ?",
      a: "Non. Dessalez et pochez-la avec sa peau : elle tient les morceaux ensemble. Une fois la chair cuite, la peau se retire en la soulevant du bout des doigts.",
    },
  ],
  recipes: [
    { slug: "brandade-de-morue", step: 5, gesture: "Couper des morceaux réguliers", at: "Dessaler la morue" },
    { slug: "brandade-de-morue", step: 6, gesture: "Effeuiller la morue", at: "Effeuiller la morue" },
  ],
  recipesNote:
    "La brandade se fait avec de la morue salée ou du dos de cabillaud frais : dans les deux cas, la chair s’effeuille à la main.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
};
