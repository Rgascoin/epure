import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "spaghetti",
          label: "400 g de linguine",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "basilic",
          label: "60 g de basilic",
          at: [0.3, 0.85],
          note: [0, 0.22],
          size: 1.15,
          tall: [0, 0.3],
        },
        {
          food: "pignons",
          label: "30 g de pignons",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "10 cl d’huile d’olive",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "parmesan",
          label: "70 g de parmesan",
          at: [0.3, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "ail",
          label: "½ gousse d’ail",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pâtes au pesto",
          line: "Un pesto à cru, détendu à l’eau des pâtes. Jamais sur le feu.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les pignons",
          line: "À sec, deux à trois minutes, en remuant sans arrêt.",
          sign: "blonds, une odeur de noisette",
          do: [
            {
              add: "pignons*90",
              seconds: 1.5,
            },
            {
              cook: 0.95,
              stir: 2.6,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "mixeur",
      chapters: [
        {
          step: "Mixer par à-coups",
          line: "Pignons, ail, huile, puis les feuilles. Le fromage à la cuillère.",
          sign: "vert vif, encore un peu grossier",
          do: [
            {
              add: ["basilic*40", "pignons*24", "ail*4"],
              seconds: 1.5,
            },
            {
              pour: "huile",
              level: 0.12,
              seconds: 1.7,
            },
            {
              blend: "#729f3e",
              stir: 4,
              seconds: 3.8,
              firm: 0.4,
            },
            {
              add: "parmesan*26",
              seconds: 1,
            },
            {
              blend: "#6f9b3c",
              stir: 1.6,
              seconds: 2,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.58,
        },
      ],
      chapters: [
        {
          step: "Cuire al dente",
          line: "Une minute de moins que sur le paquet.",
          sign: "une légère résistance",
          do: [
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              add: "spaghetti*44",
              seconds: 1.5,
            },
            {
              cook: 0.7,
              stir: 1.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#6f9b3c",
      holds: [
        {
          pour: "pesto",
          level: 0.14,
        },
      ],
      chapters: [
        {
          step: "Garder l’eau de cuisson",
          line: "Une petite louche dans le pesto, pour le délayer.",
          sign: "il devient crémeux",
          do: [
            {
              pour: "eau de cuisson",
              level: 0.05,
              seconds: 1.8,
            },
            {
              blend: "#86ad52",
              stir: 2.4,
              seconds: 2.8,
              firm: 0.2,
            },
          ],
        },
        {
          step: "Mélanger hors du feu",
          line: "Les pâtes aussitôt, et encore un peu d’eau si elles collent.",
          sign: "chaque brin est enrobé",
          do: [
            {
              add: "spaghetti*44",
              seconds: 1.6,
              done: 1,
            },
            {
              coat: "#c3cf74",
              stir: 2.6,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#86ad52",
      chapters: [
        {
          title: "À table",
          line: "Tout de suite, avec les copeaux de parmesan.",
          seconds: 7.6,
          do: [
            {
              pour: "pesto",
              level: 0.12,
              seconds: 1.4,
            },
            {
              add: "spaghetti au pesto*36",
              seconds: 1.5,
            },
            {
              add: ["parmesan*26", "pignons*16", "basilic*8"],
              seconds: 1.1,
            },
          ],
        },
      ],
    },
  ],
});
