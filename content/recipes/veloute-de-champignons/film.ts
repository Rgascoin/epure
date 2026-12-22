import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "champignon", label: "900 g de champignons", size: 1.15, at: [-1.3, 0.85], note: [-0.1, 0.23] },
        { food: "échalote", n: 2, label: "2 échalotes", at: [0.5, 0.95], note: [0.02, 0.2] },
        { food: "crème", label: "20 cl de crème entière", at: [1.4, -0.5], note: [0.18, -0.1] },
        { food: "bouillon", label: "75 cl de bouillon", size: 1.2, at: [-1.25, -0.6], note: [-0.2, -0.1] },
        { food: "beurre", label: "35 g de beurre", at: [1.9, 0.75], note: [0.08, 0.2] },
        { food: "ail", at: [0.15, -0.3] },
      ],
      chapters: [
        { title: "Velouté de champignons", line: "Le goût vient de la poêle : on les dore avant de les mouiller." },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre l’échalote",
          line: "Avec l’ail et le thym, dans une noix de beurre, sans colorer.",
          sign: "translucide et tendre",
          do: [
            { add: "beurre*5", seconds: 1 },
            { cook: 0.25, seconds: 1.3 },
            { add: ["échalote*36", "ail*10", "thym*3"], seconds: 1.5 },
            { cook: 0.62, stir: 2, seconds: 3.8 },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer en trois fournées",
          line: "Feu vif, une seule couche, sans saler. Trois minutes sans y toucher.",
          sign: "bien dorés, la poêle grésille",
          do: [
            { add: "beurre*3", seconds: 0.9 },
            { cook: 0.25, seconds: 1.1 },
            { add: "champignon*38", seconds: 1.5 },
            { cook: 0.7, seconds: 2.4 },
            { add: "beurre*3", seconds: 0.9 },
            { cook: 1, stir: 1.6, seconds: 3.2 },
          ],
        },
        {
          step: "Déglacer la poêle",
          line: "Un peu de bouillon, et on gratte : le goût est là.",
          do: [
            { pour: "bouillon", level: 0.6 },
            { reduce: 0.5, stir: 2, seconds: 3 },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        { pour: "bouillon", level: 0.5 },
        { add: "champignon*40", done: 0.95 },
        { add: "échalote*14", done: 0.5 },
      ],
      chapters: [
        {
          step: "Mijoter",
          line: "Avec le reste du bouillon, à couvert et à petits bouillons.",
          sign: "un quartier s’écrase sans résister",
          do: [{ cook: 1, stir: 1, seconds: 4.6 }],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      holds: [
        { pour: "bouillon", level: 0.46 },
        { add: "champignon*34", done: 1 },
      ],
      chapters: [
        {
          step: "Mixer avec la crème",
          line: "Sans le thym. Deux minutes, puis sel et poivre.",
          sign: "lisse, il nappe la cuillère",
          do: [
            { pour: "crème", level: 0.54 },
            { blend: "#cdb79b", stir: 5, cook: 0.4, seconds: 5.6 },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Poêler la garniture",
          line: "Les plus jolies lamelles, dans le beurre qui mousse. Le sel à la fin.",
          do: [
            { add: "beurre*4", seconds: 0.9 },
            { cook: 0.25, seconds: 1.2 },
            { add: "champignons émincés*13", seconds: 1.2 },
            { cook: 1, stir: 1, seconds: 3.8 },
            { sprinkle: "persil" },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#cdb79b",
      chapters: [
        {
          step: "Servir",
          line: "Les lamelles au centre, et un tour de moulin.",
          seconds: 8,
          do: [
            { pour: "bouillon", level: 0.66, seconds: 2.8 },
            { add: "champignons émincés*7" },
            { add: "persil*10" },
            { sprinkle: "poivre", seconds: 1.3 },
          ],
        },
      ],
    },
  ],
});
