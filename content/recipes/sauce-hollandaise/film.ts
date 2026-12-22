import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "beurre",
          label: "200 g de beurre",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
        },
        {
          food: "œuf",
          label: "3 jaunes d’œufs",
          at: [0.75, 0.85],
          note: [0.08, 0.21],
          n: 3,
        },
        {
          food: "citron",
          label: "1 c. à soupe de citron",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
          n: 1,
        },
        {
          food: "sel",
          at: [0.8, -0.5],
        },
      ],
      chapters: [
        {
          title: "Sauce hollandaise",
          line: "Trois jaunes, du beurre tiède, et jamais plus de 65 °C.",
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
          step: "Fondre le beurre",
          line: "À feu très doux, sans colorer. Puis on le laisse reposer.",
          sign: "le petit-lait tombe au fond",
          do: [
            {
              add: "beurre*22",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "bain-marie",
      chapters: [
        {
          step: "Monter les jaunes",
          line: "Les jaunes et l’eau froide, fouettés sans arrêt.",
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
              blend: "#f7dd7c",
              stir: 5,
              seconds: 4.6,
              cook: 0.6,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f7dd7c",
      holds: [
        {
          pour: "jaunes d’œufs",
          level: 0.14,
        },
      ],
      chapters: [
        {
          step: "Verser le beurre",
          line: "Hors du feu : goutte à goutte, puis en filet fin.",
          sign: "épaisse et satinée",
          do: [
            {
              pour: "beurre fondu",
              level: 0.08,
              seconds: 3,
              drip: true,
              blend: "#f6d86e",
              stir: 3,
            },
            {
              pour: "beurre fondu",
              level: 0.2,
              seconds: 3,
              blend: "#f5d768",
              stir: 4,
              firm: 0.5,
            },
          ],
        },
        {
          step: "Citronner et servir",
          line: "Citron, sel, poivre blanc. Aussitôt, dans une saucière tiède.",
          do: [
            {
              pour: "vinaigre",
              level: 0.02,
              seconds: 1.5,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              blend: "#f6dc78",
              stir: 2,
              seconds: 2.4,
              firm: 0.45,
            },
          ],
        },
      ],
    },
  ],
});
