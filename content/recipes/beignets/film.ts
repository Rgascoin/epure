import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "500 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "60 g de sucre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "70 g de beurre",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "huile",
          label: "2 litres d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "lait",
          label: "20 cl de lait",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Beignets au sucre",
          line: "Une pâte levée deux fois, un bain chaud, du sucre.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f7e3a8",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir",
          line: "Le lait tiède, les œufs, le zeste, puis le beurre mou en trois fois.",
        },
        {
          act: "gonfler",
          step: "Laisser lever",
          line: "Une heure et demie, loin des courants d’air.",
          sign: "elle double de volume",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f7e3a8",
      shape: "rectangle",
      chapters: [
        {
          act: "abaisser",
          step: "Étaler et couper",
          line: "Sur 1,2 cm d’épaisseur, puis en carrés de 6 cm.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâtons*12",
        cols: 4,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Laisser regonfler",
          line: "Sur du papier, espacés, sous un torchon. Quarante-cinq minutes.",
          sign: "l’empreinte remonte doucement",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Chauffer l’huile",
          line: "Jamais plus de la moitié de la casserole. Au thermomètre.",
          sign: "170 °C",
          do: [
            {
              pour: "huile",
              level: 0.5,
              seconds: 1.8,
            },
            {
              cook: 0.1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "huile",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Frire par quatre",
          line: "Une minute et demie à deux par face, pas plus.",
          sign: "brun doré, un anneau clair au milieu",
          do: [
            {
              add: "beignets*6",
              seconds: 1.3,
            },
            {
              cook: 0.9,
              stir: 1,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "beignets*12",
        cols: 4,
        on: "grille",
        dust: "#fffdf8",
      },
      baked: 1,
      chapters: [
        {
          act: "saupoudrer",
          step: "Égoutter et sucrer",
          line: "Tièdes seulement : sur un beignet brûlant, le sucre fond.",
        },
      ],
    },
  ],
});
