import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "ail",
          label: "4 gousses d’ail",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "1 jaune d’œuf",
          at: [0.1, 0.85],
          note: [0, 0.2],
          size: 1.4,
          tall: [0, 0.3],
        },
        {
          food: "citron",
          label: "1 c. à café de citron",
          at: [1.4, 0.85],
          note: [0.08, 0.21],
          n: 1,
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "25 cl d’huile d’olive",
          at: [-1.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "gros sel",
          label: "½ c. à café de gros sel",
          at: [1, -0.5],
          note: [0.2, -0.1],
          size: 0.7,
        },
      ],
      chapters: [
        {
          title: "Aïoli",
          line: "Quatre gousses, un jaune, de l’huile d’olive, et un peu de bras.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      scale: 1.35,
      chapters: [
        {
          step: "Piler en pommade",
          line: "L’ail et le gros sel, écrasés puis tournés contre la paroi.",
          sign: "une pâte lisse et collante",
          do: [
            {
              add: "ail*16",
              seconds: 1.3,
            },
            {
              sprinkle: "sel",
            },
            {
              blend: "#f3e6bf",
              stir: 4,
              seconds: 4.4,
              firm: 0.5,
            },
          ],
        },
        {
          step: "Ajouter le jaune",
          line: "On tourne jusqu’à ce que tout soit homogène.",
          sign: "un peu plus pâle",
          do: [
            {
              add: "œuf*1",
              seconds: 1,
            },
            {
              blend: "#f2cf66",
              stir: 3,
              seconds: 3.2,
              firm: 0.2,
            },
          ],
        },
        {
          step: "Verser goutte à goutte",
          line: "Chaque goutte disparaît avant la suivante.",
          sign: "le pilon commence à coller",
          do: [
            {
              pour: "huile",
              level: 0.12,
              seconds: 5.4,
              drip: true,
              blend: "#f3d673",
              stir: 5,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Finir en filet",
          line: "Un filet très fin, sans cesser de tourner.",
          sign: "des sillons profonds",
          do: [
            {
              pour: "huile",
              level: 0.26,
              seconds: 4.8,
              blend: "#f1da80",
              stir: 5,
              firm: 0.85,
            },
            {
              stir: 1.4,
              firm: 1,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#f1dc88",
      chapters: [
        {
          step: "Citronner et réfrigérer",
          line: "Le jus de citron, puis au frais, en pot fermé. L’ail s’affirme en reposant.",
        },
      ],
    },
  ],
});
