import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "100 g de chocolat noir",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "fécule",
          label: "30 g de fécule",
          at: [0.4, 0.85],
          note: [0.01, 0.2],
          size: 0.9,
          tall: [0.01, 0.3],
        },
        {
          food: "sucre",
          label: "60 g de sucre",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "50 cl de lait",
          at: [-1.3, -1],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "crème",
          label: "20 cl de crème",
          at: [0.8, -0.5],
          note: [0.2, -0.1],
          size: 1.1,
        },
      ],
      chapters: [
        {
          title: "Crème dessert au chocolat",
          line: "Une minute de gros bouillons, puis trois heures de patience.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Délayer la fécule",
          line: "Dans un peu de lait froid.",
          sign: "plus un grumeau",
          do: [
            {
              add: "fécule",
              seconds: 1.3,
            },
            {
              pour: "lait",
              level: 0.12,
              seconds: 2,
            },
            {
              blend: "#fbf6e6",
              stir: 2.6,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      chapters: [
        {
          step: "Chauffer lait et crème",
          line: "Avec le sucre et le sel.",
          sign: "les bords frémissent",
          do: [
            {
              pour: "lait",
              level: 0.34,
              seconds: 1.9,
            },
            {
              pour: "crème",
              level: 0.42,
              seconds: 1.7,
            },
            {
              cook: 0.45,
              stir: 1.4,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Fondre le chocolat",
          line: "Hors du feu. Une minute sans toucher, puis on fouette.",
          sign: "un brun uniforme",
          do: [
            {
              off: true,
            },
            {
              add: "chocolat*18",
              seconds: 1.4,
            },
            {
              seconds: 1.2,
              cook: 0.45,
            },
            {
              blend: "#7a4a2e",
              stir: 3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#7a4a2e",
      holds: [
        {
          pour: "crème",
          level: 0.42,
        },
      ],
      chapters: [
        {
          step: "Lier à la fécule",
          line: "Versée en fouettant, puis retour sur feu moyen.",
          do: [
            {
              pour: "lait",
              level: 0.46,
              seconds: 2.1,
              blend: "#80502f",
            },
            {
              stir: 2.4,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Cuire une minute",
          line: "Sans cesser de fouetter, dès les gros bouillons.",
          sign: "un sillon au fond de la casserole",
          do: [
            {
              blend: "#6a3c22",
              cook: 1,
              stir: 4,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "bocal",
      colour: "#6a3c22",
      chapters: [
        {
          step: "Remplir les pots",
          act: "empoter",
          line: "Aussitôt, tant qu’elle coule. Un film posé sur la crème.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#6a3c22",
      chapters: [
        {
          step: "Laisser prendre au frais",
          line: "Trois heures au moins : elle ne bouge plus si l’on penche le pot.",
        },
      ],
    },
  ],
});
