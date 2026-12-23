import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1 kg de pommes de terre",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "80 g de beurre",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "œuf",
          label: "1 jaune d’œuf",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sauge",
          label: "12 feuilles de sauge",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "parmesan",
          label: "40 g de parmesan",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Gnocchis maison",
          line: "Une pulpe sèche, peu de farine, et la main légère.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "pomme de terre entière*8",
          cols: 4,
          on: "grille",
        },
      },
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "Entières, sur la grille, à 200 °C. Sèches, elles boiront moins.",
          sign: "la lame entre sans forcer",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Passer la pulpe chaude",
          line: "Coupées, vidées à la cuillère, et passées aussitôt.",
          do: [
            {
              add: "pulpe de pomme de terre*80",
              seconds: 1.7,
            },
            {
              stir: 1,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Incorporer la farine",
          line: "Du bout des doigts, sans pétrir. On s’arrête dès que ça se tient.",
          sign: "souple, à peine collante",
          do: [
            {
              add: "farine*40",
              seconds: 1.1,
            },
            {
              add: "œuf*1",
              seconds: 0.7,
            },
            {
              blend: "#f7e4b0",
              stir: 3,
              seconds: 3,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gnocchis*40",
        cols: 8,
        on: "planche",
      },
      chapters: [
        {
          act: "deposer",
          step: "Rouler et couper",
          line: "Des boudins de 2 cm, puis des tronçons de 2 cm.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Pocher en deux fois",
          line: "À gros bouillon. Ils coulent, puis remontent d’eux-mêmes.",
          sign: "trente secondes après la remontée",
          do: [
            {
              add: "gnocchis*34",
              seconds: 1.4,
            },
            {
              cook: 0.4,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire le beurre noisette",
          line: "Il mousse, retombe, et de petits points bruns apparaissent.",
          sign: "il sent la noisette",
          do: [
            {
              add: "beurre*9",
              seconds: 0.9,
            },
            {
              cook: 0.3,
              seconds: 1.8,
            },
            {
              add: "sauge*12",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              seconds: 1.2,
            },
          ],
        },
        {
          step: "Dorer et servir",
          line: "Deux minutes sans y toucher, puis une minute en les sautant.",
          sign: "dorés par endroits",
          do: [
            {
              add: "gnocchis*40",
              done: 0.4,
              seconds: 1.4,
            },
            {
              cook: 0.75,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          title: "À table",
          line: "Parmesan, poivre, et le beurre du fond de la poêle.",
          seconds: 7.6,
          do: [
            {
              add: "gnocchis*34",
              done: 0.72,
              seconds: 1.4,
            },
            {
              add: "sauge*7",
              seconds: 0.8,
            },
            {
              add: "parmesan*36",
              seconds: 1,
            },
          ],
        },
      ],
    },
  ],
});
