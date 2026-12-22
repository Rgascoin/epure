import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "flocons d’avoine",
          label: "80 g de flocons d’avoine",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 0.8,
          tall: [-0.08, 0.205],
        },
        {
          food: "framboises",
          label: "100 g de framboises",
          at: [0.3, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "amandes effilées",
          label: "20 g d’amandes",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          size: 0.8,
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "40 cl de lait",
          at: [-1.4, -1],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "miel",
          label: "2 c. à soupe de miel",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Porridge",
          line: "Du lait, des flocons, neuf minutes. Le reste, c’est la garniture.",
        },
      ],
    },
    {
      set: "casserole",
      colour: "#fbf3de",
      chapters: [
        {
          step: "Tout mettre à froid",
          line: "Flocons, lait et sel, dans la casserole froide.",
          do: [
            {
              add: "flocons d’avoine*120",
              seconds: 1.7,
            },
            {
              pour: "lait",
              level: 0.38,
              seconds: 2.4,
            },
            {
              stir: 1.2,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Porter à frémissement",
          line: "Quatre minutes à feu moyen, en remuant parfois.",
          sign: "de petites bulles au bord",
          do: [
            {
              cook: 0.5,
              stir: 1.2,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#f3e4c0",
      chunky: true,
      holds: [
        {
          pour: "lait",
          level: 0.38,
        },
        {
          add: "flocons d’avoine*190",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire en remuant",
          line: "Cinq minutes à feu doux, en raclant bien le fond.",
          sign: "la trace se referme lentement",
          do: [
            {
              cook: 0.6,
              reduce: 0.9,
              stir: 3,
              seconds: 4.8,
            },
          ],
        },
        {
          step: "Laisser reposer",
          line: "Une minute à couvert, hors du feu : il devient crémeux.",
          do: [
            {
              off: true,
            },
            {
              cook: 0.6,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#f3e4c0",
      chunky: true,
      holds: [
        {
          pour: "lait",
          level: 0.44,
        },
        {
          add: "flocons d’avoine*40",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Garnir et servir",
          line: "Le miel, les framboises, les amandes. Tout de suite : il épaissit.",
          do: [
            {
              pour: "miel",
              level: 0.47,
              seconds: 2,
              swirl: true,
            },
            {
              add: "framboises*11",
              seconds: 1.3,
            },
            {
              add: "amandes effilées*16",
              seconds: 1,
            },
          ],
          seconds: 7.4,
        },
      ],
    },
  ],
});
