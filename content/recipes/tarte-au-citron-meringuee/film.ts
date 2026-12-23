import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "citron",
          label: "4 citrons",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "6 œufs",
          at: [0.4, 0.85],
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
          food: "sucre",
          label: "260 g de sucre",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "190 g de beurre",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "fécule",
          label: "15 g de fécule",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte au citron meringuée",
          line: "Une pâte sablée, une crème vive, une meringue brûlée.",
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
      set: "tarte",
      tart: {
        baked: "#f8d84a",
        level: 0.82,
        swell: 0,
        shine: 0.85,
        heart: "#f8d650",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "Étalée à 3 mm, bien appuyée dans les angles, puis au froid.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Vingt minutes sous les billes, puis dix à découvert.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#f9e27a",
      holds: [
        {
          pour: "œufs battus",
          level: 0.26,
        },
      ],
      chapters: [
        {
          step: "Cuire la crème",
          line: "Jus, zestes, œufs et sucre, sans cesser de fouetter.",
          sign: "elle nappe, une bulle éclate",
          do: [
            {
              cook: 0.6,
              stir: 6,
              seconds: 3.8,
              firm: 0.45,
            },
          ],
        },
        {
          step: "Incorporer le beurre",
          line: "Hors du feu, en dés, jusqu’à ce qu’elle brille.",
          do: [
            {
              add: "beurre*12",
              seconds: 0.9,
            },
            {
              stir: 3,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#f8d84a",
        baked: "#f8d84a",
        level: 0.82,
        swell: 0,
        shine: 0.85,
        heart: "#f8d650",
      },
      baked: 0.9,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          step: "Garnir et laisser prendre",
          line: "Encore chaude, bien lissée, puis deux heures au frais.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter la meringue",
          line: "Chauffée au bain-marie, puis battue à pleine vitesse.",
          sign: "épaisse, très brillante",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.16,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#fffdf8",
              stir: 7,
              seconds: 3.6,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#f8d84a",
        baked: "#f8d84a",
        level: 0.82,
        swell: 0,
        shine: 0.85,
        heart: "#f8d650",
        pieces: "meringue*40",
        pattern: "couronnes",
        gap: 0.44,
      },
      baked: 0.9,
      cooked: 0,
      chapters: [
        {
          act: "meringuer",
          step: "Meringuer et dorer",
          line: "En petites pointes, puis le chalumeau, en cercles.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          fill: "#f8d84a",
          baked: "#f8d84a",
          level: 0.82,
          swell: 0,
          shine: 0.85,
          heart: "#f8d650",
          pieces: "meringue*40",
          pattern: "couronnes",
          gap: 0.44,
        },
      },
      chapters: [
        {
          title: "À table",
          line: "Froide, le jour même, tant que la meringue craque.",
        },
      ],
    },
  ],
});
