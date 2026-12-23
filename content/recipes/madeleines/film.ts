import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "150 g de farine",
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
          label: "130 g de sucre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "140 g de beurre",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "miel",
          label: "20 g de miel",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Madeleines",
          line: "Une pâte bien froide, un four bien chaud, et la bosse.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre le beurre",
          line: "À feu doux, puis on le laisse tiédir.",
          do: [
            {
              add: "beurre*12",
              seconds: 1,
            },
            {
              pour: "beurre fondu",
              level: 0.13,
              seconds: 1,
            },
            {
              cook: 0.35,
              stir: 2,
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
          step: "Fouetter œufs et sucre",
          line: "Avec le miel et le zeste, deux à trois minutes.",
          sign: "pâle et mousseux",
          do: [
            {
              add: "œuf*3",
              seconds: 0.8,
            },
            {
              add: "sucre*26",
              seconds: 0.8,
            },
            {
              pour: "miel",
              level: 0.12,
              seconds: 0.8,
            },
            {
              blend: "#f9e298",
              stir: 5,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Ajouter farine et beurre",
          line: "Juste assez pour ne plus voir la farine, puis le beurre en filet.",
          sign: "lisse et brillante",
          do: [
            {
              add: "farine*34",
              seconds: 1,
            },
            {
              stir: 2,
              seconds: 1.4,
            },
            {
              pour: "beurre fondu",
              level: 0.3,
              seconds: 1.6,
              blend: "#f3d684",
              stir: 3,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f3d684",
      chapters: [
        {
          step: "Reposer au froid",
          line: "Trois heures au moins. C’est le froid qui fait la bosse.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "coquille",
        n: 12,
        cols: 4,
        fill: "#f3d684",
        baked: "#dda24a",
        full: 0.8,
        rise: 0.3,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Garnir les empreintes",
          line: "Beurrées, farinées, glacées. Une cuillerée au centre, sans étaler.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "coquille",
          n: 12,
          cols: 4,
          fill: "#f3d684",
          baked: "#dda24a",
          full: 0.8,
          rise: 0.3,
        },
      },
      chapters: [
        {
          step: "Cuire avec un choc",
          line: "Quatre minutes à 220 °C, puis six ou sept à 180 °C, sans ouvrir.",
          sign: "la bosse monte, les bords dorent",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "madeleines*12",
        cols: 4,
        on: "grille",
      },
      baked: 0.8,
      chapters: [
        {
          act: "deposer",
          step: "Démouler aussitôt",
          line: "On tape le moule sur la table, et la bosse en l’air.",
        },
      ],
    },
  ],
});
