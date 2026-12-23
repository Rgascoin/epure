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
          food: "beurre",
          label: "125 g de beurre",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "cassonade",
          label: "100 g de sucre roux",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "épices",
          label: "Cannelle et gingembre",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "œuf",
          label: "1 œuf",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre glace",
          label: "100 g de sucre glace",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Sablés de Noël à la cannelle",
          line: "Une pâte aux épices, des étoiles, un trait de sucre.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Crémer le beurre",
          line: "Mou, avec le sucre roux et le sel.",
          sign: "lisse, sans morceaux",
          do: [
            {
              add: "beurre*16",
              seconds: 1,
            },
            {
              add: "cassonade*26",
              seconds: 0.9,
            },
            {
              blend: "#ecc98a",
              stir: 4,
              seconds: 2.8,
              firm: 0.7,
            },
          ],
        },
        {
          step: "Ajouter l’œuf et la farine",
          line: "Les épices avec la farine. Et on s’arrête dès qu’elle se rassemble.",
          do: [
            {
              add: "œuf*1",
              seconds: 0.6,
            },
            {
              add: ["farine*40", "épices*10"],
              seconds: 1.1,
            },
            {
              blend: "#dcb27c",
              stir: 3,
              seconds: 2.6,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#dcb27c",
      shape: "rectangle",
      chapters: [
        {
          act: "abaisser",
          step: "Étaler puis refroidir",
          line: "Entre deux papiers, à 4 mm, puis une heure au froid.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "sablés*20",
        cols: 5,
        on: "plaque",
        turn: 0.4,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Découper",
          line: "Les formes bien serrées, et quinze minutes encore au froid.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "sablés*20",
          cols: 5,
          on: "plaque",
          turn: 0.4,
        },
      },
      chapters: [
        {
          step: "Cuire",
          line: "Dix à douze minutes, à 170 °C.",
          sign: "les bords foncent à peine",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "sablés*20",
        cols: 5,
        on: "grille",
        turn: 0.4,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Refroidir sur grille",
          line: "Vingt minutes : tièdes, ils feraient fondre le glaçage.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "sablés glacés*20",
        cols: 5,
        on: "grille",
        turn: 0.4,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Glacer",
          line: "Sucre glace et citron, en couche fine. Une heure pour sécher.",
        },
      ],
    },
  ],
});
