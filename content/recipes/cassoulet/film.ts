import { defineFilm } from "@/lib/film/script";

const contents = {
  under: ["haricots blancs*90", "saucisse*12", "poitrine de porc*8"],
  cover: "gratin",
  cheese: false,
  colour: "#cfa468",
} as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "haricots blancs",
          label: "800 g de haricots blancs",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "cuisses de canard",
          label: "4 cuisses de confit",
          at: [0, 0.85],
          note: [0, 0.22],
          size: 1.2,
          tall: [0, 0.3],
        },
        {
          food: "saucisse",
          label: "des saucisses de Toulouse",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "poitrine de porc",
          label: "600 g d’échine de porc",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "graisse de canard",
          label: "de la graisse de canard",
          at: [0.4, -0.5],
          note: [0.02, -0.22],
        },
        {
          food: "oignon",
          at: [1.4, -0.5],
        },
        {
          food: "ail",
          at: [2.3, -0.5],
        },
      ],
      chapters: [
        {
          title: "Cassoulet",
          line: "Des haricots, du confit, et une croûte qu’on casse deux fois.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Faire tremper les haricots",
          line: "Douze heures au frais, dans trois fois leur volume d’eau.",
          sign: "ils ont doublé",
          do: [
            {
              add: "haricots blancs*90",
              seconds: 1.6,
            },
            {
              pour: "eau",
              level: 0.32,
              seconds: 2.4,
            },
            {
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Blanchir haricots et couenne",
          line: "Dix minutes à gros bouillons, puis on égoutte.",
          do: [
            {
              add: "haricots blancs*100",
              seconds: 1.5,
            },
            {
              pour: "eau",
              level: 0.56,
              seconds: 2.2,
            },
            {
              cook: 0.8,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#e2d3a8",
      holds: [
        {
          pour: "bouillon",
          level: 0.5,
        },
        {
          add: "haricots blancs*90",
        },
      ],
      chapters: [
        {
          step: "Cuire les haricots",
          line: "Une heure et demie de frémissement, avec les aromates.",
          sign: "tendres, mais entiers",
          do: [
            {
              add: ["tronçons de carotte*6", "oignon*10", "thym*3"],
              seconds: 1.2,
            },
            {
              cook: 0.6,
              blend: "#d9c088",
              stir: 0.8,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer le porc",
          line: "Dans la graisse de canard, à feu vif, sur toutes les faces.",
          do: [
            {
              pour: "graisse de canard",
              level: 0.05,
              seconds: 1.6,
            },
            {
              add: "poitrine de porc*14",
              seconds: 1.3,
            },
            {
              cook: 1,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer saucisses et confit",
          line: "Dans la même graisse, le confit côté peau.",
          sign: "la peau est dorée",
          do: [
            {
              pour: "graisse de canard",
              level: 0.05,
              seconds: 1.5,
            },
            {
              add: ["saucisse*12", "cuisses de canard*2"],
              seconds: 1.3,
            },
            {
              cook: 1,
              stir: 1,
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
          step: "Monter le cassoulet",
          line: "Haricots, viandes, et du jus de cuisson à ras.",
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Former la première croûte",
          line: "À 150 °C, sans couvrir. Puis on la casse, deux fois.",
          sign: "une croûte brune et sèche",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser reposer",
          line: "Quinze minutes : le jus épaissit entre les haricots.",
        },
        {
          title: "À table",
          line: "Dans son plat, avec une salade verte.",
        },
      ],
    },
  ],
});
