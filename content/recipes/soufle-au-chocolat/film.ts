import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "120 g de chocolat noir",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 jaunes et 5 blancs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "15 g de beurre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "6 cl de lait",
          at: [-0.5, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Soufflé au chocolat",
          line: "Des blancs souples, un four chaud, et des convives assis.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        baked: "#7a482c",
        full: 0.98,
        rise: 0.3,
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Chemiser les ramequins",
          line: "Du beurre de bas en haut, deux fois, puis du sucre partout.",
        },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre le chocolat",
          line: "Avec le lait, au bain-marie, en remuant.",
          sign: "lisse et brillant",
          do: [
            {
              add: "chocolat*26",
              seconds: 1,
            },
            {
              pour: "lait",
              level: 0.14,
              seconds: 0.9,
            },
            {
              blend: "#4a2616",
              stir: 3,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Ajouter les jaunes",
          line: "Un à un, au fouet. Le mélange épaissit et brille.",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              blend: "#562c1a",
              stir: 3,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Mousseux d’abord, puis le sucre en trois fois.",
          sign: "un bec qui se recourbe",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.16,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#fffdf7",
              stir: 6,
              seconds: 3.4,
              firm: 0.95,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#562c1a",
      holds: [
        {
          pour: "chocolat fondu",
          level: 0.22,
        },
      ],
      chapters: [
        {
          step: "Incorporer en deux temps",
          line: "Un quart pour assouplir, puis le reste, en soulevant.",
          sign: "mousseux, sans traînée blanche",
          do: [
            {
              add: "blancs en neige*8",
              seconds: 1.2,
            },
            {
              blend: "#7a4a32",
              stir: 3,
              seconds: 3.4,
              firm: 0.7,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#6d402a",
        baked: "#7a482c",
        full: 0.98,
        rise: 0.3,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Remplir et dégager",
          line: "À ras, lissés, puis un sillon du pouce tout autour.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 4,
          cols: 2,
          fill: "#6d402a",
          baked: "#7a482c",
          full: 0.98,
          rise: 0.3,
        },
      },
      chapters: [
        {
          step: "Cuire sans ouvrir",
          line: "Dix minutes à 200 °C, sur une plaque déjà chaude.",
          sign: "ils montent tout droit, le centre tremble",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#6d402a",
        baked: "#7a482c",
        full: 0.98,
        rise: 0.3,
        on: "planche",
        dust: "#fffdf8",
      },
      baked: 1,
      chapters: [
        {
          act: "saupoudrer",
          step: "Servir aussitôt",
          line: "Un voile de sucre glace. Ils retombent dans la minute.",
        },
      ],
    },
  ],
});
