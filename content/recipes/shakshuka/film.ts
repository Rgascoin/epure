import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "œuf",
          label: "8 œufs",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "poivron",
          label: "2 poivrons rouges",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "feta",
          label: "100 g de feta",
          at: [2.5, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "tomates concassées",
          label: "800 g de tomates",
          at: [-0.1, -0.5],
          note: [0.02, -0.21],
          tall: [0.06, -0.15],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [1, -0.5],
          note: [0.2, -0.1],
          tall: [0.05, -0.25],
        },
        {
          food: "épices",
          label: "cumin et paprika",
          at: [2.1, -0.5],
          note: [0.2, -0.1],
          tall: [0.05, -0.13],
        },
      ],
      chapters: [
        {
          title: "Shakshuka",
          line: "Une sauce épaisse, des puits, et les œufs cassés dedans.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre oignon et poivrons",
          line: "Dix à douze minutes à feu moyen, avec une pincée de sel.",
          sign: "les poivrons plient",
          do: [
            {
              pour: "huile",
              level: 0.05,
              seconds: 1.5,
            },
            {
              add: ["oignon*26", "poivron*26"],
              seconds: 1.5,
            },
            {
              cook: 0.6,
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
        {
          step: "Réveiller les épices",
          line: "L’ail, le cumin, le paprika : une petite minute.",
          sign: "l’huile se teinte de rouge",
          do: [
            {
              add: "ail*14",
              seconds: 0.8,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              stir: 2,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#cf4427",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.12,
        },
        {
          add: "poivron*20",
          done: 0.6,
        },
        {
          add: "oignon*12",
          done: 0.6,
        },
      ],
      chunky: true,
      chapters: [
        {
          step: "Réduire la sauce",
          line: "Quinze à vingt minutes à découvert.",
          sign: "la cuillère laisse un sillon",
          do: [
            {
              pour: "tomates concassées",
              level: 0.72,
              seconds: 2.4,
            },
            {
              cook: 0.8,
              reduce: 0.75,
              stir: 1.4,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#b8381d",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.54,
        },
        {
          add: "poivron*8",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Creuser les puits",
          line: "Au dos de la cuillère, bien espacés. Un œuf dans chacun.",
          do: [
            {
              add: "œuf cassé*6",
              seconds: 2.4,
            },
            {
              seconds: 1,
            },
          ],
        },
        {
          step: "Cuire à couvert",
          line: "Six à huit minutes, à feu doux.",
          sign: "blancs opaques, jaunes coulants",
          do: [
            {
              cook: 0.45,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Garnir et servir",
          line: "La feta émiettée, les herbes, un tour de poivre.",
          do: [
            {
              off: true,
            },
            {
              add: ["feta*20", "coriandre*18"],
              seconds: 1.3,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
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
