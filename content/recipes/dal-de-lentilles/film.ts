import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "lentilles corail",
          label: "250 g de lentilles corail",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [0, 0.85],
          note: [0, 0.2],
          tall: [0, 0.3],
        },
        {
          food: "citron",
          label: "½ citron",
          at: [1.3, 0.85],
          note: [0.08, 0.21],
          n: 1,
          tall: [0.08, 0.205],
        },
        {
          food: "piments secs",
          at: [2.5, 0.85],
          size: 0.8,
        },
        {
          food: "beurre",
          label: "30 g de ghee",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "graines d’épices",
          label: "moutarde et cumin",
          at: [0.3, -0.5],
          note: [0.03, -0.21],
        },
        {
          food: "épices",
          label: "½ c. à café de curcuma",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Dal de lentilles corail",
          line: "Des lentilles fondues, et un beurre d’épices versé brûlant.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Rincer les lentilles",
          line: "Trois ou quatre eaux, en frottant entre les mains.",
          sign: "l’eau reste presque claire",
          do: [
            {
              add: "lentilles corail*190",
              seconds: 1.6,
            },
            {
              pour: "eau",
              level: 0.3,
              seconds: 2.2,
            },
            {
              stir: 1.8,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Lancer la cuisson",
          line: "Lentilles, eau, curcuma, gingembre. On retire l’écume.",
          do: [
            {
              add: "lentilles corail*190",
              seconds: 1.5,
            },
            {
              pour: "eau",
              level: 0.5,
              seconds: 2.3,
            },
            {
              sprinkle: "épices",
              seconds: 0.9,
            },
            {
              blend: "#e3b45c",
              cook: 0.3,
              stir: 1,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Cuire jusqu’à défaire",
          line: "Vingt-cinq minutes à demi couvert. Le sel à la fin.",
          sign: "elles ont perdu leur forme",
          do: [
            {
              blend: "#e5ad4c",
              cook: 0.8,
              stir: 2,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau",
          level: 0.36,
        },
      ],
      chapters: [
        {
          step: "Cuire le riz",
          line: "Douze minutes à feu très doux, couvert, sans y toucher.",
          do: [
            {
              add: "riz rond*230",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              reduce: 0.3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire crépiter la moutarde",
          line: "Le ghee très chaud, les graines, puis le cumin et les piments.",
          sign: "elles crépitent et sautent",
          do: [
            {
              pour: "beurre fondu",
              level: 0.14,
              seconds: 1.7,
            },
            {
              add: "graines d’épices*90",
              seconds: 1.2,
            },
            {
              cook: 0.5,
              seconds: 1.4,
            },
            {
              add: "piments secs*5",
              seconds: 0.9,
            },
            {
              cook: 0.6,
              stir: 1,
              seconds: 1.4,
            },
          ],
        },
        {
          step: "Blondir l’ail",
          line: "Une minute, puis hors du feu avec le piment en poudre.",
          sign: "tout juste blond",
          do: [
            {
              add: "ail*22",
              seconds: 1.1,
            },
            {
              cook: 0.8,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e5ad4c",
      chapters: [
        {
          step: "Verser et servir",
          line: "La tadka brûlante sur le dal : elle grésille. Citron, coriandre.",
          do: [
            {
              pour: "lait de coco",
              level: 0.6,
              seconds: 2.5,
            },
            {
              pour: "huile au paprika",
              level: 0.64,
              seconds: 2.1,
              swirl: true,
            },
            {
              add: ["graines d’épices*26", "piments secs*2", "persil*9"],
              seconds: 1.1,
            },
          ],
          seconds: 8.2,
        },
      ],
    },
  ],
});
