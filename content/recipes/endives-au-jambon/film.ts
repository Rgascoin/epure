import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "endive",
          label: "8 endives",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "jambon",
          label: "8 tranches de jambon",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "comté",
          label: "120 g de comté",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "60 cl de lait",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "80 g de beurre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "farine",
          label: "50 g de farine",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Endives au jambon",
          line: "Bien pressées, bien roulées, bien gratinées.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Braiser à couvert",
          line: "Couchées dans le beurre, sel, sucre et citron. À feu doux.",
          sign: "la lame entre sans résistance",
          do: [
            {
              add: "beurre*6",
              seconds: 0.8,
            },
            {
              add: "endive*8",
              seconds: 1.3,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              cook: 0.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "endive*8",
        cols: 4,
        on: "grille",
        turn: 1.57,
      },
      baked: 0.5,
      chapters: [
        {
          act: "deposer",
          step: "Égoutter et presser",
          line: "Dix minutes pointe en haut, puis pressées fort, une à une.",
          sign: "plus une goutte d’eau",
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      chapters: [
        {
          step: "Cuire le roux",
          line: "Le beurre fondu, la farine d’un coup, une à deux minutes.",
          sign: "il mousse, sans colorer",
          do: [
            {
              add: "beurre*9",
              seconds: 0.9,
            },
            {
              add: "farine*30",
              seconds: 0.9,
            },
            {
              blend: "#f6e2a4",
              stir: 3,
              seconds: 2.4,
              cook: 0.3,
            },
          ],
        },
        {
          step: "Épaissir la béchamel",
          line: "Le lait froid en une fois, au fouet, jusqu’à l’ébullition.",
          sign: "elle nappe la cuillère",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.9,
              blend: "#fbf0d4",
              stir: 3,
            },
            {
              cook: 0.5,
              stir: 4,
              seconds: 2.8,
              firm: 0.45,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: {
        under: ["endives au jambon*8"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Rouler dans le jambon",
          line: "La jointure en dessous, serrées côte à côte.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["endives au jambon*8"],
        cover: "gratin",
        colour: "#f6ecd2",
        brimming: 0.13,
      },
      chapters: [
        {
          step: "Napper et gratiner",
          line: "La sauce couvre bien les bouts, puis le reste de comté.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["endives au jambon*8"],
        cover: "gratin",
        colour: "#f6ecd2",
        brimming: 0.13,
      },
      chapters: [
        {
          title: "Au four",
          line: "Vingt minutes à 200 °C.",
          sign: "la sauce bouillonne, le dessus dore",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["endives au jambon*8"],
        cover: "gratin",
        colour: "#f6ecd2",
        brimming: 0.13,
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Cinq minutes : la sauce se pose et se tient.",
        },
        {
          title: "À table",
          line: "Deux par personne, bien chaudes.",
        },
      ],
    },
  ],
});
