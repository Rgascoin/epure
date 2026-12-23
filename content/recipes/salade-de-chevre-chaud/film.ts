import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chèvre",
          label: "200 g de bûche de chèvre",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "baguette",
          label: "8 tranches de baguette",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "salade",
          label: "150 g de mesclun",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cerneaux de noix",
          label: "40 g de noix",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "miel",
          label: "2 c. à café de miel",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "thym",
          label: "2 brins de thym",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Salade de chèvre chaud",
          line: "Du pain grillé, du chèvre qui dore, une salade qui brille.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les noix",
          line: "Dans une poêle sèche, trois à quatre minutes.",
          sign: "les bords foncent",
          do: [
            {
              add: "cerneaux de noix*34",
              seconds: 1,
            },
            {
              cook: 0.55,
              stir: 3,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer la vinaigrette",
          line: "Moutarde, vinaigre et sel, puis l’huile de noix.",
          sign: "opaque, un peu épaisse",
          do: [
            {
              add: "moutarde*4",
              seconds: 0.7,
            },
            {
              pour: "vinaigre de vin",
              level: 0.05,
              seconds: 0.8,
            },
            {
              pour: "huile",
              level: 0.13,
              seconds: 2.2,
              blend: "#dcb964",
              stir: 4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "chèvre*8",
        cols: 4,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Couper le chèvre",
          line: "En huit rondelles, avec une lame passée sous l’eau chaude.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "baguette*8",
          cols: 4,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Griller le pain",
          line: "Un filet d’huile, et deux minutes sous le gril.",
          sign: "blond",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "baguette*8",
          cols: 4,
          on: "plaque",
          top: "chèvre*1",
          topReach: 0,
        },
      },
      chapters: [
        {
          step: "Gratiner le chèvre",
          line: "Du poivre, du thym, un peu de miel, et 4 à 5 minutes.",
          sign: "il gonfle et dore par endroits",
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Assaisonner et servir",
          line: "La salade brillante, les noix, et deux toasts brûlants.",
          do: [
            {
              add: "salade*30",
              seconds: 1.2,
            },
            {
              add: "cerneaux de noix*12",
              seconds: 0.8,
            },
            {
              add: "baguette*3",
              seconds: 0.9,
            },
            {
              add: "chèvre*3",
              done: 0.8,
              seconds: 1,
            },
            {
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
