import { defineFilm } from "@/lib/film/script";

const contents = {
  under: ["bœuf haché doré*140"],
  cover: "gratin",
  colour: "#f4dd98",
  mash: true,
  brimming: 0.13,
} as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        {
          food: "pomme de terre",
          label: "1,5 kg de pommes de terre",
          at: [-2, 0.5, 0.16],
          note: [-0.02, 0.24],
        },
        {
          food: "bœuf haché",
          label: "800 g de bœuf haché",
          at: [0.6, 0.8],
          note: [0.03, 0.24],
        },
        {
          food: "oignon",
          n: 2,
          label: "2 oignons",
          at: [2.2, 0.95],
          note: [0.05, 0.2],
          tall: [0.02, 0.27],
        },
        {
          food: "lait",
          label: "30 cl de lait",
          at: [-3.1, -0.95],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "comté",
          label: "60 g de comté",
          at: [2.6, -0.2],
          note: [0.08, -0.17],
          tall: [0, -0.25],
        },
      ],
      chapters: [
        {
          title: "Hachis parmentier",
          line: "De la viande bien dorée, une purée souple, une croûte qui craque.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.62,
        },
      ],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "En morceaux égaux, départ à l’eau froide et salée.",
          sign: "elles s’effritent sous la pointe",
          do: [
            {
              add: "dés de pomme de terre*26",
              seconds: 1.5,
            },
            {
              cook: 0.66,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre les oignons",
          line: "Huit minutes à feu moyen. L’ail pour la dernière.",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: "oignon*46",
              seconds: 1.3,
            },
            {
              cook: 0.6,
              stir: 1.6,
              seconds: 3.4,
            },
          ],
        },
        {
          step: "Cuire la viande",
          line: "Émiettée à la spatule, feu vif, jusqu’à ce qu’elle dore.",
          sign: "plus une trace rosée",
          do: [
            {
              add: "bœuf haché*70",
              seconds: 1.5,
            },
            {
              cook: 0.95,
              stir: 2.2,
              seconds: 4.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#a4663a",
      holds: [
        {
          add: "oignon*24",
          done: 0.8,
        },
        {
          add: "bœuf haché doré*70",
          done: 0.9,
        },
      ],
      chapters: [
        {
          step: "Mijoter et assaisonner",
          line: "Tomate, thym, bouillon : cinq minutes, et plus de jus au fond.",
          do: [
            {
              add: ["concentré de tomate*4", "thym*3"],
              seconds: 0.9,
            },
            {
              pour: "bouillon",
              level: 0.4,
              seconds: 1.9,
            },
            {
              reduce: 0.1,
              cook: 1,
              stir: 1.2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e3a6",
      holds: [
        {
          pour: "crème",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Écraser la purée",
          line: "Bien sèches, au presse-purée. Le beurre froid, puis le lait chaud.",
          sign: "elle garde la trace de la spatule",
          do: [
            {
              add: "dés de pomme de terre*20",
              seconds: 1.2,
            },
            {
              add: "beurre*6",
              seconds: 0.8,
            },
            {
              blend: "#f5e0a0",
              stir: 1.4,
              seconds: 2.4,
            },
            {
              pour: "lait",
              level: 0.16,
              seconds: 1.9,
            },
            {
              blend: "#f5df9c",
              stir: 2,
              firm: 0.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: contents,
      chapters: [
        {
          step: "Monter le plat",
          line: "La viande, puis la purée jusqu’aux bords. Des sillons, et le comté.",
          seconds: 9.8,
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Gratiner",
          line: "Vingt-cinq minutes à 200 °C, à mi-hauteur.",
          sign: "des sillons bien bruns",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser reposer",
          line: "Cinq minutes : les couches se tiennent mieux à la découpe.",
        },
        {
          title: "À table",
          line: "À la grande cuillère, jusqu’au fond du plat.",
        },
      ],
    },
  ],
});
