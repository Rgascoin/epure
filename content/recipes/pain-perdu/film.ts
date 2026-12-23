import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "tranches de pain",
          label: "8 tranches de pain rassis",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "30 cl de lait",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "60 g de sucre",
          at: [1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pain perdu",
          line: "Le pain d’hier, des œufs, du lait, du beurre qui mousse.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Battre le mélange",
          line: "Œufs, sucre, vanille et sel. Puis le lait.",
          do: [
            {
              add: "œuf*3",
              seconds: 0.9,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#f3cf72",
              stir: 3,
              seconds: 1.8,
            },
            {
              pour: "lait",
              level: 0.3,
              seconds: 1.5,
              blend: "#f8e6ae",
              stir: 2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "tranches de pain*6",
        cols: 3,
        on: "planche",
      },
      chapters: [
        {
          act: "deposer",
          step: "Couper le pain",
          line: "En tranches de 2 cm, en biais si c’est une baguette.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f8e6ae",
      holds: [
        {
          pour: "œufs battus",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Tremper les tranches",
          line: "Deux par deux, 20 à 40 secondes par face.",
          sign: "imbibées, mais elles se tiennent",
          do: [
            {
              add: "tranches de pain*2",
              seconds: 1.1,
            },
            {
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Chauffer le beurre",
          line: "À feu moyen, jusqu’à ce qu’il mousse.",
          sign: "la mousse retombe à peine",
          do: [
            {
              add: "beurre*6",
              seconds: 0.8,
            },
            {
              cook: 0.15,
              seconds: 3,
            },
          ],
        },
        {
          step: "Dorer la première face",
          line: "Sans les serrer, et sans y toucher.",
          sign: "le dessous est bien doré",
          do: [
            {
              add: "tranches de pain*3",
              seconds: 1,
            },
            {
              cook: 0.55,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Caraméliser l’autre face",
          line: "Un voile de sucre avant de retourner : il caramélise.",
          do: [
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir",
          line: "Aussitôt, tiède, avec un voile de sucre glace.",
          do: [
            {
              add: "tranches de pain*3",
              done: 0.75,
              seconds: 1.2,
            },
            {
              sprinkle: "sucre",
              seconds: 1,
            },
            {
              add: "framboises*8",
              seconds: 0.8,
            },
            {
              seconds: 1.8,
            },
          ],
        },
      ],
    },
  ],
});
