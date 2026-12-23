import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "120 g de chocolat noir",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs et 2 jaunes",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "110 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "50 g de sucre",
          at: [-0.4, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "farine",
          label: "25 g de farine",
          at: [0.7, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "cacao",
          label: "1 c. à soupe de cacao",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Fondant au chocolat, cœur coulant",
          line: "Dix minutes au four, pas une de plus.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        baked: "#5e3522",
        full: 0.75,
        rise: 0.12,
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Chemiser les ramequins",
          line: "Du beurre mou partout, puis le cacao, et on tapote l’excédent.",
        },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre le chocolat",
          line: "Avec le beurre, au-dessus d’une eau qui frémit à peine.",
          sign: "lisse et brillant",
          do: [
            {
              add: ["chocolat*26", "beurre*12"],
              seconds: 1.2,
            },
            {
              blend: "#4a2616",
              stir: 3,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter les œufs",
          line: "Avec le sucre et le sel, deux à trois minutes.",
          sign: "le mélange pâlit",
          do: [
            {
              add: "œuf*4",
              seconds: 0.9,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#f8df92",
              stir: 5,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f8df92",
      holds: [
        {
          pour: "œufs battus",
          level: 0.18,
        },
      ],
      chapters: [
        {
          step: "Assembler l’appareil",
          line: "Le chocolat tiède en filet, puis la farine d’un coup.",
          sign: "plus de traces, et on arrête",
          do: [
            {
              pour: "chocolat fondu",
              level: 0.3,
              seconds: 1.7,
              blend: "#5a3020",
              stir: 3,
            },
            {
              add: "farine*14",
              seconds: 0.8,
            },
            {
              blend: "#4a2818",
              stir: 2,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#4a2618",
        baked: "#5e3522",
        full: 0.75,
        rise: 0.12,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Remplir les ramequins",
          line: "Aux trois quarts, pas plus : ils vont gonfler.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 4,
          cols: 2,
          fill: "#4a2618",
          baked: "#5e3522",
          full: 0.75,
          rise: 0.12,
        },
      },
      chapters: [
        {
          step: "Cuire 10 minutes",
          line: "À 210 °C, sans quitter la vitre des yeux.",
          sign: "les bords sont mats, le centre tremble",
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Démouler",
          line: "Une minute de repos, une lame autour, et on retourne.",
          do: [
            {
              add: "fondants*1",
              seconds: 1.4,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              add: "framboises*6",
              seconds: 0.8,
            },
            {
              seconds: 2.2,
            },
          ],
        },
      ],
    },
  ],
});
