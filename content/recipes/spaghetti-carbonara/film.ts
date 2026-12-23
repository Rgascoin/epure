import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "spaghetti",
          label: "400 g de spaghetti",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "lardons",
          label: "150 g de guanciale",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "1 œuf et 4 jaunes",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.205],
        },
        {
          food: "parmesan",
          label: "100 g de pecorino et parmesan",
          at: [-0.4, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "poivre",
          label: "2 c. à café de poivre",
          at: [1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Spaghetti alla carbonara",
          line: "Des œufs, du pecorino, du guanciale. Et zéro crème.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer la crème d’œufs",
          line: "Jaunes, œuf entier, pecorino, parmesan et beaucoup de poivre.",
          sign: "une pâte épaisse",
          do: [
            {
              add: "œuf*4",
              seconds: 0.9,
            },
            {
              add: "parmesan*36",
              seconds: 1,
            },
            {
              sprinkle: "poivre",
              seconds: 0.8,
            },
            {
              blend: "#f3cf6a",
              stir: 4,
              seconds: 2.6,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre le guanciale",
          line: "Poêle froide au départ, sans matière grasse. Huit à dix minutes.",
          sign: "le gras est fondu, les bords croustillent",
          do: [
            {
              add: "lardons*40",
              seconds: 1.2,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire les pâtes",
          line: "Deux minutes de moins que le paquet. Elles finiront à la poêle.",
          do: [
            {
              add: "spaghetti*60",
              seconds: 1.4,
            },
            {
              cook: 0.7,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "lardons*30",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Enrober les pâtes",
          line: "Une minute à feu moyen, avec un peu d’eau de cuisson.",
          do: [
            {
              add: "spaghetti*60",
              done: 0.8,
              seconds: 1.4,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f3cf6a",
      holds: [
        {
          pour: "œufs battus",
          level: 0.09,
        },
        {
          add: "spaghetti*70",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Émulsionner hors du feu",
          line: "La crème d’œufs détendue, et on remue vivement. Pas de feu.",
          sign: "une sauce crémeuse, sans grumeau",
          do: [
            {
              pour: "eau de cuisson",
              level: 0.1,
              seconds: 0.9,
              blend: "#f5d880",
            },
            {
              stir: 5,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir aussitôt",
          line: "Du pecorino, du poivre, et le guanciale gardé croustillant.",
          do: [
            {
              add: "spaghetti*56",
              done: 0.8,
              seconds: 1.3,
            },
            {
              add: "lardons*14",
              done: 0.9,
              seconds: 0.8,
            },
            {
              add: "parmesan*18",
              seconds: 0.8,
            },
            {
              sprinkle: "poivre",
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
