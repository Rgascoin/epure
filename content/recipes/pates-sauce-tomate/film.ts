import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "spaghetti",
          label: "400 g de spaghetti",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "tomates concassées",
          label: "800 g de tomates pelées",
          at: [0.4, 0.85],
          note: [0.02, 0.22],
          size: 1.3,
          tall: [0.02, 0.3],
        },
        {
          food: "basilic",
          label: "4 brins de basilic",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "5 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "parmesan",
          label: "40 g de parmesan",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pâtes à la sauce tomate",
          line: "Trois gousses d’ail, une boîte de tomates, et l’eau des pâtes.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#d8452c",
      chapters: [
        {
          step: "Écraser les tomates",
          line: "Avec leur jus, entre les doigts, en morceaux irréguliers.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.24,
              seconds: 2,
            },
            {
              add: "tomate*9",
              seconds: 1,
            },
            {
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Parfumer l’huile",
          line: "L’ail part à froid, deux minutes à feu moyen-doux.",
          sign: "à peine blond",
          do: [
            {
              pour: "huile",
              level: 0.06,
              seconds: 1.5,
            },
            {
              add: "ail*26",
              seconds: 1.1,
            },
            {
              cook: 0.7,
              stir: 1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#d2442a",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.1,
        },
        {
          add: "ail*12",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mijoter la sauce",
          line: "Vingt minutes à découvert, avec les tiges du basilic.",
          sign: "l’huile remonte sur les bords",
          do: [
            {
              pour: "tomates concassées",
              level: 0.72,
              seconds: 2.4,
            },
            {
              add: "basilic*4",
              seconds: 0.7,
            },
            {
              cook: 0.8,
              reduce: 0.75,
              stir: 1.4,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.58,
        },
      ],
      chapters: [
        {
          step: "Cuire les pâtes",
          line: "Deux minutes de moins que sur le paquet.",
          sign: "encore fermes au centre",
          do: [
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              add: "spaghetti*44",
              seconds: 1.5,
            },
            {
              cook: 0.7,
              stir: 1.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#bb351c",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.42,
        },
      ],
      chapters: [
        {
          step: "Finir dans la sauteuse",
          line: "Avec un peu d’eau de cuisson, deux minutes, sans arrêter.",
          sign: "la sauce brille et s’accroche",
          do: [
            {
              add: "spaghetti*44",
              seconds: 1.6,
              done: 1,
            },
            {
              cook: 0.9,
              stir: 2.6,
              reduce: 0.9,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#bb351c",
      chapters: [
        {
          step: "Servir",
          line: "Le basilic déchiré, un filet d’huile, le parmesan à part.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.2,
              seconds: 1.5,
            },
            {
              add: "spaghetti*34",
              seconds: 1.5,
              done: 1,
            },
            {
              add: "tomate*5",
              seconds: 0.7,
              done: 1,
            },
            {
              add: ["basilic*10", "parmesan*24"],
              seconds: 1,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
