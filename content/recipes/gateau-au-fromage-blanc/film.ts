import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "fromage blanc",
          label: "750 g de fromage blanc",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "5 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "110 g de beurre",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "210 g de sucre",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Gâteau au fromage blanc",
          line: "Un nuage alsacien, haut, léger, à peine citronné.",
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
              add: ["farine*50", "sucre*12"],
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
        height: 0.62,
        baked: "#e9b45c",
        level: 0.92,
        swell: 0.22,
        spots: 0.35,
        shine: 0.2,
        heart: "#fdf4dc",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "À 3 mm, le bord monté à 5 cm, l’angle bien appuyé.",
        },
        {
          act: "lester",
          step: "Précuire le fond",
          line: "Quinze minutes sous les billes. À peine blond.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger l’appareil",
          line: "Fromage blanc égoutté, jaunes, sucre, fécule, crème et zeste.",
          sign: "lisse",
          do: [
            {
              pour: "fromage blanc",
              level: 0.24,
              seconds: 1.4,
            },
            {
              add: "œuf*4",
              seconds: 0.8,
            },
            {
              add: ["sucre*20", "fécule*14"],
              seconds: 0.9,
            },
            {
              blend: "#fdf1cc",
              stir: 4,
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
          step: "Monter les blancs",
          line: "Le reste du sucre en deux fois.",
          sign: "un bec souple et brillant",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.14,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#fffdf7",
              stir: 6,
              seconds: 3,
              firm: 0.95,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#fdf1cc",
      holds: [
        {
          pour: "crème",
          level: 0.24,
        },
      ],
      chapters: [
        {
          step: "Incorporer les blancs",
          line: "Un tiers au fouet, le reste en soulevant à la maryse.",
          do: [
            {
              add: "blancs en neige*7",
              seconds: 1.1,
            },
            {
              blend: "#fdf6e2",
              stir: 3,
              seconds: 2.8,
              firm: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fdf6e2",
          baked: "#e9b45c",
          level: 0.92,
          swell: 0.22,
          spots: 0.35,
          shine: 0.2,
          heart: "#fdf4dc",
        },
      },
      chapters: [
        {
          step: "Cuire doucement",
          line: "Soixante-dix minutes à 160 °C, sans ouvrir la porte.",
          sign: "il dépasse du moule, doré, à peine tremblant",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.62,
        fill: "#fdf6e2",
        baked: "#e9b45c",
        level: 0.92,
        swell: 0.05,
        spots: 0.35,
        shine: 0.2,
        heart: "#fdf4dc",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Refroidir porte entrouverte",
          line: "Une heure dans le four éteint. Il redescend sans craquer.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fdf6e2",
          baked: "#e9b45c",
          level: 0.92,
          swell: 0.05,
          spots: 0.35,
          shine: 0.2,
          heart: "#fdf4dc",
        },
        before: 1,
      },
      chapters: [
        {
          step: "Laisser prendre une nuit",
          line: "Au réfrigérateur, huit heures au moins.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fdf6e2",
          baked: "#e9b45c",
          level: 0.92,
          swell: 0.05,
          spots: 0.35,
          shine: 0.2,
          heart: "#fdf4dc",
        },
      },
      chapters: [
        {
          title: "À table",
          line: "Bien froid, au couteau mouillé.",
        },
      ],
    },
  ],
});
