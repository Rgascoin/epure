import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poires",
          label: "4 poires",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "poudre d’amandes",
          label: "125 g de poudre d’amande",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [2, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "200 g de beurre",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre",
          label: "250 g de sucre",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte Bourdaloue",
          line: "Des poires pochées, une crème d’amande qui gonfle autour.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la pâte",
          line: "Beurre mou et sucre glace, puis l’amande, l’œuf et la farine.",
          sign: "souple, sans pétrir",
          do: [
            {
              add: ["farine*50", "poudre d’amandes*14"],
              seconds: 1.2,
            },
            {
              add: "beurre*18",
              seconds: 1,
            },
            {
              blend: "#f4e4bb",
              stir: 4,
              seconds: 3,
              firm: 0.9,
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
          pour: "sirop",
          level: 0.55,
        },
      ],
      chapters: [
        {
          step: "Pocher les poires",
          line: "À frémissement, douze à vingt minutes selon leur maturité.",
          sign: "la pointe d’un couteau entre",
          do: [
            {
              add: "demi-poires*8",
              seconds: 1.4,
            },
            {
              cook: 0.4,
              seconds: 3,
            },
          ],
        },
        {
          step: "Refroidir dans le sirop",
          line: "Hors du feu, trente minutes au moins.",
          do: [
            {
              off: true,
              seconds: 1.6,
            },
            {
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.34,
        baked: "#dca654",
        level: 0.72,
        swell: 0.1,
        spots: 0.35,
        shine: 0.3,
        heart: "#efd193",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "Étalée à 3 mm, les angles bien appuyés, puis au froid.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Quinze minutes sous les billes, puis cinq à découvert.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Faire la crème d’amande",
          line: "Beurre et sucre, la poudre, puis les œufs. Sans faire mousser.",
          do: [
            {
              add: ["beurre*12", "sucre*24"],
              seconds: 1,
            },
            {
              add: "poudre d’amandes*40",
              seconds: 0.9,
            },
            {
              add: "œuf*2",
              seconds: 0.8,
            },
            {
              blend: "#f3d99c",
              stir: 3,
              seconds: 2.6,
              firm: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.34,
        fill: "#f3d99c",
        baked: "#dca654",
        level: 0.72,
        swell: 0.1,
        spots: 0.35,
        shine: 0.3,
        heart: "#efd193",
      },
      baked: 0.6,
      cooked: 0,
      chapters: [
        {
          act: "tartiner",
          step: "Garnir la tarte",
          line: "La crème bien étalée, puis les demi-poires en étoile.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.34,
        fill: "#f3d99c",
        baked: "#dca654",
        level: 0.72,
        swell: 0.1,
        spots: 0.35,
        shine: 0.3,
        heart: "#efd193",
        pieces: "demi-poires*8",
        pattern: "éventails",
      },
      baked: 0.6,
      cooked: 0,
      chapters: [
        {
          act: "ranger",
          title: "Les poires",
          line: "La pointe vers le centre, enfoncées à peine dans la crème.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.34,
          fill: "#f3d99c",
          baked: "#dca654",
          level: 0.72,
          swell: 0.1,
          spots: 0.35,
          shine: 0.3,
          heart: "#efd193",
          pieces: "demi-poires*8",
          pattern: "éventails",
        },
        before: 0.3,
      },
      chapters: [
        {
          step: "Cuire la tarte",
          line: "À 170 °C, trente-cinq à quarante minutes.",
          sign: "gonflée et dorée autour des poires",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.34,
          fill: "#f3d99c",
          baked: "#dca654",
          level: 0.72,
          swell: 0.1,
          spots: 0.35,
          shine: 0.3,
          heart: "#efd193",
          pieces: "demi-poires*8",
          pattern: "éventails",
        },
      },
      chapters: [
        {
          step: "Laisser refroidir",
          line: "Trente minutes dans le moule, puis sur une grille.",
        },
        {
          title: "À table",
          line: "Tiède ou à température ambiante.",
        },
      ],
    },
  ],
});
