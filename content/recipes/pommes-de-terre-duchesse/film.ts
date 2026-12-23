import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1,2 kg de pommes de terre",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 jaunes d’œufs",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "muscade",
          label: "De la muscade",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [0.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pommes de terre duchesse",
          line: "Une purée sèche, trois jaunes, et une poche cannelée.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Sécher à la casserole",
          line: "Cuites à la vapeur, secouées sur feu doux, deux à trois minutes.",
          sign: "la surface devient farineuse",
          do: [
            {
              add: "pommes de terre vapeur*10",
              done: 0.8,
              seconds: 1.3,
            },
            {
              cook: 0.3,
              stir: 1,
              seconds: 3,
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
          step: "Passer au presse-purée",
          line: "Brûlantes, et vite. Ni mixeur ni robot : elle deviendrait élastique.",
          do: [
            {
              add: "pulpe de pomme de terre*80",
              seconds: 1.8,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Ajouter beurre et jaunes",
          line: "Le beurre d’abord, puis les jaunes un par un, hors du feu.",
          sign: "lisse, ferme, elle se tient",
          do: [
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              add: "œuf*3",
              seconds: 0.9,
            },
            {
              blend: "#f7dc92",
              stir: 3,
              seconds: 3,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "rosettes de purée*15",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher les rosettes",
          line: "La poche bien droite, deux petits tours, et on relâche.",
          sign: "les stries sont nettes",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          what: "rosettes de purée*15",
          cols: 5,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Raffermir au frais",
          line: "Vingt minutes, sans couvrir. Elles tiendront sous le pinceau.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "rosettes de purée*15",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "lustrer",
          step: "Dorer à l’œuf",
          line: "Du bout du pinceau, en tapotant, sans écraser les stries.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "rosettes de purée*15",
          cols: 5,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire au four",
          line: "À mi-hauteur, à 200 °C, 15 à 18 minutes.",
          sign: "les crêtes brunissent, la base reste blonde",
        },
      ],
    },
  ],
});
