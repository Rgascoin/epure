import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poulet",
          label: "800 g de hauts de cuisse",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.05,
          tall: [-0.08, 0.205],
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [0.3, 0.85],
          note: [0.01, 0.2],
          n: 2,
          tall: [0.01, 0.3],
        },
        {
          food: "gingembre",
          label: "20 g de gingembre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "yaourt",
          label: "200 g de yaourt",
          at: [-1.7, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "tomates concassées",
          label: "400 g de tomates",
          at: [-0.2, -0.5],
          note: [0, -0.21],
          size: 1.1,
        },
        {
          food: "épices",
          label: "curcuma, cumin, coriandre",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Poulet au curry",
          line: "Des oignons bien bruns : toute la sauce part de là.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f0c565",
      holds: [
        {
          pour: "yaourt",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Mariner le poulet",
          line: "Yaourt, sel, curcuma, piment. Une demi-heure au frais, ou une nuit.",
          do: [
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              blend: "#f0c565",
              stir: 1.6,
              seconds: 1.8,
            },
            {
              add: "poulet*20",
              seconds: 1.5,
            },
            {
              coat: "#efbf60",
              stir: 1.6,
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
          step: "Faire grésiller les épices",
          line: "Cumin, cardamome, cannelle, girofle, laurier. Trente secondes.",
          sign: "une odeur de pain grillé",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.7,
            },
            {
              add: "graines d’épices*70",
              seconds: 1.2,
            },
            {
              cook: 0.5,
              stir: 1,
              seconds: 2.2,
            },
          ],
        },
        {
          step: "Dorer les oignons",
          line: "Un bon quart d’heure, en remuant souvent.",
          sign: "caramel blond, partout",
          do: [
            {
              add: "oignon*54",
              seconds: 1.4,
            },
            {
              cook: 0.9,
              stir: 2.4,
              seconds: 4,
            },
          ],
        },
        {
          step: "Cuire les épices moulues",
          line: "Ail et gingembre d’abord, puis la poudre, trente secondes.",
          do: [
            {
              add: ["ail*10", "gingembre*12"],
              seconds: 1,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              cook: 0.95,
              stir: 1.8,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b84c20",
      holds: [
        {
          add: "oignon*26",
          done: 0.9,
        },
      ],
      chapters: [
        {
          step: "Réduire les tomates",
          line: "Dix minutes à découvert, en remuant.",
          sign: "l’huile perle sur les bords",
          do: [
            {
              pour: "tomates concassées",
              level: 0.24,
              seconds: 2.3,
            },
            {
              cook: 0.9,
              reduce: 0.8,
              stir: 1.8,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#c9702e",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.32,
        },
      ],
      chapters: [
        {
          step: "Saisir le poulet",
          line: "Avec toute sa marinade, cinq minutes, sans gros bouillon.",
          sign: "blanc en surface",
          do: [
            {
              add: "poulet*20",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Laisser mijoter",
          line: "Un peu d’eau, un couvercle, vingt minutes.",
          sign: "74 °C à cœur",
          do: [
            {
              pour: "eau",
              level: 0.35,
              seconds: 2,
            },
            {
              cook: 0.7,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#c9702e",
      chunky: true,
      chapters: [
        {
          step: "Rectifier et finir",
          line: "Garam masala hors du feu, et de la coriandre fraîche.",
          do: [
            {
              add: "poulet*18",
              seconds: 1.4,
              done: 0.7,
            },
            {
              pour: "tomates concassées",
              level: 0.26,
              seconds: 2,
            },
            {
              sprinkle: "épices",
              seconds: 0.9,
            },
            {
              add: "persil*14",
              seconds: 1,
            },
          ],
          seconds: 7.6,
        },
      ],
    },
  ],
});
