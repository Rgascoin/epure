import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1 kg de pommes de terre",
          at: [-0.9, 0.85],
          note: [-0.08, 0.21],
          n: 4,
        },
        {
          food: "sel",
          label: "Du sel fin",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "huile",
          label: "2 litres d’huile de friture",
          at: [0.9, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Frites maison",
          line: "Deux bains : le premier cuit, le second dore.",
        },
      ],
    },
    {
      set: "planche",
      food: "pomme de terre",
      peel: true,
      chapters: [
        {
          step: "Éplucher et tailler",
          line: "Des tranches de 1 cm, puis des bâtonnets de 1 cm.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [
        {
          pour: "eau",
          level: 0.4,
        },
      ],
      chapters: [
        {
          step: "Faire tremper",
          line: "Trente minutes dans l’eau froide, puis on rince.",
          sign: "l’eau coule claire",
          do: [
            {
              add: "frites*46",
              seconds: 1.6,
            },
            {
              stir: 1.4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "frites*30",
        cols: 6,
        on: "planche",
        turn: 0.3,
      },
      chapters: [
        {
          act: "deposer",
          step: "Sécher les frites",
          line: "Entre deux torchons. La moindre goutte fait crépiter l’huile.",
          sign: "sèches au toucher",
        },
      ],
    },
    {
      set: "casserole",
      fry: true,
      chapters: [
        {
          step: "Chauffer l’huile",
          line: "Jamais plus du tiers de la hauteur. Au thermomètre.",
          sign: "150 °C",
          do: [
            {
              pour: "huile",
              level: 0.45,
              seconds: 1.6,
            },
            {
              cook: 0.1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      fry: true,
      holds: [
        {
          pour: "huile",
          level: 0.45,
        },
      ],
      chapters: [
        {
          step: "Premier bain à 150 °C",
          line: "Par petites poignées, 6 à 7 minutes. Elles restent pâles.",
          sign: "elles s’écrasent entre deux doigts",
          do: [
            {
              add: "frites*34",
              seconds: 1.3,
            },
            {
              cook: 0.25,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "frites*30",
        cols: 6,
        on: "grille",
        turn: 0.3,
      },
      baked: 0.25,
      chapters: [
        {
          act: "patienter",
          step: "Laisser reposer",
          line: "Quinze minutes à l’air, pendant que l’huile remonte à 180 °C.",
        },
      ],
    },
    {
      set: "casserole",
      fry: true,
      holds: [
        {
          pour: "huile",
          level: 0.45,
        },
      ],
      chapters: [
        {
          step: "Second bain à 180 °C",
          line: "Deux à trois minutes, et pas une de plus.",
          sign: "dorées, elles sonnent creux",
          do: [
            {
              add: "frites*34",
              done: 0.25,
              seconds: 1.2,
            },
            {
              cook: 0.75,
              stir: 1,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Saler et servir",
          line: "Égouttées, salées aussitôt, et on fait sauter.",
          do: [
            {
              add: "frites*56",
              done: 0.72,
              seconds: 1.5,
            },
            {
              sprinkle: "sel",
              seconds: 1,
            },
            {
              stir: 1.2,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
  ],
});
