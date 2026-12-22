import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "tomates concassées",
          label: "800 g de tomates pelées",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.4,
          tall: [-0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.2, 0.85],
          note: [0.02, 0.2],
          tall: [0.02, 0.3],
        },
        {
          food: "basilic",
          label: "4 brins de basilic",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "concentré de tomate",
          at: [1.4, -0.5],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Sauce tomate maison",
          line: "Une boîte de tomates, un oignon, et quarante minutes de feu doux.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre l’oignon",
          line: "Dix minutes à feu doux, avec le sel, sans brunir.",
          sign: "mou et translucide",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: "oignon*44",
              seconds: 1.3,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 4,
            },
          ],
        },
        {
          step: "Réveiller le concentré",
          line: "Avec l’ail, une à deux minutes, en remuant.",
          sign: "le concentré fonce",
          do: [
            {
              add: ["ail*12", "concentré de tomate*6"],
              seconds: 1.1,
            },
            {
              cook: 0.65,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#cf3f26",
      holds: [
        {
          add: "oignon*20",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Écraser les tomates",
          line: "Avec leur jus, contre le bord. Et les tiges du basilic.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.36,
              seconds: 2.6,
            },
            {
              add: "tomate*9",
              seconds: 1.1,
            },
            {
              cook: 0.4,
              stir: 1.6,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Laisser mijoter",
          line: "Trente-cinq minutes à découvert, à petites bulles.",
          sign: "l’huile perle sur les bords",
          do: [
            {
              cook: 0.8,
              reduce: 0.8,
              blend: "#b9321c",
              stir: 1.4,
              seconds: 4.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b9321c",
      tool: "spatule",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.34,
        },
      ],
      chapters: [
        {
          step: "Finir au basilic",
          line: "Hors du feu : les feuilles déchirées, le poivre. Du sucre si elle pique.",
          do: [
            {
              off: true,
            },
            {
              add: "basilic*16",
              seconds: 1.4,
            },
            {
              sprinkle: "poivre",
              seconds: 1.2,
            },
            {
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
  ],
});
