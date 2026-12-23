import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "220 g de chocolat noir",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 jaunes et 4 œufs",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          n: 6,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "140 g de farine",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "60 cl de lait",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "115 g de beurre",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Éclairs au chocolat",
          line: "Une pâte à choux sèche, une crème froide, un glaçage brillant.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#f8e2a0",
      holds: [
        {
          pour: "lait",
          level: 0.35,
        },
      ],
      chapters: [
        {
          step: "Cuire la crème",
          line: "Lait, jaunes, sucre et fécule, au fouet, une minute à gros bouillons.",
          sign: "elle épaissit d’un coup",
          do: [
            {
              cook: 0.5,
              stir: 4,
              seconds: 3.4,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Ajouter le chocolat",
          line: "Hors du feu, avec le beurre. On fouette jusqu’à ce que ça brille.",
          do: [
            {
              add: "chocolat*24",
              seconds: 1,
            },
            {
              blend: "#5a3220",
              stir: 3,
              seconds: 2.8,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#5a3220",
      chapters: [
        {
          step: "Refroidir au contact",
          line: "Le film posé sur la crème, deux heures au frais.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Dessécher la panade",
          line: "Eau, lait, beurre, puis la farine d’un coup. Deux minutes sur le feu.",
          sign: "une boule qui se détache",
          do: [
            {
              pour: "lait",
              level: 0.14,
              seconds: 0.9,
            },
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              cook: 0.6,
              seconds: 1.4,
            },
            {
              add: "farine*44",
              seconds: 0.9,
            },
            {
              blend: "#f6e2a8",
              stir: 4,
              seconds: 2.4,
              firm: 0.9,
              cook: 0.7,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a8",
      holds: [
        {
          pour: "œufs battus",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Incorporer les œufs",
          line: "Battus, en cinq fois, en travaillant vigoureusement.",
          sign: "la pâte retombe en pointe",
          do: [
            {
              pour: "œufs battus",
              level: 0.28,
              seconds: 1.6,
            },
            {
              stir: 4,
              firm: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "éclairs*10",
        cols: 2,
        on: "plaque",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher les éclairs",
          line: "Des bâtons de 13 cm, d’une pression régulière.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "éclairs*10",
          cols: 2,
          on: "plaque",
          turn: 0,
        },
      },
      chapters: [
        {
          step: "Cuire porte fermée",
          line: "Trente-cinq minutes à 170 °C, sans ouvrir.",
          sign: "gonflés, dorés jusque dans les fentes",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "éclairs glacés*8",
        cols: 2,
        on: "grille",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Glacer les éclairs",
          line: "Garnis par en dessous, puis le dessus trempé dans le glaçage.",
          sign: "brillants, sans coulure",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          title: "À table",
          line: "Bien froids, le jour même.",
          seconds: 7.6,
          do: [
            {
              add: "éclairs glacés*2",
              seconds: 1.4,
            },
            {
              seconds: 2.6,
            },
          ],
        },
      ],
    },
  ],
});
