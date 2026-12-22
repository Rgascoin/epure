import { defineFilm } from "@/lib/film/script";

const contents = { under: ["penne*105", "dés de jambon*16"], cover: "gratin", colour: "#fbeecb" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        {
          food: "penne",
          label: "300 g de penne",
          at: [-1.75, 0.7],
          size: 1.2,
          note: [-0.02, 0.25],
        },
        {
          food: "dés de jambon",
          label: "200 g de jambon",
          at: [0.2, 0.9],
          note: [0, 0.22],
        },
        {
          food: "gruyère",
          label: "150 g d’emmental",
          at: [2, 0.9],
          note: [0.04, 0.2],
          tall: [0.02, 0.27],
        },
        {
          food: "lait",
          label: "60 cl de lait",
          at: [-3, -0.9],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "farine",
          label: "40 g de farine",
          at: [2.6, -0.3],
          note: [0.08, -0.16],
          tall: [0, -0.24],
        },
      ],
      chapters: [
        {
          title: "Gratin de pâtes",
          line: "Des pâtes trop fermes, une sauce trop liquide : le four arrange tout.",
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau",
          level: 0.64,
        },
      ],
      chapters: [
        {
          step: "Cuire les pâtes",
          line: "Deux minutes de moins que sur le paquet, sans les rincer.",
          sign: "encore fermes sous la dent",
          do: [
            {
              add: "penne*60",
              seconds: 1.6,
            },
            {
              cook: 0.68,
              stir: 1.2,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.06,
        },
      ],
      chapters: [
        {
          step: "Faire le roux",
          line: "Beurre et farine, deux minutes au fouet, sans couleur.",
          do: [
            {
              add: "farine",
              seconds: 1.3,
            },
            {
              blend: "#f3dc9c",
              cook: 0.5,
              stir: 2,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.08,
        },
      ],
      chapters: [
        {
          step: "Monter la béchamel",
          line: "Le lait froid en trois fois, puis cinq minutes à feu doux.",
          sign: "un trait de doigt reste net",
          do: [
            {
              pour: "lait",
              level: 0.22,
              seconds: 2.2,
              blend: "#f8ebc6",
            },
            {
              pour: "lait",
              level: 0.44,
              seconds: 2.3,
              blend: "#fbf1d6",
            },
            {
              cook: 0.62,
              stir: 2,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          add: "penne*70",
          done: 0.8,
        },
      ],
      chunky: true,
      chapters: [
        {
          step: "Mélanger et remplir",
          line: "Pâtes, jambon et toute la béchamel. Trop liquide ? C’est voulu.",
          do: [
            {
              add: "dés de jambon*22",
              seconds: 1.1,
            },
            {
              pour: "béchamel",
              level: 0.26,
              seconds: 2.3,
            },
            {
              stir: 2,
              seconds: 2.8,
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
          step: "Mélanger et remplir",
          line: "Dans le plat beurré, bien à plat, et l’emmental jusqu’aux bords.",
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Gratiner",
          line: "Vingt-cinq minutes à 200 °C.",
          sign: "la sauce bouillonne sur les côtés",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser reposer",
          line: "Cinq minutes sur la table, et les parts se tiennent.",
        },
        {
          title: "À table",
          line: "Avec une salade verte.",
        },
      ],
      beside: ["salade"],
    },
  ],
});
