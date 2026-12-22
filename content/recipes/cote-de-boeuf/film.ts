import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "côte de bœuf",
          label: "1 côte de 1,3 kg",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.5,
          tall: [-0.08, 0.205],
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "thym",
          label: "3 brins de thym",
          at: [0.3, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "gros sel",
          label: "2 c. à café de gros sel",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "huile",
          label: "1 c. à soupe d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Côte de bœuf",
          line: "Le four tout doux d’abord, la poêle brûlante ensuite.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "côte de bœuf*1",
        cols: 1,
        on: "grille",
        turn: 0.3,
        dust: "#fff8ee",
      },
      chapters: [
        {
          act: "saupoudrer",
          step: "Sécher et saler",
          line: "Épongée, frottée de gros sel, puis 45 minutes à l’air.",
          sign: "la surface est bien sèche",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "côte de bœuf*1",
          cols: 1,
          on: "grille",
          turn: 0.3,
        },
      },
      chapters: [
        {
          step: "Cuire au four doux",
          line: "À 120 °C, chaleur statique. La sonde au centre, loin de l’os.",
          sign: "48 °C à cœur",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "côte de bœuf*1",
        cols: 1,
        on: "grille",
        turn: 0.3,
      },
      baked: 0.45,
      chapters: [
        {
          act: "patienter",
          step: "Laisser reposer",
          line: "Dix minutes sur sa grille, sans la couvrir.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Chauffer la poêle",
          line: "À vif et à sec, puis l’huile. Elle doit fumer légèrement.",
          do: [
            {
              cook: 0.02,
              seconds: 1.8,
            },
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.2,
            },
            {
              cook: 0.05,
              seconds: 1.4,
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
          level: 0.03,
        },
        {
          add: "côte de bœuf saisie*1",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Saisir partout",
          line: "Retournée toutes les 30 secondes, le gras contre la poêle aussi.",
          sign: "une croûte brune et sèche",
          do: [
            {
              cook: 0.4,
              seconds: 2,
            },
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 1.6,
            },
            {
              flip: true,
            },
          ],
        },
        {
          step: "Arroser au beurre",
          line: "Le beurre mousseux, l’ail et le thym, à la cuillère.",
          sign: "il sent la noisette",
          do: [
            {
              add: ["beurre*7", "gousses d’ail*3", "thym*4"],
              seconds: 1.3,
            },
            {
              cook: 0.95,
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
          step: "Trancher et servir",
          line: "L’os détaché, des tranches de 1,5 cm en travers des fibres.",
          do: [
            {
              add: "tranches de bœuf*9",
              seconds: 1.8,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              sprinkle: "sel",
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
