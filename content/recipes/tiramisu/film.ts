import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "mascarpone",
          label: "500 g de mascarpone",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "biscuits à la cuillère",
          label: "300 g de biscuits",
          at: [0, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.205],
        },
        {
          food: "café",
          label: "30 cl de café fort",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "100 g de sucre",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "cacao",
          label: "20 g de cacao",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tiramisu",
          line: "Du café fort, une crème légère, une nuit au frais.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Blanchir les jaunes",
          line: "Avec le sucre, trois à quatre minutes au batteur.",
          sign: "il retombe en ruban",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#fbe9a8",
              stir: 5,
              seconds: 2.8,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Ajouter le mascarpone",
          line: "En deux fois, à vitesse lente, et on s’arrête dès que c’est lisse.",
          do: [
            {
              pour: "mascarpone",
              level: 0.28,
              seconds: 1.5,
            },
            {
              blend: "#fcf0cc",
              stir: 3,
              seconds: 2.2,
              firm: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Dès qu’ils moussent, le reste du sucre en pluie.",
          sign: "un bec ferme",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.14,
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              blend: "#fffdf7",
              stir: 6,
              seconds: 3,
              firm: 1,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#fcf0cc",
      holds: [
        {
          pour: "mascarpone",
          level: 0.25,
        },
      ],
      chapters: [
        {
          step: "Incorporer les blancs",
          line: "Un tiers franchement, puis le reste en soulevant la masse.",
          sign: "mousseuse, elle se tient",
          do: [
            {
              add: "blancs en neige*7",
              seconds: 1.1,
            },
            {
              blend: "#fdf5de",
              stir: 3,
              seconds: 3,
              firm: 0.8,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["biscuits imbibés*14"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Tremper les biscuits",
          line: "Une seconde par face dans le café froid, puis serrés au fond.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["biscuits imbibés*14"],
        cover: "gratin",
        colour: "#fbf2da",
        cheese: false,
        brimming: 0.1,
      },
      chapters: [
        {
          step: "Monter les couches",
          line: "De la crème, encore des biscuits, encore de la crème. Et on lisse.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        under: ["biscuits imbibés*14"],
        cover: "gratin",
        colour: "#fbf2da",
        cheese: false,
        brimming: 0.1,
      },
      chapters: [
        {
          step: "Laisser prendre",
          line: "Six heures au moins, idéalement une nuit. Les biscuits fondent.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["biscuits imbibés*14"],
        cover: "gratin",
        colour: "#fbf2da",
        cheese: false,
        brimming: 0.1,
        powder: "#4a2a1a",
      },
      chapters: [
        {
          step: "Poudrer de cacao",
          line: "Au dernier moment, à travers une petite passoire.",
        },
        {
          title: "À table",
          line: "Bien froid, à la grande cuillère.",
        },
      ],
    },
  ],
});
