import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "crème de marrons",
          label: "250 g de crème de marrons",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 blancs d’œufs",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre glace",
          label: "60 g de sucre glace",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "30 cl de crème",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "marron",
          label: "250 g de purée de marrons",
          at: [0.7, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Mont-Blanc aux marrons",
          line: "De la meringue, de la chantilly, un nid de marrons.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Le sucre en trois fois, puis le sucre glace à la maryse.",
          sign: "un bec ferme et brillant",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.12,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#fffdf8",
              stir: 6,
              seconds: 3.2,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "disques de meringue*6",
        cols: 3,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher les disques",
          line: "En spirale, du centre vers le bord, sur 1 cm d’épaisseur.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "disques de meringue*6",
          cols: 3,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire à basse température",
          line: "Une heure et demie à 100 °C, puis une heure four éteint.",
          sign: "ivoire, elles se décollent seules",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Battre les marrons",
          line: "La purée et le beurre mou, puis la crème de marrons et le rhum.",
          sign: "souple comme une pommade",
          do: [
            {
              pour: "crème de marrons",
              level: 0.2,
              seconds: 1.4,
            },
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              blend: "#9a6c46",
              stir: 4,
              seconds: 2.8,
              firm: 0.7,
            },
          ],
        },
        {
          step: "Passer au tamis",
          line: "Un tamis fin, par petites quantités. Plus un grain dans la douille.",
          do: [
            {
              stir: 2.4,
              firm: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter la chantilly",
          line: "Très froide, moyenne puis rapide, et le sucre à la fin.",
          sign: "elle tient aux branches",
          do: [
            {
              pour: "crème",
              level: 0.22,
              seconds: 1.2,
            },
            {
              blend: "#fffaf0",
              stir: 6,
              seconds: 3.2,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mont-blanc*6",
        cols: 3,
        on: "plaque",
        high: true,
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher les vermicelles",
          line: "Autour du dôme de chantilly, en montant, fils serrés.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mont-blanc*6",
        cols: 3,
        on: "planche",
        high: true,
        dust: "#fffdf8",
      },
      cold: true,
      chapters: [
        {
          act: "saupoudrer",
          step: "Saupoudrer et servir",
          line: "Une neige de sucre glace, et tout de suite.",
        },
      ],
    },
  ],
});
