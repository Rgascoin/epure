import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "comté",
          label: "60 g de comté",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "75 g de farine",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "6 cl de lait",
          at: [-0.4, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Gougères au comté",
          line: "Une pâte à choux, du comté, et une porte qu’on n’ouvre pas.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Faire bouillir le liquide",
          line: "Eau, lait, beurre en dés, à feu moyen.",
          do: [
            {
              pour: "lait",
              level: 0.14,
              seconds: 1,
            },
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              cook: 0.6,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Ajouter la farine",
          line: "D’un coup, hors du feu, à la spatule. Puis deux minutes sur le feu.",
          sign: "elle se détache en boule",
          do: [
            {
              add: "farine*44",
              seconds: 1,
            },
            {
              blend: "#f6e2a8",
              stir: 4,
              seconds: 3,
              firm: 0.9,
              cook: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a8",
      holds: [
        {
          pour: "œufs battus",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Incorporer les œufs",
          line: "En quatre fois, énergiquement, jusqu’à ce que tout soit absorbé.",
          sign: "elle retombe en ruban épais",
          do: [
            {
              pour: "œufs battus",
              level: 0.28,
              seconds: 1.5,
            },
            {
              stir: 4,
              firm: 0.8,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Ajouter le fromage",
          line: "Le comté râpé, le poivre, la muscade.",
          do: [
            {
              add: "comté*50",
              seconds: 1.1,
            },
            {
              sprinkle: "poivre",
              seconds: 0.7,
            },
            {
              stir: 2,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gougères*20",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Dresser les gougères",
          line: "Des boules de 3 cm, bien espacées.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gougères*20",
        cols: 5,
        on: "plaque",
        top: "comté*5",
        topReach: 0.12,
        crest: 0.27,
      },
      cold: true,
      chapters: [
        {
          act: "parsemer",
          title: "Un peu de comté",
          line: "Un pinceau de lait, puis une pincée de comté sur chacune.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "gougères*20",
          cols: 5,
          on: "plaque",
          top: "comté*5",
          topReach: 0.12,
          crest: 0.27,
        },
      },
      chapters: [
        {
          step: "Cuire sans ouvrir",
          line: "Vingt-deux à vingt-cinq minutes, à 200 °C.",
          sign: "gonflées, bien dorées",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gougères*20",
        cols: 5,
        on: "grille",
        top: "comté*5",
        topReach: 0.12,
        crest: 0.27,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Sécher dans le four",
          line: "Cinq minutes porte entrouverte, et on les sert tièdes.",
        },
      ],
    },
  ],
});
