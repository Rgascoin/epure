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
          tall: [0.02, -0.27],
        },
        {
          food: "échalote",
          label: "2 échalotes",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          n: 2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 jaunes d’œufs",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "200 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          size: 1.2,
          tall: [0.08, 0.205],
        },
        {
          food: "estragon",
          label: "6 brins d’estragon",
          at: [1.1, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "poivre",
          at: [-0.4, -0.5],
        },
      ],
      chapters: [
        {
          title: "Sauce béarnaise",
          line: "Une réduction, trois jaunes, du beurre tiède, et de l’estragon.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Faire fondre le beurre",
          line: "À feu très doux, sans remuer. Puis on le laisse reposer.",
          sign: "le petit-lait tombe au fond",
          do: [
            {
              add: "beurre*22",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Réduire échalotes et vinaigre",
          line: "Avec le vin blanc, le poivre et les tiges d’estragon.",
          sign: "deux cuillerées, sirupeuses",
          do: [
            {
              add: "échalote*40",
              seconds: 1.2,
            },
            {
              pour: "vin blanc",
              level: 0.16,
              seconds: 1.9,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
            {
              cook: 0.6,
              reduce: 0.15,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "bain-marie",
      chapters: [
        {
          step: "Monter le sabayon",
          line: "Les jaunes et un peu d’eau, fouettés sans arrêt, sous 65 °C.",
          sign: "le fouet laisse une trace nette",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              pour: "eau de cuisson",
              level: 0.03,
              seconds: 1.4,
            },
            {
              blend: "#f5da7c",
              stir: 5,
              seconds: 4.4,
              cook: 0.6,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f5da7c",
      holds: [
        {
          pour: "jaunes d’œufs",
          level: 0.14,
        },
      ],
      chapters: [
        {
          step: "Incorporer le beurre",
          line: "Hors du feu : goutte à goutte, puis en filet fin.",
          sign: "épaisse et brillante",
          do: [
            {
              pour: "beurre fondu",
              level: 0.08,
              seconds: 2.8,
              drip: true,
              blend: "#f4d66e",
              stir: 3,
            },
            {
              pour: "beurre fondu",
              level: 0.2,
              seconds: 3,
              blend: "#f3d56c",
              stir: 4,
              firm: 0.5,
            },
          ],
        },
        {
          step: "Finir aux herbes",
          line: "L’estragon et le cerfeuil hachés au dernier moment, et du sel.",
          do: [
            {
              add: "estragon*34",
              seconds: 1.3,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              stir: 1.6,
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
