import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "panais",
          label: "1 kg de panais",
          at: [-0.9, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
        },
        {
          food: "miel",
          label: "2 c. à soupe de miel",
          at: [1.4, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-1, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "thym",
          label: "4 brins de thym",
          at: [0.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Panais rôtis au four",
          line: "Rôtis sur deux faces, puis laqués au miel et au thym.",
        },
      ],
    },
    {
      set: "planche",
      food: "panais",
      peel: true,
      chapters: [
        {
          step: "Éplucher les panais",
          line: "À l’économe, puis en tronçons de sept à huit centimètres.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Huiler et étaler",
          line: "Huile, sel, poivre, puis à plat, sans qu’ils se touchent.",
          sign: "ils brillent tous",
          do: [
            {
              add: "bâtonnets de panais*30",
              seconds: 1.6,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              stir: 2.2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["bâtonnets de panais*30"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Rôtir la première face",
          line: "À 200 °C, vingt minutes. Puis on les retourne un par un.",
          sign: "bien dorée dessous",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#d9982c",
      holds: [
        {
          pour: "miel",
          level: 0.05,
        },
        {
          add: "bâtonnets de panais*28",
          done: 0.75,
        },
      ],
      chapters: [
        {
          step: "Laquer au miel",
          line: "Le miel et le thym, puis cinq minutes de four, pas plus.",
          sign: "le miel bulle et brunit",
          do: [
            {
              add: "thym*4",
              seconds: 0.8,
            },
            {
              coat: "#cf8f3a",
              stir: 2.4,
              seconds: 3.4,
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
          line: "Tout de suite, avec une volaille ou un rôti.",
          seconds: 7.6,
          do: [
            {
              add: "bâtonnets de panais*24",
              seconds: 1.6,
              done: 0.95,
            },
            {
              add: "thym*4",
              seconds: 0.7,
            },
          ],
        },
      ],
    },
  ],
});
