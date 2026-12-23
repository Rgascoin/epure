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
          label: "3 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "40 cl de lait",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "30 g de sucre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre glace",
          label: "30 g de sucre glace",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Gaufres",
          line: "Des blancs en neige, un gaufrier brûlant, et on mange debout.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les poudres",
          line: "Farine, levure, sucre et sel, et un puits au centre.",
          do: [
            {
              add: ["farine*50", "sucre*12"],
              seconds: 1.2,
            },
            {
              stir: 1.4,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Ajouter jaunes et lait",
          line: "La moitié du lait d’abord, puis le reste et le beurre fondu.",
          sign: "fluide, sans grumeau",
          do: [
            {
              add: "œuf*3",
              seconds: 0.8,
            },
            {
              pour: "lait",
              level: 0.32,
              seconds: 1.6,
            },
            {
              blend: "#f8e4a4",
              stir: 5,
              seconds: 2.6,
            },
            {
              pour: "beurre fondu",
              level: 0.36,
              seconds: 1,
            },
            {
              stir: 1.4,
              seconds: 1.4,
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
          line: "Vitesse moyenne, puis rapide.",
          sign: "un bec qui se tient",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.16,
              seconds: 1,
            },
            {
              blend: "#fffdf7",
              stir: 6,
              seconds: 3.2,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f8e4a4",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Incorporer les blancs",
          line: "Un tiers franchement, le reste en soulevant la pâte.",
          sign: "mousseuse, quelques flocons",
          do: [
            {
              add: "blancs en neige*7",
              seconds: 1.1,
            },
            {
              blend: "#fbecba",
              stir: 3,
              seconds: 2.8,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gaufres*4",
        cols: 2,
        on: "grille",
        turn: 0,
      },
      chapters: [
        {
          act: "deposer",
          step: "Cuire les gaufres",
          line: "Une louche au centre, on ferme, quatre minutes sans ouvrir.",
          sign: "la vapeur s’arrête, elles se détachent",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gaufres*4",
        cols: 2,
        on: "grille",
        turn: 0,
        dust: "#fffdf8",
      },
      baked: 0.8,
      chapters: [
        {
          act: "saupoudrer",
          step: "Garder au chaud",
          line: "En une seule couche, puis du sucre glace. Elles restent croustillantes.",
        },
      ],
    },
  ],
});
