import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "carotte",
          label: "400 g de carottes",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "panais",
          label: "300 g de panais",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "potiron",
          label: "450 g de butternut",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          size: 1.05,
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "4 c. à soupe d’huile",
          at: [-1.9, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "betterave",
          label: "300 g de betteraves",
          at: [-0.5, -0.5],
          note: [-0.03, -0.21],
          tall: [0.05, -0.15],
        },
        {
          food: "oignon rouge",
          label: "2 oignons rouges",
          at: [1, -0.5],
          note: [0.05, -0.2],
          tall: [0.06, -0.24],
        },
        {
          food: "thym",
          at: [2.3, -0.5],
        },
      ],
      chapters: [
        {
          title: "Légumes rôtis au four",
          line: "De la place entre les morceaux, et un four à 220 °C.",
        },
      ],
    },
    {
      set: "planche",
      food: "carotte",
      chapters: [
        {
          step: "Couper selon la dureté",
          line: "Les plus durs en petits morceaux, les plus tendres en gros.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Enrober d’huile",
          line: "Avec le sel, le poivre et le thym. Les betteraves à part.",
          sign: "chaque morceau brille",
          do: [
            {
              add: ["tronçons de carotte*12", "panais*12", "potiron*10", "oignon rouge*14"],
              seconds: 2,
            },
            {
              add: "thym*4",
              seconds: 0.6,
            },
            {
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["tronçons de carotte*9", "panais*9", "potiron*9", "betterave*8", "oignon rouge*9"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Étaler en une couche",
          line: "Un à deux centimètres entre les morceaux, sur la face plate.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["tronçons de carotte*9", "panais*9", "potiron*9", "betterave*8", "oignon rouge*9"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Rôtir sans toucher",
          line: "Vingt minutes, la porte fermée.",
          sign: "les bords brunissent",
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir chaud",
          line: "Un tour de poivre, et les tiges de thym retirées.",
          do: [
            {
              add: ["tronçons de carotte*8", "panais*8", "potiron*7", "betterave*7", "oignon rouge*8"],
              seconds: 2,
              done: 0.95,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
          ],
          seconds: 7.4,
        },
      ],
    },
  ],
});
