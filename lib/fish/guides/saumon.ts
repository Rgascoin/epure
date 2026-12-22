import type { GestureGuide } from "../guide";

export const preparerUnFiletDeSaumon: GestureGuide = {
  slug: "preparer-un-filet-de-saumon",
  title: "Préparer un filet de saumon",
  gesture: "Préparer un filet",
  tagline: "Parer, désarêter, puis des pavés ou des dés.",
  seoTitle: "Préparer un filet de saumon : le geste en 3D",
  description:
    "Comment préparer un filet de saumon entier : parer le ventre, retirer les arêtes, tailler des pavés, lever la peau, ôter la chair brune, couper en dés. En 3D.",
  summary:
    "Pour préparer un filet de saumon entier, retirez d’abord la bordure fine du ventre, puis la trentaine d’arêtes à la pince, en tirant vers la tête. Pour une cuisson au four, taillez ensuite des pavés de 5 à 6 cm en gardant la peau. Pour un tartare, levez la peau, ôtez la bande de chair brune qui se trouve dessous et coupez en dés.",
  keywords: [
    "préparer un filet de saumon",
    "découper un filet de saumon",
    "désarêter un saumon",
    "enlever les arêtes du saumon",
    "enlever la peau du saumon",
    "couper des pavés de saumon",
    "couper le saumon en dés",
  ],
  species: { slug: "saumon", name: "Saumon", latin: "Salmo salar" },
  plate: "filet-de-saumon",
  supply: "1 filet de saumon entier, avec la peau",
  level: "Facile",
  minutes: 20,
  tools: ["Couteau filet de sole", "Pince à désarêter", "Planche à découper"],
  steps: [
    {
      title: "Se repérer",
      text: "Un saumon donne deux filets, levés de part et d’autre de l’arête centrale. Sur le vôtre, trois zones se distinguent. Le dos est épais et régulier : c’est la part des pavés et du tartare. Le ventre est mince et gras. La queue est fine, elle cuit et sale plus vite que le reste. Activez « Voir les arêtes » : celles qui restent dans le filet partent de la colonne, entre la tête et la fin de la nageoire dorsale.",
      tip: "Une chair ferme et brillante, qui sent la marée et rien d’autre : le filet est frais. Gardez-le au réfrigérateur jusqu’au moment de le travailler.",
      notes: [
        { id: "dos", text: "le dos, épais", anchor: { on: "skin", u: 0.36, y: 0.062 }, dx: 10, dy: -112 },
        { id: "adipeuse", text: "nageoire adipeuse", anchor: { on: "median", u: 0.825, y: 0.078 }, dx: 0, dy: -84 },
        { id: "ventre", text: "le ventre, mince et gras", anchor: { on: "skin", u: 0.42, y: -0.075 }, dx: -80, dy: 92 },
        { id: "queue", text: "la queue, plus fine", anchor: { on: "skin", u: 0.88, y: -0.012 }, dx: -10, dy: 100 },
        { id: "coupe", text: "un filet part d’ici", anchor: { on: "skin", u: 0.213, y: 0.06 }, dx: -60, dy: -62 },
      ],
    },
    {
      title: "Parer le filet",
      text: "Posez le filet côté peau sur la planche, le ventre vers vous. D’un long trait de lame, retirez la bordure du ventre : 2 à 3 cm de chair mince, souvent couverte d’une membrane blanche et traversée de gras. Retirez aussi ce qui reste de la base des nageoires, sur le bord du dos.",
      tip: "La bordure est grasse et goûteuse. Sans sa membrane, elle passe à la poêle, côté peau, jusqu’à ce qu’elle soit croustillante.",
      notes: [
        {
          id: "bordure",
          text: "la bordure du ventre",
          anchor: { on: "filet", u: 0.68, b: 0.93, piece: "bordure" },
          dx: -60,
          dy: 70,
        },
        { id: "dos", text: "le dos, à garder entier", anchor: { on: "filet", u: 0.52, b: 0.2 }, dx: -40, dy: -92 },
      ],
    },
    {
      title: "Désarêter",
      text: "Passez le bout des doigts sur la chair, de la queue vers la tête : une trentaine d’arêtes pointent en ligne, un peu au-dessus du milieu du filet, de la tête jusqu’aux deux tiers. Saisissez chacune au ras de la chair avec la pince et tirez dans son axe, en biais vers la tête. L’autre main, posée à plat, retient la chair.",
      tip: "Essuyez la pince dans du papier absorbant après chaque arête : elle ne glisse plus. Repassez le doigt à la fin, il en reste souvent une ou deux.",
      notes: [
        {
          id: "ligne",
          text: "elles étaient là, en ligne",
          anchor: { on: "filet", u: 0.5, b: 0.43 },
          dx: -70,
          dy: -104,
          after: true,
        },
        { id: "sens", text: "on tire vers la tête", anchor: { on: "filet", u: 0.3, b: 0.52 }, dx: -30, dy: 112 },
        { id: "pince", text: "pince à désarêter", anchor: { on: "knife", t: 0.75 }, dx: -90, dy: 40 },
      ],
    },
    {
      title: "Détailler en pavés",
      text: "Pour une cuisson au four ou à la poêle, gardez la peau. Taillez le filet en travers, en pavés de 5 à 6 cm de large, soit environ 150 g. Appuyez la lame d’aplomb, puis tirez-la vers vous d’un seul mouvement, jusqu’à traverser la peau. Prenez les pavés au milieu du filet : ils ont la même épaisseur et cuisent à la même vitesse.",
      tip: "La queue et le morceau côté tête sont plus minces ou irréguliers. Gardez-les pour des rillettes ou un tartare.",
      notes: [
        {
          id: "paves",
          text: "quatre pavés réguliers",
          anchor: { on: "filet", u: 0.46, b: 0.12, piece: "pave-2" },
          dx: -30,
          dy: -84,
          after: true,
        },
        {
          id: "queue",
          text: "la queue, à part",
          anchor: { on: "filet", u: 0.82, b: 0.5, piece: "pave-5" },
          dx: 6,
          dy: 92,
          after: true,
        },
        {
          id: "tete",
          text: "côté tête",
          anchor: { on: "filet", u: 0.29, b: 0.3, piece: "pave-0" },
          dx: -10,
          dy: -96,
          after: true,
        },
      ],
    },
    {
      title: "Lever la peau",
      text: "Pour un tartare ou un saumon poché, repartez du filet entier, queue vers votre main libre. À 2 cm du bout, incisez la chair jusqu’à la peau, sans la percer. Tenez ce talon dans du papier absorbant, couchez la lame presque à plat, le tranchant à peine tourné vers la peau, et avancez vers la tête en tirant la peau dans l’autre sens.",
      tip: "Si la lame perce la peau, reprenez au même niveau depuis l’autre bout. Une peau bien levée est presque nue.",
      notes: [
        {
          id: "talon",
          text: "le talon, pour tenir la peau",
          anchor: { on: "filet", u: 0.966, b: 0.6 },
          dx: 4,
          dy: 74,
        },
        {
          id: "peau",
          text: "la peau, à plat",
          anchor: { on: "filet", u: 0.5, b: 0.6, h: 0, piece: "peau" },
          dx: 60,
          dy: 104,
          after: true,
        },
        {
          id: "chair",
          text: "la chair, libérée",
          anchor: { on: "filet", u: 0.5, b: 0.3, piece: "chair" },
          dx: -60,
          dy: -66,
          after: true,
        },
      ],
    },
    {
      title: "Retirer la chair brune",
      text: "Retournez le filet : une bande brun-gris court au milieu, là où était la peau. C’est un muscle plus gras, au goût plus fort. Couchez la lame et retirez-le en copeaux minces, sans creuser la chair orange. Pour un tartare, enlevez tout. Pour une cuisson, c’est affaire de goût : cette chair se mange sans problème.",
      tip: "Travaillez un filet bien froid : le gras reste ferme et la lame suit la bande sans déraper.",
      notes: [
        {
          id: "parure",
          text: "la chair brune",
          anchor: { on: "board", x: -0.28, y: 0.004, z: 0.172 },
          dx: -1,
          dy: 58,
          after: true,
        },
        {
          id: "net",
          text: "une chair orange, sans trace",
          anchor: { on: "filet", u: 0.5, b: 0.44, h: 0, piece: "chair" },
          dx: -30,
          dy: -110,
          after: true,
        },
      ],
    },
    {
      title: "Tailler en dés",
      text: "Prenez un morceau dans le dos, sans peau et bien froid. Coupez-le en tranches de 5 mm, couchez-les, recoupez-les en bâtonnets, puis en dés de 5 mm. Tirez la lame d’un long mouvement au lieu d’appuyer : la coupe reste nette et les dés gardent leurs angles. Déposez-les au fur et à mesure dans un saladier posé sur de la glace.",
      tip: "Un saumon mangé cru doit avoir été congelé au moins 24 h à −20 °C, à cœur, puis décongelé au réfrigérateur : c’est ce qui tue les parasites, pas le citron.",
      notes: [
        {
          id: "des",
          text: "des dés de 5 mm",
          anchor: { on: "board", x: 0.03, y: 0.035, z: -0.02 },
          dx: 60,
          dy: -84,
          after: true,
        },
        {
          id: "froid",
          text: "au froid tout de suite",
          anchor: { on: "board", x: -0.06, y: 0.006, z: 0.03 },
          dx: -40,
          dy: -96,
          after: true,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Comment enlever les arêtes d’un filet de saumon ?",
      a: "À la pince, une par une. Passez le doigt sur la chair pour les faire pointer, saisissez-les au ras et tirez en biais vers la tête, dans l’axe de l’arête. Un filet en compte une trentaine, de la tête jusqu’aux deux tiers environ. Les pavés pris près de la queue n’en ont pas.",
    },
    {
      q: "Faut-il enlever la peau du saumon avant de le cuire ?",
      a: "Non, dans la plupart des cas. Au four et à la poêle, la peau protège la chair et se détache toute seule après cuisson. On la lève pour un tartare ou un saumon poché, où elle n’apporte rien.",
    },
    {
      q: "Peut-on manger la partie grise du saumon ?",
      a: "Oui. Cette bande brun-gris, juste sous la peau, est un muscle plus gras, sans danger. Son goût est plus marqué, surtout quand le poisson est froid ou cru. C’est pour cela qu’on la retire d’un tartare et qu’on la laisse souvent sur un pavé.",
    },
    {
      q: "Quelle taille pour un pavé de saumon ?",
      a: "5 à 6 cm de large, pris au milieu du filet, pour environ 150 g et 3 cm d’épaisseur. L’épaisseur compte plus que le poids : des pavés de même hauteur seront prêts en même temps.",
    },
    {
      q: "Faut-il congeler le saumon avant de le manger cru ?",
      a: "Oui, au moins 24 h à −20 °C, sauf s’il est vendu qualité sashimi et déjà congelé. Le froid tue les larves d’anisakis, mais pas la listeria : le poisson cru reste déconseillé aux femmes enceintes, aux jeunes enfants, aux personnes âgées et aux personnes immunodéprimées.",
    },
  ],
  recipes: [
    { slug: "saumon-au-four", step: 4, gesture: "Détailler un filet en pavés" },
    { slug: "tartare-de-saumon", step: 6, gesture: "Retirer la chair brune", at: "Parer le saumon" },
    { slug: "tartare-de-saumon", step: 7, gesture: "Tailler en dés", at: "Tailler les dés" },
    { slug: "saumon-gravlax", step: 3, gesture: "Retirer les arêtes à la pince", at: "Retirer les arêtes" },
    { slug: "rillettes-de-saumon", step: 3, gesture: "Retirer les arêtes à la pince" },
  ],
  recipesNote:
    "Un filet entier, bien préparé, sert à plusieurs plats : des pavés pour le four, le milieu en gravlax, le dos en tartare, la queue en rillettes.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
};
