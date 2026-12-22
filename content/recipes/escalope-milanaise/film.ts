import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "escalopes de veau",
          label: "4 escalopes de veau",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "chapelure",
          label: "120 g de chapelure",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "15 cl d’huile",
          at: [-2.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "farine",
          label: "50 g de farine",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "parmesan",
          label: "30 g de parmesan",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Escalope milanaise",
          line: "Farine, œuf, chapelure. Dans cet ordre, et une seule fois.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "escalopes de veau*4",
        cols: 2,
        on: "planche",
        turn: 0.2,
      },
      chapters: [
        {
          act: "deposer",
          step: "Aplatir les escalopes",
          line: "Entre deux papiers, du centre vers les bords.",
          sign: "4 à 5 mm partout",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer trois assiettes",
          line: "La farine, les œufs battus, puis chapelure et parmesan mêlés.",
          do: [
            {
              add: "œuf*2",
              seconds: 0.9,
            },
            {
              pour: "eau",
              level: 0.08,
              seconds: 0.8,
            },
            {
              blend: "#f3c14a",
              stir: 4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "escalopes panées*4",
        cols: 2,
        on: "planche",
        turn: 0.2,
      },
      chapters: [
        {
          act: "deposer",
          step: "Paner les escalopes",
          line: "On farine, on trempe, on appuie dans la chapelure.",
          sign: "plus un trou dans la panure",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Chauffer la matière grasse",
          line: "Moitié huile, moitié beurre, sur feu moyen.",
          sign: "une pincée de chapelure grésille",
          do: [
            {
              pour: "huile",
              level: 0.09,
              seconds: 1.2,
            },
            {
              add: "beurre*6",
              seconds: 0.8,
            },
            {
              cook: 0.1,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "huile",
          level: 0.09,
        },
      ],
      chapters: [
        {
          step: "Dorer la première face",
          line: "Deux à la fois, et on n’y touche plus.",
          sign: "le gras bouillonne tout autour",
          do: [
            {
              add: "escalopes panées*2",
              seconds: 1.1,
            },
            {
              cook: 0.6,
              seconds: 3,
            },
          ],
        },
        {
          step: "Retourner et égoutter",
          line: "Deux minutes sur l’autre face, puis sur une grille.",
          do: [
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir avec le citron",
          line: "Tout de suite, pendant que la croûte chante encore.",
          do: [
            {
              add: "escalopes panées*2",
              done: 0.72,
              seconds: 1.3,
            },
            {
              add: "citron*4",
              seconds: 0.9,
            },
            {
              add: "roquette*16",
              seconds: 0.9,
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
