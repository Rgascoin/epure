import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "2 pâtes feuilletées",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "poudre d’amandes",
          label: "100 g de poudre d’amandes",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.3],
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
          food: "lait",
          label: "15 cl de lait",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre",
          label: "125 g de sucre",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Galette des rois à la frangipane",
          line: "Deux disques, une frangipane, et quelqu’un sous la table.",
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
          level: 0.25,
        },
      ],
      chapters: [
        {
          step: "Cuire la crème pâtissière",
          line: "Le lait chaud sur le jaune, puis une minute de bouillon.",
          sign: "elle épaissit",
          do: [
            {
              cook: 0.6,
              stir: 5,
              seconds: 3.6,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f8e2a0",
      chapters: [
        {
          step: "Refroidir la crème",
          line: "Filmée au contact, trente minutes, jusqu’à ce qu’elle soit bien froide.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la crème d’amandes",
          line: "Beurre mou et sucre, puis la poudre et les œufs un par un.",
          do: [
            {
              add: ["beurre*12", "sucre*24"],
              seconds: 1.1,
            },
            {
              add: "poudre d’amandes*40",
              seconds: 1,
            },
            {
              add: "œuf*2",
              seconds: 0.9,
            },
            {
              blend: "#f0d49a",
              stir: 3,
              seconds: 2.6,
              firm: 0.6,
            },
          ],
        },
        {
          step: "Assembler la frangipane",
          line: "La crème pâtissière froide, bien lissée, dans celle d’amandes.",
          sign: "homogène et souple",
          do: [
            {
              pour: "crème anglaise",
              level: 0.3,
              seconds: 1.4,
            },
            {
              blend: "#f5dda2",
              stir: 3,
              seconds: 2.4,
              firm: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        kind: "galette",
        height: 0.42,
        fill: "#f3d79a",
        heart: "#f0cf8a",
      },
      chapters: [
        {
          act: "souder",
          step: "Souder les bords",
          line: "Le second disque par-dessus, l’air chassé, les bords bien pressés.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        kind: "galette",
        height: 0.42,
        fill: "#f3d79a",
        heart: "#f0cf8a",
        lines: true,
      },
      chapters: [
        {
          act: "rayer",
          step: "Rayer",
          line: "Dorée deux fois, puis des arcs du centre vers le bord, sans percer.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          kind: "galette",
          height: 0.42,
          fill: "#f3d79a",
          heart: "#f0cf8a",
          lines: true,
        },
      },
      chapters: [
        {
          step: "Finir à 180 °C",
          line: "Dix minutes à 200 °C, puis 25 à 30 à 180 °C, sans ouvrir.",
          sign: "brun doré profond, bien gonflée",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        kind: "galette",
        height: 0.42,
        fill: "#f3d79a",
        heart: "#f0cf8a",
        lines: true,
      },
      baked: 1,
      chapters: [
        {
          act: "napper",
          step: "Lustrer et tiédir",
          line: "Un sirop léger au pinceau, à la sortie du four. Elle brille.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          kind: "galette",
          height: 0.42,
          fill: "#f3d79a",
          heart: "#f0cf8a",
          lines: true,
        },
      },
      chapters: [
        {
          title: "À table",
          line: "Tiède, et celui qui trouve la fève choisit sa reine ou son roi.",
        },
      ],
    },
  ],
});
