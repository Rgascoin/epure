import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme",
          label: "6 pommes",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "150 g de farine",
          at: [0.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "110 g de beurre",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cassonade",
          label: "130 g de cassonade",
          at: [-0.4, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "épices",
          label: "½ c. à café de cannelle",
          at: [1.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Crumble aux pommes",
          line: "Des pommes fondantes, et des grumeaux qui croustillent.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler le crumble",
          line: "Du bout des doigts : on pince, on frotte, on soulève.",
          sign: "de gros grumeaux irréguliers",
          do: [
            {
              add: ["farine*40", "cassonade*24"],
              seconds: 1.2,
            },
            {
              add: "beurre*18",
              seconds: 0.9,
            },
            {
              stir: 2,
              seconds: 1.8,
            },
            {
              add: "crumble*70",
              seconds: 1.6,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: {
        under: ["dés de pomme*70"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Couper les pommes",
          line: "En cubes de 2 cm, dans le plat beurré, avec citron et cannelle.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["dés de pomme*70", "crumble*170"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Couvrir de crumble",
          line: "Jusqu’aux bords, et sans jamais tasser : c’est ce relief qui croustille.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["dés de pomme*70", "crumble*170"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Cuire au four",
          line: "À 180 °C, 35 à 40 minutes.",
          sign: "doré franc, le jus bouillonne",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["dés de pomme*70", "crumble*170"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Dix minutes hors du four : le jus épaissit un peu.",
        },
        {
          title: "À table",
          line: "Tiède, avec une cuillerée de crème si vous voulez.",
        },
      ],
    },
  ],
});
