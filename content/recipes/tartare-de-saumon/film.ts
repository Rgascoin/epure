import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "saumon",
          label: "400 g de filet de saumon",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "citron vert",
          label: "1 citron vert",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "échalote",
          label: "1 échalote",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "2 c. à soupe d’huile",
          at: [-1, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "ciboulette",
          label: "10 g de ciboulette",
          at: [0.4, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "aneth",
          label: "5 g d’aneth",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tartare de saumon",
          line: "Du froid, un bon couteau, et le citron à la dernière minute.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pavés de saumon*2",
        cols: 2,
        on: "planche",
        turn: 0.1,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Parer le saumon",
          line: "Les arêtes à la pince, la chair grise au couteau.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "dés de saumon*50",
        cols: 10,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Tailler les dés",
          line: "En tranches, en bâtonnets, puis en dés de 5 mm.",
          sign: "nets, sans écraser",
          seconds: 6.4,
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Préparer l’assaisonnement",
          line: "Échalote ciselée, zeste et jus de citron vert, huile, herbes.",
          do: [
            {
              add: "échalote*18",
              seconds: 0.8,
            },
            {
              pour: "huile",
              level: 0.06,
              seconds: 1,
            },
            {
              add: ["ciboulette*24", "aneth*6"],
              seconds: 0.9,
            },
            {
              stir: 1.4,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Assaisonner au dernier moment",
          line: "Tout sur le saumon, fleur de sel et poivre, à la fourchette.",
          sign: "chaque dé brille",
          do: [
            {
              add: "dés de saumon*60",
              seconds: 1.4,
            },
            {
              sprinkle: "sel",
              seconds: 0.7,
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
      set: "assiette",
      cold: true,
      stack: true,
      chapters: [
        {
          step: "Dresser au cercle",
          line: "Tassé légèrement, le cercle soulevé bien droit.",
          do: [
            {
              add: "tartare de saumon*1",
              seconds: 1.5,
            },
            {
              add: "ciboulette*10",
              seconds: 0.8,
            },
            {
              seconds: 2.8,
            },
          ],
        },
      ],
    },
  ],
});
