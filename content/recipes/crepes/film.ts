import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "250 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "55 cl de lait",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "30 g de sucre",
          at: [0.8, -0.5],
          note: [0.05, -0.2],
        },
        {
          food: "huile",
          at: [2.1, -0.5],
        },
      ],
      chapters: [
        {
          title: "Pâte à crêpes",
          line: "Une pâte lisse, une heure de repos, la première ratée.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.1,
        },
      ],
      chapters: [
        {
          step: "Faire un beurre noisette",
          line: "Il mousse, se colore, et sent la noisette. Hors du feu aussitôt.",
          sign: "blond doré, un fond de points bruns",
          do: [
            {
              add: "beurre*8",
              seconds: 0.9,
            },
            {
              cook: 0.7,
              stir: 1,
              seconds: 2,
            },
            {
              cook: 0.9,
              stir: 1,
              seconds: 2.2,
              blend: "#c98a3a",
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger farine et œufs",
          line: "Un puits, les œufs au centre, et la farine vient petit à petit.",
          sign: "épais et sans grumeau",
          do: [
            {
              add: "farine*50",
              seconds: 1.1,
            },
            {
              add: "œuf*4",
              seconds: 1,
            },
            {
              blend: "#f3d684",
              stir: 4,
              seconds: 3,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Détendre au lait",
          line: "En quatre ou cinq fois, puis le beurre noisette tiède.",
          sign: "fluide comme de la crème",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 2.6,
              blend: "#f8e9c0",
              stir: 4,
            },
            {
              pour: "beurre noisette",
              level: 0.45,
              seconds: 1.2,
            },
            {
              stir: 2,
              seconds: 1.8,
              blend: "#f7e4b2",
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f8e6b8",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Une heure, couverte. La farine boit le lait, la pâte s’assouplit.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire la première face",
          line: "Une petite louche, et la poêle tourne aussitôt.",
          sign: "les bords se décollent et dorent",
          do: [
            {
              add: "crêpe*1",
              seconds: 0.8,
            },
            {
              cook: 0.55,
              seconds: 3,
            },
          ],
        },
        {
          step: "Retourner et empiler",
          line: "D’un geste. Trente secondes suffisent à l’autre face.",
          do: [
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      stack: true,
      chapters: [
        {
          step: "Garnir et servir",
          line: "Encore chaudes, pliées en quatre, avec ce que vous aimez.",
          do: [
            {
              add: "crêpe*7",
              done: 0.75,
              seconds: 2,
            },
            {
              add: "crêpe pliée*2",
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 1.2,
            },
            {
              seconds: 1.4,
            },
          ],
        },
      ],
    },
  ],
});
