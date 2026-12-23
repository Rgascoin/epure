import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "250 g de chocolat noir",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "90 g de farine",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "25 cl de crème",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "100 g de sucre",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Bûche de Noël au chocolat",
          line: "Un biscuit souple, une ganache, et le coup de fourchette.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la ganache",
          line: "La crème frémissante en trois fois sur le chocolat, puis le beurre.",
          sign: "lisse et brillante",
          do: [
            {
              add: "chocolat*30",
              seconds: 1,
            },
            {
              pour: "crème",
              level: 0.24,
              seconds: 1.9,
            },
            {
              blend: "#4a2818",
              stir: 3,
              seconds: 3,
            },
          ],
        },
        {
          step: "Laisser épaissir",
          line: "À couvert, une heure à température ambiante.",
          sign: "la tenue d’une pâte à tartiner",
          do: [
            {
              seconds: 1,
            },
            {
              stir: 1.2,
              firm: 0.6,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Blanchir les jaunes",
          line: "Avec la moitié du sucre, trois minutes au batteur.",
          sign: "il retombe en ruban épais",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#fbeaae",
              stir: 5,
              seconds: 3.2,
              firm: 0.4,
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
          line: "Dès qu’ils moussent, le reste du sucre en pluie.",
          sign: "un bec souple",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.14,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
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
      colour: "#fbeaae",
      holds: [
        {
          pour: "jaunes d’œufs",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Incorporer la farine",
          line: "Tamisée, puis le reste des blancs, en soulevant la masse.",
          do: [
            {
              add: "farine*30",
              seconds: 0.9,
            },
            {
              add: "blancs en neige*7",
              seconds: 1,
            },
            {
              blend: "#fcf0c6",
              stir: 3,
              seconds: 3,
              firm: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#efcf8c",
      fill: "#4a2818",
      chapters: [
        {
          act: "roulade",
          step: "Garnir et rouler",
          line: "Un bon tiers de la ganache, en laissant 2 cm nus au bout.",
          sign: "serrée, sans craquer",
          seconds: 7.6,
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "bûche*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Couvrir et strier",
          line: "Le reste de ganache à la spatule, puis des stries à la fourchette.",
          sign: "comme une écorce",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          what: "bûche*1",
          cols: 1,
          on: "planche",
          turn: 0.2,
        },
      },
      chapters: [
        {
          step: "Laisser prendre",
          line: "Deux heures au moins, jusqu’à ce que la ganache soit ferme.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "bûche*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
        dust: "#fffdf8",
      },
      cold: true,
      chapters: [
        {
          act: "saupoudrer",
          title: "À table",
          line: "Un voile de sucre glace au dernier moment, comme une première neige.",
          seconds: 6,
        },
      ],
    },
  ],
});
