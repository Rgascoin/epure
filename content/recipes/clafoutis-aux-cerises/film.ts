import { defineFilm } from "@/lib/film/script";

const contents = { under: ["cerises*60"], cover: "gratin", cheese: false, colour: "#f8e2a0" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "cerises",
          label: "600 g de cerises",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0.1, 0.85],
          note: [0, 0.2],
          n: 3,
          tall: [0, 0.3],
        },
        {
          food: "farine",
          label: "80 g de farine",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "35 cl de lait",
          at: [-1.6, -0.9],
          note: [-0.2, -0.12],
          tall: [0.06, -0.3],
        },
        {
          food: "sucre",
          label: "90 g de sucre",
          at: [0, -0.5],
          note: [0.02, -0.21],
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Clafoutis aux cerises",
          line: "Des cerises entières, une pâte fluide, et on n’ouvre pas le four.",
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: {
        under: ["cerises*52"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Étaler les cerises",
          line: "Dans le plat beurré et sucré, entières, en une couche serrée.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter œufs et sucre",
          line: "Juste assez pour que ce soit homogène, et plus pâle.",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              add: "sucre",
              seconds: 1.1,
            },
            {
              blend: "#f7d272",
              stir: 3,
              seconds: 3,
              firm: 0.15,
            },
          ],
        },
        {
          step: "Ajouter farine et lait",
          line: "La farine tamisée, puis le lait petit à petit.",
          sign: "fluide, sans grumeaux",
          do: [
            {
              add: "farine",
              seconds: 1.3,
            },
            {
              blend: "#f6dc94",
              stir: 3,
              seconds: 2.6,
              firm: 0.35,
            },
            {
              pour: "lait",
              level: 0.34,
              seconds: 2.4,
              blend: "#f9e8b4",
              stir: 3,
            },
            {
              stir: 1.4,
              firm: 0,
              seconds: 1.4,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Verser et enfourner",
          line: "À 180 °C, quarante minutes, la porte fermée.",
          sign: "gonflé, les bords dorés",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Une demi-heure. Il retombe, c’est normal.",
        },
        {
          title: "À table",
          line: "Tiède, en prévenant pour les noyaux.",
        },
      ],
    },
  ],
});
