import { defineFilm } from "@/lib/film/script";

const contents = {
  under: ["canard effiloché*92"],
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
          label: "1,2 kg de pommes de terre",
          at: [-2, 0.5, 0.16],
          note: [-0.02, 0.24],
        },
        {
          food: "cuisses de canard",
          label: "4 cuisses confites",
          at: [0.6, 0.8],
          size: 1.15,
          note: [0.03, 0.24],
        },
        {
          food: "échalote",
          n: 2,
          label: "120 g d’échalotes",
          at: [2.2, 0.95],
          note: [0.08, 0.2],
          tall: [-0.04, 0.27],
        },
        {
          food: "lait",
          label: "20 cl de lait",
          at: [-3.1, -0.95],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "comté",
          label: "50 g de comté",
          at: [2.6, -0.2],
          note: [0.08, -0.17],
          tall: [0, -0.25],
        },
      ],
      chapters: [
        {
          title: "Parmentier de canard",
          line: "Du confit, des échalotes, et une purée à la graisse de canard.",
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
          sign: "la pointe entre sans résister",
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
      holds: [
        {
          add: "cuisses de canard*4",
          done: 0.2,
        },
      ],
      chapters: [
        {
          step: "Faire fondre la graisse",
          line: "Les cuisses dans leur graisse, dix minutes à feu doux.",
          sign: "la graisse est toute liquide",
          do: [
            {
              pour: "graisse de canard",
              level: 0.4,
              seconds: 2,
            },
            {
              cook: 0.6,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Effilocher le canard",
          line: "Sans la peau, du bout des doigts : on retrouve les petits os.",
          do: [
            {
              add: "canard effiloché*34",
              seconds: 2.2,
            },
            {
              add: "canard effiloché*24",
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Lier avec les échalotes",
          line: "Fondues cinq minutes dans la graisse, puis la viande et le bouillon.",
          sign: "le jus est presque bu",
          do: [
            {
              pour: "graisse de canard",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "échalote*36",
              seconds: 1.1,
            },
            {
              cook: 0.6,
              stir: 1.4,
              seconds: 2.8,
            },
            {
              add: "canard effiloché*40",
              seconds: 1.3,
            },
            {
              pour: "bouillon",
              level: 0.4,
              seconds: 1.9,
            },
            {
              reduce: 0.05,
              cook: 0.8,
              stir: 1.6,
              seconds: 3,
            },
            {
              sprinkle: "persil",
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
          line: "Beurre et graisse de canard, puis le lait chaud en trois fois.",
          sign: "souple, mais elle tient en pic",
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
      contents: contents,
      chapters: [
        {
          step: "Monter le plat",
          line: "La purée par cuillerées, lissée, puis striée à la fourchette.",
          seconds: 8.6,
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Gratiner",
          line: "Vingt minutes à 200 °C, à mi-hauteur.",
          sign: "doré, plus brun sur les crêtes",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Servir",
          line: "Cinq minutes de repos, et les couches se tiennent.",
        },
        {
          title: "À table",
          line: "Avec une salade verte bien vinaigrée.",
        },
      ],
      beside: ["salade"],
    },
  ],
});
