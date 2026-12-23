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
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "chocolat",
          label: "100 g de chocolat noir",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "60 g de sucre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "15 cl de lait",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "épices",
          label: "1 c. à café de cannelle",
          at: [0.7, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "huile",
          label: "1,5 litre d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Churros",
          line: "Une pâte à l’eau, un bain d’huile, un bol de chocolat.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Bouillir et mélanger",
          line: "L’eau bouillante, l’huile et le sel, d’un coup sur la farine.",
          sign: "une pâte épaisse, plus de farine",
          do: [
            {
              add: "farine*50",
              seconds: 1.2,
            },
            {
              pour: "eau",
              level: 0.14,
              seconds: 1.2,
            },
            {
              blend: "#f3e2b4",
              stir: 5,
              seconds: 3.2,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "churros*12",
        cols: 3,
        on: "plaque",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Remplir la poche",
          line: "À la douille étoilée, bien tassée. Des bâtons de 12 cm.",
          sign: "les stries sont nettes",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre le chocolat",
          line: "Le lait frémissant dessus, on attend, on remue.",
          sign: "lisse et nappant",
          do: [
            {
              add: "chocolat*24",
              seconds: 1,
            },
            {
              pour: "lait",
              level: 0.22,
              seconds: 1.4,
            },
            {
              blend: "#4e2a18",
              stir: 3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Chauffer l’huile",
          line: "Jamais plus de la moitié de la casserole. Au thermomètre.",
          sign: "180 °C",
          do: [
            {
              pour: "huile",
              level: 0.5,
              seconds: 1.8,
            },
            {
              cook: 0.1,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "huile",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Frire par petites fournées",
          line: "Cinq ou six à la fois, trois à quatre minutes.",
          sign: "dorés, bien raides",
          do: [
            {
              add: "churros*6",
              seconds: 1.3,
            },
            {
              cook: 0.9,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "churros*12",
        cols: 3,
        on: "grille",
        turn: 0,
        dust: "#e8c39a",
      },
      baked: 1,
      chapters: [
        {
          act: "saupoudrer",
          step: "Rouler dans le sucre",
          line: "Encore chauds, sinon la cannelle ne tient pas. Et on trempe.",
        },
      ],
    },
  ],
});
