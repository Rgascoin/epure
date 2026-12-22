import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "avocat",
          label: "2 avocats",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "crevettes roses",
          label: "200 g de crevettes roses",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "œuf",
          label: "1 jaune d’œuf",
          at: [-0.7, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "aneth",
          label: "4 brins d’aneth",
          at: [0.8, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "huile",
          label: "8 cl d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Avocat aux crevettes",
          line: "Une mayonnaise rosée, des crevettes froides, un avocat à point.",
        },
      ],
    },
    {
      set: "saladier",
      scale: 1.3,
      chapters: [
        {
          step: "Monter la mayonnaise",
          line: "Le jaune, la moutarde, puis l’huile goutte à goutte.",
          sign: "le fouet laisse sa trace",
          do: [
            {
              add: "œuf*1",
              seconds: 0.7,
            },
            {
              add: "moutarde*4",
              seconds: 0.7,
            },
            {
              pour: "huile",
              level: 0.2,
              seconds: 4,
              drip: true,
              blend: "#f7de8c",
              stir: 6,
              firm: 0.7,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f7de8c",
      holds: [
        {
          pour: "jaunes d’œufs",
          level: 0.18,
        },
      ],
      chapters: [
        {
          step: "Relever la sauce",
          line: "Ketchup, cognac et piment d’Espelette.",
          sign: "rose saumon, et ronde",
          do: [
            {
              pour: "sauce cocktail",
              level: 0.24,
              seconds: 1.6,
              blend: "#f0a27c",
              stir: 3,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              stir: 1.4,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Lier crevettes et sauce",
          line: "Coupées, et mélangées sans écraser. Puis tout au froid.",
          do: [
            {
              add: "crevettes roses*26",
              seconds: 1.4,
            },
            {
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "avocat*4",
        cols: 2,
        on: "planche",
        turn: 0.3,
        top: "crevettes roses*7",
        topReach: 0.2,
        crest: 0.3,
      },
      chapters: [
        {
          act: "deposer",
          step: "Ouvrir les avocats",
          line: "La lame tourne autour du noyau, puis du citron partout.",
        },
        {
          act: "parsemer",
          step: "Garnir et servir",
          line: "Un dôme de crevettes en sauce, l’aneth, et à table.",
          sign: "la chair reste bien verte",
        },
      ],
    },
  ],
});
