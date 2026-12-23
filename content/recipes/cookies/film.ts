import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "200 g de pépites",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "225 g de farine",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "cassonade",
          label: "150 g de vergeoise",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "170 g de beurre",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "œuf",
          label: "1 œuf et 1 jaune",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "sucre",
          label: "100 g de sucre",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Cookies aux pépites de chocolat",
          line: "Un beurre fondu, une nuit de froid, onze minutes de four.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre le beurre",
          line: "À feu moyen-doux, deux à trois minutes. Puis on le laisse tiédir.",
          do: [
            {
              add: "beurre*14",
              seconds: 1,
            },
            {
              pour: "beurre fondu",
              level: 0.16,
              seconds: 1,
            },
            {
              cook: 0.4,
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f0c65c",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.16,
        },
      ],
      chapters: [
        {
          step: "Ajouter sucres et œufs",
          line: "Trente secondes au fouet, puis l’œuf, le jaune et la vanille.",
          sign: "épais et brillant",
          do: [
            {
              add: ["cassonade*30", "sucre*16"],
              seconds: 1.1,
            },
            {
              add: "œuf*2",
              seconds: 0.8,
            },
            {
              blend: "#d9a662",
              stir: 5,
              seconds: 2.8,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#d9a662",
      holds: [
        {
          pour: "miel tiède",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Incorporer la farine",
          line: "À la maryse, juste assez, puis les pépites.",
          do: [
            {
              add: "farine*40",
              seconds: 1,
            },
            {
              blend: "#dcb27a",
              stir: 3,
              seconds: 2.2,
              firm: 0.9,
            },
            {
              add: "chocolat*24",
              seconds: 1,
            },
            {
              stir: 1.6,
              firm: 0.9,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "boules de cookie*16",
        cols: 4,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Façonner les boules",
          line: "Cinquante-cinq grammes chacune, une bonne cuillère à glace.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          what: "boules de cookie*16",
          cols: 4,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Laisser reposer au frais",
          line: "Deux heures au moins, jusqu’à trois jours. Le goût se fait là.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "cookies*8",
          cols: 4,
          on: "plaque",
          turn: 0.4,
        },
      },
      chapters: [
        {
          step: "Cuire les cookies",
          line: "Huit par plaque, dix à douze minutes à 180 °C.",
          sign: "bords pris, centre encore mou",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "cookies*8",
        cols: 4,
        on: "plaque",
        turn: 0.4,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser raffermir",
          line: "Dix minutes sur la plaque, sans y toucher. Puis on croque.",
        },
      ],
    },
  ],
});
