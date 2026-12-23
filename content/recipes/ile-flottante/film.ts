import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "œuf",
          label: "6 œufs",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 6,
          tall: [-0.08, 0.205],
        },
        {
          food: "sucre",
          label: "240 g de sucre",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "75 cl de lait",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "amandes effilées",
          label: "20 g d’amandes effilées",
          at: [1.1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Île flottante",
          line: "Une crème anglaise bien froide, des blancs, un fil de caramel.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser la vanille",
          line: "Le lait frémit, puis quinze minutes à couvert, hors du feu.",
          do: [
            {
              pour: "lait",
              level: 0.45,
              seconds: 1.6,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les jaunes",
          line: "Avec le sucre, juste assez pour pâlir. Puis le lait chaud.",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#f7dc88",
              stir: 3,
              seconds: 2,
            },
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.8,
              blend: "#fae6ae",
              stir: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#fae6ae",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.45,
        },
      ],
      chapters: [
        {
          step: "Cuire à la nappe",
          line: "À feu doux, des huit à la spatule. Jamais d’ébullition.",
          sign: "83 °C, le doigt laisse un trait",
          do: [
            {
              cook: 0.5,
              stir: 5,
              seconds: 4,
              blend: "#fae3a0",
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#fae3a0",
      chapters: [
        {
          step: "Refroidir rapidement",
          line: "Sur de la glace d’abord, puis deux heures au frais, filmée.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Le sucre en trois fois, dès qu’ils moussent.",
          sign: "un bec lisse et brillant",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.14,
              seconds: 1.1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#fffdf7",
              stir: 6,
              seconds: 3.6,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "eau",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Pocher les îles",
          line: "L’eau frémit à peine. Deux minutes de chaque côté.",
          sign: "fermes au toucher",
          do: [
            {
              add: "îles*5",
              seconds: 1.4,
            },
            {
              cook: 0.2,
              seconds: 1.6,
            },
            {
              flip: true,
            },
            {
              cook: 0.3,
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "sirop",
          level: 0.13,
        },
      ],
      chapters: [
        {
          step: "Cuire le caramel",
          line: "Sucre et eau, sans remuer, cinq à sept minutes.",
          sign: "ambré",
          do: [
            {
              add: "sucre*50",
              seconds: 1.2,
            },
            {
              cook: 0.8,
              seconds: 1.4,
              blend: "#e2a640",
            },
            {
              cook: 1,
              seconds: 2.2,
              blend: "#b0591c",
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Dresser",
          line: "La crème froide, une île, le caramel en fils et les amandes.",
          do: [
            {
              pour: "crème anglaise",
              level: 0.4,
              seconds: 1.6,
            },
            {
              add: "îles*1",
              seconds: 1,
            },
            {
              pour: "caramel",
              level: 0.42,
              swirl: true,
              seconds: 1.6,
            },
            {
              add: "amandes effilées*12",
              seconds: 0.9,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
  ],
});
