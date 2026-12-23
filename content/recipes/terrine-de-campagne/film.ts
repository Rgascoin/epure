import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poitrine de porc",
          label: "900 g d’échine et de gorge",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "chair à saucisse",
          label: "300 g de foies de volaille",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "1 œuf",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "échalote",
          label: "2 échalotes",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "cognac",
          label: "4 cl de cognac",
          at: [0.2, -0.5],
          note: [0.14, -0.16],
        },
        {
          food: "thym",
          label: "2 brins de thym",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Terrine de campagne",
          line: "Du porc, du foie, du cognac, et deux jours de patience.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre les échalotes",
          line: "À feu doux dans le beurre, cinq minutes.",
          sign: "translucides, sans couleur",
          do: [
            {
              add: "beurre*5",
              seconds: 0.7,
            },
            {
              add: ["échalote*30", "ail*8"],
              seconds: 1.1,
            },
            {
              cook: 0.35,
              stir: 3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Hacher les viandes",
          line: "À la grille de 8 mm, en alternant gras et maigre.",
          do: [
            {
              add: "chair à saucisse*40",
              seconds: 1.6,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Pétrir la farce",
          line: "Échalotes, œuf, cognac, persil, épices. À pleine main.",
          sign: "collante, elle file un peu",
          do: [
            {
              add: ["échalote*16", "persil*22"],
              seconds: 0.9,
            },
            {
              add: "œuf*1",
              seconds: 0.6,
            },
            {
              sprinkle: "poivre",
              seconds: 0.7,
            },
            {
              stir: 3,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents: {
        under: ["chair à saucisse*56"],
        cover: "cake",
        colour: "#c98a72",
        crust: "#8a5236",
        flat: true,
      },
      chapters: [
        {
          step: "Remplir et couvrir",
          line: "Bien tassée, en léger dôme, sous la crépine et le laurier.",
          sign: "plus de poches d’air",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["chair à saucisse*56"],
        cover: "cake",
        colour: "#c98a72",
        crust: "#8a5236",
        flat: true,
      },
      chapters: [
        {
          step: "Cuire au bain-marie",
          line: "Une heure et quart à 160 °C, couvercle fermé.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["chair à saucisse*56"],
        cover: "cake",
        colour: "#c98a72",
        crust: "#8a5236",
        flat: true,
        before: 0.5,
      },
      chapters: [
        {
          step: "Finir à découvert",
          line: "Vingt à quarante minutes encore.",
          sign: "70 °C à cœur, dans un jus clair",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        under: ["chair à saucisse*56"],
        cover: "cake",
        colour: "#c98a72",
        crust: "#8a5236",
        flat: true,
        before: 1,
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Sous un poids, puis quarante-huit heures en tout. Le jus gélifie.",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Trancher",
          line: "D’un geste franc, sans scier, en tranches de 1,5 cm.",
          do: [
            {
              add: "tranches de terrine*2",
              seconds: 1.3,
            },
            {
              add: "cornichons*14",
              seconds: 0.8,
            },
            {
              seconds: 2.4,
            },
          ],
        },
      ],
    },
  ],
});
