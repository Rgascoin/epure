import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pruneaux",
          label: "300 g de pruneaux",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "5 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "250 g de farine",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "1 litre de lait",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "180 g de sucre",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "beurre",
          label: "55 g de beurre demi-sel",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Far breton aux pruneaux",
          line: "Une pâte à crêpes épaisse, des pruneaux, un four bien chaud.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Faire la pâte",
          line: "Farine, sucre, sel, un puits, et les œufs au centre.",
          sign: "épaisse et lisse",
          do: [
            {
              add: ["farine*50", "sucre*26"],
              seconds: 1.2,
            },
            {
              add: "œuf*5",
              seconds: 1,
            },
            {
              blend: "#f3d27a",
              stir: 4,
              seconds: 2.8,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Détendre au lait",
          line: "En quatre ou cinq fois, puis le beurre fondu et le rhum.",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 2.4,
              blend: "#f9e8b4",
              stir: 4,
            },
            {
              pour: "beurre fondu",
              level: 0.45,
              seconds: 1,
            },
            {
              stir: 1.4,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f9e8b4",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Une heure au frais. La farine s’hydrate, la pâte s’assouplit.",
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: {
        under: ["pruneaux*26"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Préparer le plat",
          line: "Du beurre partout, coins compris, et les pruneaux bien répartis.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["pruneaux*26"],
        cover: "gratin",
        colour: "#f9e8b4",
        cheese: false,
        brimming: 0.1,
      },
      chapters: [
        {
          step: "Verser la pâte",
          line: "Doucement, le long du bord, pour que rien ne bouge.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["pruneaux*26"],
        cover: "gratin",
        colour: "#f9e8b4",
        cheese: false,
        brimming: 0.1,
      },
      chapters: [
        {
          step: "Finir à 180 °C",
          line: "Dix minutes à 210 °C, puis quarante-cinq à 180 °C, sans ouvrir.",
          sign: "gonflé, brun par taches",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["pruneaux*26"],
        cover: "gratin",
        colour: "#f9e8b4",
        cheese: false,
        brimming: 0.1,
      },
      chapters: [
        {
          step: "Laisser prendre",
          line: "Une heure au moins. Il retombe, c’est normal, et se resserre.",
        },
        {
          title: "À table",
          line: "En carrés, au couteau, directement dans le plat.",
        },
      ],
    },
  ],
});
