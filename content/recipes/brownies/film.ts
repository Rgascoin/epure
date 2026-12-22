import { defineFilm } from "@/lib/film/script";

const contents = { under: [], cover: "gratin", cheese: false, colour: "#4a2818" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "200 g de chocolat noir",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "beurre",
          label: "150 g de beurre",
          at: [0.1, 0.85],
          note: [0, 0.21],
          size: 1.15,
          tall: [0, 0.3],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [-1.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "cassonade",
          label: "50 g de vergeoise",
          at: [0.2, -0.5],
          note: [0.02, -0.21],
          size: 0.8,
        },
        {
          food: "farine",
          label: "80 g de farine",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Brownies",
          line: "Croûte craquelée, cœur fondant, et vingt-quatre minutes de four.",
        },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre chocolat et beurre",
          line: "Cinq minutes, sur une eau qui frémit à peine.",
          sign: "lisse et brillant",
          do: [
            {
              add: ["chocolat*22", "beurre*12"],
              seconds: 1.5,
            },
            {
              blend: "#4a2616",
              stir: 4,
              seconds: 4,
              cook: 0.6,
              firm: 0.1,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f7e2b0",
      chapters: [
        {
          step: "Fouetter œufs et sucres",
          line: "Trois minutes, avec la vanille et le sel.",
          sign: "le ruban reste visible",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              add: "sucre",
              seconds: 1.1,
            },
            {
              blend: "#f5dfa2",
              stir: 5,
              seconds: 4.2,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Ajouter le chocolat",
          line: "Juste tiède, au fouet, doucement.",
          sign: "homogène et brillant",
          do: [
            {
              pour: "chocolat fondu",
              level: 0.28,
              seconds: 2.6,
              blend: "#6a3a22",
              stir: 3,
            },
            {
              blend: "#5b301c",
              stir: 2,
              seconds: 1.8,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#5b301c",
      holds: [
        {
          pour: "chocolat fondu",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Incorporer la farine",
          line: "Avec le cacao, à la maryse, et on s’arrête à temps.",
          sign: "plus de traces blanches",
          do: [
            {
              add: "farine",
              seconds: 1.4,
            },
            {
              sprinkle: "cacao",
              seconds: 1,
            },
            {
              blend: "#4f2918",
              stir: 2.4,
              seconds: 3,
              firm: 0.55,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Cuire le brownie",
          line: "À 180 °C, vingt-deux à vingt-six minutes.",
          sign: "des miettes humides sur la pointe",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Découper en carrés",
          line: "Froid, au couteau chaud, essuyé entre deux coupes.",
          do: [
            {
              add: "brownie*5",
              seconds: 1.4,
            },
            {
              seconds: 1.6,
            },
          ],
          seconds: 6.6,
        },
      ],
    },
  ],
});
