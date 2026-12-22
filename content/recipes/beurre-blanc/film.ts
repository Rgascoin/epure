import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "5 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.25, -0.09],
        },
        {
          food: "échalote",
          label: "2 échalotes",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          n: 2,
        },
        {
          food: "beurre",
          label: "200 g de beurre",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          size: 1.3,
        },
        {
          food: "vinaigre",
          label: "5 cl de vinaigre",
          at: [1.4, -0.9],
          size: 0.9,
          note: [0.22, -0.14],
          tall: [0.02, -0.27],
        },
        {
          food: "sel",
          at: [0, -0.5],
        },
      ],
      chapters: [
        {
          title: "Beurre blanc",
          line: "Une réduction, du beurre froid, et un feu presque éteint.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Réduire",
          line: "Échalotes, vin et vinaigre : il doit n’en rester qu’une cuillerée.",
          sign: "sirupeux",
          do: [
            {
              add: "échalote*40",
              seconds: 1.2,
            },
            {
              pour: "vin blanc",
              level: 0.16,
              seconds: 2,
            },
            {
              cook: 0.6,
              reduce: 0.15,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#f8e6a8",
      holds: [
        {
          pour: "crème",
          level: 0.05,
        },
        {
          add: "échalote*16",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Monter au beurre",
          line: "Feu au plus doux. Trois dés, on fouette, puis trois autres.",
          sign: "pâle, épaisse et brillante",
          do: [
            {
              add: "beurre*6",
              seconds: 1,
            },
            {
              cook: 0.3,
              stir: 2,
              seconds: 2,
            },
            {
              add: "beurre*8",
              seconds: 1,
            },
            {
              pour: "beurre fondu",
              level: 0.24,
              seconds: 2.4,
              blend: "#f9e8ae",
              stir: 3,
            },
            {
              stir: 2.4,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#f9e8ae",
      holds: [
        {
          pour: "crème",
          level: 0.26,
        },
      ],
      chapters: [
        {
          step: "Assaisonner",
          line: "Hors du feu : du sel, un tour de poivre blanc.",
          do: [
            {
              off: true,
            },
            {
              sprinkle: "sel",
              seconds: 1.2,
            },
            {
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Garder au tiède",
          line: "Dans un bain d’eau chaude, jamais bouillante, un coup de fouet parfois.",
          do: [
            {
              stir: 2.4,
              seconds: 4,
            },
          ],
        },
      ],
    },
  ],
});
