import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "potiron",
          label: "1 kg de potiron",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cassonade",
          label: "100 g de cassonade",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "crème",
          label: "25 cl de crème",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "épices",
          label: "Cannelle, gingembre",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte au potiron",
          line: "Une purée rôtie, des épices, et un centre qui tremble.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["potiron*34"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Rôtir le potiron",
          line: "En gros morceaux, à 200 °C, sans l’éplucher.",
          sign: "la lame entre comme dans du beurre",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Mixer la purée",
          line: "Raclée à la cuillère, puis mixée très finement.",
          sign: "parfaitement lisse",
          do: [
            {
              add: "potiron*34",
              done: 0.7,
              seconds: 1.4,
            },
            {
              blend: "#e08a3c",
              stir: 4,
              seconds: 3.2,
              firm: 0.5,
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
          step: "Sabler la pâte",
          line: "Le beurre froid du bout des doigts : un sable fin, puis une boule.",
          sign: "plus un morceau de beurre",
          do: [
            {
              add: ["farine*50", "sucre*10"],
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
      set: "tarte",
      tart: {
        height: 0.38,
        baked: "#cf6f28",
        level: 0.88,
        swell: 0.05,
        spots: 0.12,
        shine: 0.7,
        heart: "#dd8034",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "Étalée à 3 mm, les angles bien pressés, puis quinze minutes au froid.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Vingt minutes sous les billes, puis huit à découvert.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger l’appareil",
          line: "Œufs, cassonade et épices, puis la purée et la crème.",
          sign: "lisse, sans mousse",
          do: [
            {
              add: "œuf*3",
              seconds: 0.9,
            },
            {
              sprinkle: "épices",
              seconds: 0.8,
            },
            {
              blend: "#e8b05a",
              stir: 3,
              seconds: 1.8,
            },
            {
              pour: "crème",
              level: 0.36,
              seconds: 1.6,
              blend: "#e58a3a",
              stir: 3,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.38,
        fill: "#e58a3a",
        baked: "#cf6f28",
        level: 0.88,
        swell: 0.05,
        spots: 0.12,
        shine: 0.7,
        heart: "#dd8034",
      },
      baked: 0.8,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          title: "Dans la croûte",
          line: "Le moule déjà sur la grille du four : rien ne débordera.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.38,
          fill: "#e58a3a",
          baked: "#cf6f28",
          level: 0.88,
          swell: 0.05,
          spots: 0.12,
          shine: 0.7,
          heart: "#dd8034",
        },
        before: 0.3,
      },
      chapters: [
        {
          step: "Cuire la tarte",
          line: "Quarante à quarante-cinq minutes, à 170 °C.",
          sign: "les bords sont pris, le centre tremble",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.38,
        fill: "#e58a3a",
        baked: "#cf6f28",
        level: 0.88,
        swell: 0.05,
        spots: 0.12,
        shine: 0.7,
        heart: "#dd8034",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser prendre",
          line: "Deux heures sur une grille : le centre finit tout seul.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.38,
          fill: "#e58a3a",
          baked: "#cf6f28",
          level: 0.88,
          swell: 0.05,
          spots: 0.12,
          shine: 0.7,
          heart: "#dd8034",
        },
      },
      chapters: [
        {
          title: "À table",
          line: "Tiède ou fraîche, avec une cuillerée de crème fouettée.",
        },
      ],
    },
  ],
});
