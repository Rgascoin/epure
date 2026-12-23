import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "300 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "40 g de sucre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "60 g de beurre",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "huile",
          label: "1,5 litre d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "sucre glace",
          label: "40 g de sucre glace",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Bugnes lyonnaises",
          line: "Une pâte au citron, étalée presque transparente.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f6df9e",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir la pâte",
          line: "Les œufs, la fleur d’oranger, puis le beurre mou.",
          sign: "lisse, elle se décolle",
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f6df9e",
      chapters: [
        {
          step: "Laisser reposer",
          line: "En boule, filmée. Deux heures au moins, ou jusqu’au lendemain.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f6df9e",
      shape: "rectangle",
      chapters: [
        {
          act: "abaisser",
          step: "Étaler très finement",
          line: "Un quart à la fois, à 2 mm. On devine le plan de travail dessous.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "bugnes*12",
        cols: 4,
        on: "planche",
        turn: 0.3,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Découper et nouer",
          line: "Des rectangles fendus au centre, une pointe passée dans la fente.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Chauffer l’huile",
          line: "Jamais plus de la moitié de la casserole.",
          sign: "170 à 180 °C",
          do: [
            {
              pour: "huile",
              level: 0.5,
              seconds: 1.8,
            },
            {
              cook: 0.1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "huile",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Frire par petites fournées",
          line: "Trois ou quatre à la fois, retournées à mi-cuisson.",
          sign: "blondes, pleines de cloques",
          do: [
            {
              add: "bugnes*4",
              seconds: 1.3,
            },
            {
              cook: 0.85,
              stir: 1,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "bugnes*12",
        cols: 4,
        on: "grille",
        turn: 0.3,
        dust: "#fffdf8",
      },
      baked: 0.85,
      chapters: [
        {
          act: "saupoudrer",
          step: "Sucrer au dernier moment",
          line: "Quand elles ont tiédi : brûlantes, elles boiraient le sucre.",
        },
      ],
    },
  ],
});
