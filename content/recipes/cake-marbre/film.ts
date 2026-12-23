import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "250 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "200 g de beurre",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "lait",
          label: "9 cl de lait",
          at: [0.4, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "cacao",
          label: "25 g de cacao",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Cake marbré",
          line: "Une seule pâte, deux couleurs, et un tour de couteau.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Crémer beurre et sucre",
          line: "Trois à quatre minutes au batteur.",
          sign: "presque blanc, bien gonflé",
          do: [
            {
              add: "beurre*18",
              seconds: 1,
            },
            {
              add: "sucre*26",
              seconds: 0.8,
            },
            {
              blend: "#fbf0c8",
              stir: 6,
              seconds: 3,
              firm: 0.8,
            },
          ],
        },
        {
          step: "Ajouter les œufs",
          line: "Un par un, trente secondes entre chaque.",
          do: [
            {
              add: "œuf*4",
              seconds: 1.4,
            },
            {
              blend: "#f9e29a",
              stir: 4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f9e29a",
      holds: [
        {
          pour: "œufs battus",
          level: 0.25,
        },
      ],
      chapters: [
        {
          step: "Incorporer la farine",
          line: "Tamisée, en deux fois, avec un peu de lait.",
          sign: "lisse, et on arrête",
          do: [
            {
              add: "farine*40",
              seconds: 1,
            },
            {
              pour: "lait",
              level: 0.32,
              seconds: 1,
            },
            {
              blend: "#f6e2a6",
              stir: 3,
              seconds: 2.4,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a6",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.18,
        },
      ],
      chapters: [
        {
          step: "Partager la pâte",
          line: "Vanille dans une moitié, cacao et lait dans l’autre.",
          do: [
            {
              add: "cacao*24",
              seconds: 1,
            },
            {
              blend: "#6a4228",
              stir: 4,
              seconds: 3,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents: {
        cover: "cake",
        colour: "#f3dc9e",
        marbled: "#6a4228",
      },
      chapters: [
        {
          step: "Marbrer au couteau",
          line: "En cuillerées alternées, puis un seul zigzag avec la lame.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "cake",
        colour: "#f3dc9e",
        marbled: "#6a4228",
      },
      chapters: [
        {
          step: "Cuire",
          line: "Cinquante à cinquante-cinq minutes, à 170 °C.",
          sign: "bien gonflé, la lame ressort sèche",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "cake",
        colour: "#f3dc9e",
        marbled: "#6a4228",
      },
      chapters: [
        {
          step: "Laisser refroidir",
          line: "Dix minutes dans le moule, puis une heure sur une grille.",
        },
        {
          title: "À table",
          line: "En tranches, à la lame longue. Aucune ne ressemble à l’autre.",
        },
      ],
    },
  ],
});
