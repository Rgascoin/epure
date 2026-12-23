import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "180 g de farine",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 jaunes d’œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "140 g de beurre demi-sel",
          at: [2, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "125 g de sucre",
          at: [0.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Sablés bretons",
          line: "Du beurre demi-sel, trois jaunes, et une fourchette.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Blanchir les jaunes",
          line: "Avec le sucre, au fouet.",
          sign: "un ruban qui s’efface lentement",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1,
            },
            {
              add: "sucre*26",
              seconds: 0.8,
            },
            {
              blend: "#fbe8a6",
              stir: 5,
              seconds: 3,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#fbe8a6",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.16,
        },
      ],
      chapters: [
        {
          step: "Ajouter le beurre",
          line: "En pommade, jusqu’à une crème sans morceaux.",
          do: [
            {
              add: "beurre*14",
              seconds: 0.9,
            },
            {
              blend: "#f8e29a",
              stir: 3,
              seconds: 2.4,
              firm: 0.6,
            },
          ],
        },
        {
          step: "Incorporer la farine",
          line: "Tamisée avec la levure, à la spatule, sans insister.",
          sign: "souple, un peu collante",
          do: [
            {
              add: "farine*40",
              seconds: 1,
            },
            {
              blend: "#f3d892",
              stir: 3,
              seconds: 2.4,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f3d892",
      shape: "rectangle",
      chapters: [
        {
          act: "abaisser",
          step: "Étaler et refroidir",
          line: "Entre deux papiers, à 8 mm. Puis deux heures au froid, bien à plat.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "sablés bretons*12",
        cols: 4,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Découper",
          line: "Des disques nets, chacun dans son cercle beurré.",
        },
        {
          act: "lustrer",
          step: "Dorer et rayer",
          line: "Du jaune au pinceau, puis les dents de la fourchette.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "sablés bretons*12",
          cols: 4,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire",
          line: "Dix-huit à vingt minutes, à 180 °C.",
          sign: "doré foncé et brillant",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "sablés bretons*12",
        cols: 4,
        on: "grille",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Démouler et refroidir",
          line: "Cinq minutes, on ôte les cercles, puis trente sur une grille.",
        },
      ],
    },
  ],
});
