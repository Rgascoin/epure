import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "rôti de porc",
          label: "1,2 kg de rôti",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "pomme de terre",
          label: "600 g de pommes de terre",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "tronçons de carotte",
          label: "4 carottes",
          at: [2.4, 0.85],
          note: [0.08, 0.21],
          n: 1,
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "ail",
          label: "4 gousses d’ail",
          at: [0.6, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "thym",
          label: "3 brins de thym",
          at: [1.7, -0.5],
          note: [0.05, -0.21],
        },
      ],
      chapters: [
        {
          title: "Rôti de porc",
          line: "Une belle croûte, des légumes autour, une sonde au milieu.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "rôti de porc*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Préchauffer et préparer",
          line: "Le four à 180 °C. Le rôti épongé, ficelé, salé partout.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "tronçons de carotte*18",
        cols: 6,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Préparer les légumes",
          line: "Les carottes en tronçons, les pommes de terre en deux.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "huile",
          level: 0.03,
        },
      ],
      chapters: [
        {
          step: "Dorer le rôti",
          line: "Dans le beurre mousseux, toutes les faces, dix minutes.",
          sign: "brun partout",
          do: [
            {
              add: "beurre*5",
              seconds: 0.6,
            },
            {
              add: "rôti de porc*1",
              seconds: 0.9,
            },
            {
              cook: 0.5,
              seconds: 1.8,
            },
            {
              flip: true,
            },
            {
              cook: 0.9,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["rôti de porc*1", "tronçons de carotte*14", "demi-pommes de terre*10"],
        cover: "nu",
        before: 0.3,
      },
      chapters: [
        {
          step: "Enfourner avec les légumes",
          line: "Autour du rôti, avec l’ail et le thym. Cinquante-cinq minutes.",
          sign: "les légumes dorent, le jus grésille",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "rôti de porc*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser reposer",
          line: "À 63 °C à cœur, on le sort. Quinze minutes sous l’aluminium.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "bouillon",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Déglacer le jus",
          line: "De l’eau, on gratte les sucs, on réduit de moitié.",
          do: [
            {
              cook: 0.8,
              stir: 3,
              seconds: 3.2,
              reduce: 0.55,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Trancher et servir",
          line: "La ficelle retirée, des tranches de 1 cm, le jus à part.",
          do: [
            {
              add: "tranches de rôti*3",
              seconds: 1.3,
            },
            {
              add: "tronçons de carotte*7",
              done: 0.8,
              seconds: 0.9,
            },
            {
              add: "demi-pommes de terre*3",
              done: 0.9,
              seconds: 0.9,
            },
            {
              pour: "fond de veau",
              level: 0.05,
              seconds: 1,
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
