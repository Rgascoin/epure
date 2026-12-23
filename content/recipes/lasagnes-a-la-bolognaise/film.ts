import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "bœuf haché",
          label: "600 g de bœuf haché",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "feuilles de lasagne",
          label: "250 g de lasagnes",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "parmesan",
          label: "100 g de parmigiano",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vin blanc",
          label: "15 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "carotte",
          label: "1 carotte",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "tomates concassées",
          label: "400 g de coulis",
          at: [0.3, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "lait",
          label: "1,2 litre de lait",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Lasagnes à la bolognaise",
          line: "Deux heures de ragù, sept minutes de béchamel.",
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      chapters: [
        {
          step: "Faire suer les légumes",
          line: "La pancetta d’abord, puis oignon, carotte et céleri hachés.",
          sign: "fondants, sans colorer",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 0.8,
            },
            {
              add: "lardons*20",
              seconds: 0.8,
            },
            {
              add: ["oignon*24", "carotte*18", "céleri*16"],
              seconds: 1.1,
            },
            {
              cook: 0.4,
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Saisir la viande",
          line: "À feu vif, par petits morceaux. L’eau part, et ça grésille.",
          sign: "bien brune",
          do: [
            {
              add: "bœuf haché*60",
              seconds: 1.2,
            },
            {
              cook: 0.7,
              stir: 3,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Déglacer au vin",
          line: "On gratte les sucs. Puis le concentré de tomate.",
          do: [
            {
              pour: "vin blanc",
              level: 0.14,
              seconds: 1.1,
            },
            {
              add: "concentré de tomate*3",
              seconds: 0.7,
            },
            {
              cook: 0.8,
              stir: 2,
              seconds: 2,
              reduce: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      holds: [
        {
          add: "oignon*18",
          done: 0.6,
        },
        {
          add: "carotte*14",
          done: 0.6,
        },
        {
          add: "céleri*10",
          done: 0.6,
        },
        {
          add: "bœuf haché*56",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Mijoter deux heures",
          line: "Coulis et bouillon, à feu très doux, couvercle entrouvert.",
          sign: "épais, presque sans jus",
          do: [
            {
              pour: "tomates concassées",
              level: 0.42,
              seconds: 1.6,
            },
            {
              cook: 0.95,
              stir: 2,
              seconds: 3.6,
              reduce: 0.7,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      chapters: [
        {
          step: "Préparer la béchamel",
          line: "Un roux de deux minutes, puis le lait froid d’un coup.",
          sign: "elle nappe la cuillère",
          do: [
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              add: "farine*26",
              seconds: 0.8,
            },
            {
              blend: "#f6e2a4",
              stir: 2,
              seconds: 1.4,
              cook: 0.3,
            },
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.5,
              blend: "#fbf0d4",
              stir: 3,
            },
            {
              cook: 0.5,
              stir: 3,
              seconds: 2,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: {
        under: ["feuilles de lasagne*9", "bœuf haché doré*70", "feuilles de lasagne*8"],
        cover: "gratin",
        colour: "#f8edd2",
        brimming: 0.13,
      },
      chapters: [
        {
          step: "Monter les couches",
          line: "Pâtes, ragù, béchamel, parmesan. Quatre fois.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["feuilles de lasagne*9", "bœuf haché doré*70", "feuilles de lasagne*8"],
        cover: "gratin",
        colour: "#f8edd2",
        brimming: 0.13,
      },
      chapters: [
        {
          step: "Cuire au four",
          line: "À mi-hauteur, à 180 °C, 40 à 45 minutes.",
          sign: "doré, avec des taches plus brunes",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["feuilles de lasagne*9", "bœuf haché doré*70", "feuilles de lasagne*8"],
        cover: "gratin",
        colour: "#f8edd2",
        brimming: 0.13,
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Quinze minutes : les parts sortiront nettes.",
        },
        {
          title: "À table",
          line: "À la pelle, en carrés, avec une salade.",
        },
      ],
    },
  ],
});
