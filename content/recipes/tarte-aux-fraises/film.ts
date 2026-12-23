import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "fraises",
          label: "500 g de fraises",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "1 œuf et 4 jaunes",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "40 cl de lait",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "120 g de beurre",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte aux fraises",
          line: "Une pâte sablée, une crème pâtissière, et des fraises mûres.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler la pâte",
          line: "Le beurre froid du bout des doigts : un sable fin, puis une boule.",
          sign: "plus un morceau de beurre",
          do: [
            {
              add: ["farine*50", "sucre glace*14"],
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
      chapters: [
        {
          step: "Chauffer le lait",
          line: "Avec les graines et la gousse, jusqu’au frémissement.",
          do: [
            {
              pour: "lait",
              level: 0.4,
              seconds: 1.3,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter les jaunes",
          line: "Le sucre, la fécule, puis le lait chaud en filet.",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#f8df8e",
              stir: 3,
              seconds: 1.8,
            },
            {
              pour: "lait",
              level: 0.36,
              seconds: 1.6,
              blend: "#fae6ae",
              stir: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#fae3a0",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.4,
        },
      ],
      chapters: [
        {
          step: "Cuire la crème",
          line: "Au fouet, sans arrêt, une minute de gros bouillon.",
          sign: "elle épaissit d’un coup",
          do: [
            {
              cook: 0.6,
              stir: 6,
              seconds: 3.6,
              firm: 0.55,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        baked: "#fae3a0",
        level: 0.8,
        swell: 0,
        shine: 0.6,
        heart: "#fae3a0",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "À 3 mm, bien appuyée dans les angles, puis au congélateur.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          baked: "#fae3a0",
          level: 0.8,
          swell: 0,
          shine: 0.6,
          heart: "#fae3a0",
        },
        weights: true,
      },
      chapters: [
        {
          step: "Cuire à blanc",
          line: "Vingt minutes sous les billes, puis dix à découvert.",
          sign: "blond doré",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#fae3a0",
        baked: "#fae3a0",
        level: 0.8,
        swell: 0,
        shine: 0.6,
        heart: "#fae3a0",
      },
      baked: 0.9,
      chapters: [
        {
          act: "tartiner",
          step: "Garnir la tarte",
          line: "La crème bien froide, lissée au fouet, puis étalée.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#fae3a0",
        baked: "#fae3a0",
        level: 0.8,
        swell: 0,
        shine: 0.6,
        heart: "#fae3a0",
        pieces: "fraises*40",
        pattern: "couronnes",
        gap: 0.33,
      },
      baked: 0.9,
      chapters: [
        {
          act: "ranger",
          title: "Les fraises",
          line: "Équeutées, coupées, serrées en cercles depuis le bord.",
        },
        {
          act: "napper",
          step: "Napper, si vous voulez",
          line: "Une gelée de groseille tiède, au pinceau. Et on sert sans attendre.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          fill: "#fae3a0",
          baked: "#fae3a0",
          level: 0.8,
          swell: 0,
          shine: 0.6,
          heart: "#fae3a0",
          pieces: "fraises*40",
          pattern: "couronnes",
          gap: 0.33,
        },
      },
      chapters: [
        {
          title: "À table",
          line: "Le jour même : la pâte craque encore.",
        },
      ],
    },
  ],
});
