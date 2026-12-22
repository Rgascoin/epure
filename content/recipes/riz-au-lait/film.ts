import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "lait",
          label: "1 litre de lait entier",
          at: [-1.7, -0.7],
          note: [-0.22, -0.1],
          tall: [0.05, -0.27],
        },
        {
          food: "riz rond",
          label: "100 g de riz rond",
          at: [-0.9, 0.85],
          note: [-0.08, 0.21],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [0.95, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Riz au lait",
          line: "Un litre de lait, cent grammes de riz, et de la patience.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "lait",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Chauffer le lait vanillé",
          line: "Les graines, la gousse, une pincée de sel. Sans s’éloigner.",
          sign: "il frémit au bord",
          do: [
            {
              add: "vanille*2",
              seconds: 1,
            },
            {
              cook: 0.5,
              stir: 1,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "lait",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Verser le riz",
          line: "En pluie, sans le rincer. Puis le feu au minimum.",
          do: [
            {
              add: "riz rond*150",
              seconds: 2.2,
            },
            {
              stir: 1.4,
              cook: 0.4,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#fbf2dc",
      chunky: true,
      holds: [
        {
          pour: "lait",
          level: 0.52,
        },
        {
          add: "riz rond*330",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Cuire très doucement",
          line: "Trois quarts d’heure, en raclant le fond toutes les cinq minutes.",
          sign: "tendre, et encore coulant",
          do: [
            {
              cook: 0.5,
              reduce: 0.9,
              stir: 2.6,
              seconds: 5.6,
            },
          ],
        },
        {
          step: "Sucrer hors du feu",
          line: "Le sucre fond dans le riz. On retire la gousse.",
          do: [
            {
              off: true,
            },
            {
              add: "sucre",
              seconds: 1.2,
            },
            {
              stir: 1.8,
              cook: 0.5,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#fbf2dc",
      chunky: true,
      holds: [
        {
          pour: "lait",
          level: 0.42,
        },
        {
          add: "riz rond*420",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Laisser reposer",
          line: "Un quart d’heure couvert : le riz finit de boire. Tiède, tel quel.",
          do: [
            {
              add: "vanille*1",
              seconds: 1.2,
            },
          ],
          seconds: 5.4,
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#fbf2dc",
      chapters: [
        {
          step: "Ou le servir froid",
          line: "Au frais dans les deux heures, puis deux heures avant de le manger.",
        },
      ],
    },
  ],
});
