import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "œuf",
          label: "4 œufs",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "crème",
          label: "120 g de crème épaisse",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "tranches de pain",
          label: "4 tranches de pain",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [-0.5, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "ciboulette",
          label: "8 brins de ciboulette",
          at: [1.1, -0.5],
          note: [0.05, -0.21],
        },
      ],
      chapters: [
        {
          title: "Œufs cocotte",
          line: "Un bain-marie, dix minutes, et des mouillettes.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#fffaf0",
        baked: "#fffdf6",
        full: 0.4,
      },
      chapters: [
        {
          act: "remplir",
          step: "Garnir les ramequins",
          line: "Du beurre sur les parois, une cuillerée de crème au fond.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#fffaf0",
        baked: "#fffdf6",
        full: 0.8,
        bath: true,
        top: "œuf*1",
        topReach: 0,
        crest: -0.08,
      },
      chapters: [
        {
          act: "parsemer",
          step: "Casser les œufs",
          line: "Dans une tasse d’abord, puis on les fait glisser.",
          sign: "jaunes entiers",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 4,
          cols: 2,
          fill: "#fffaf0",
          baked: "#fffdf6",
          full: 0.8,
          bath: true,
          top: "œuf*1",
          topReach: 0,
          crest: -0.08,
        },
      },
      chapters: [
        {
          step: "Cuire au four",
          line: "À 180 °C, l’eau frémissante à mi-hauteur, 10 à 12 minutes.",
          sign: "blanc pris, jaune qui tremble",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mouillettes*12",
        cols: 4,
        on: "planche",
        turn: 0.2,
      },
      chapters: [
        {
          act: "deposer",
          step: "Griller les mouillettes",
          line: "Bien dorées, beurrées aussitôt, et coupées en bâtonnets.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 4,
        cols: 2,
        fill: "#fffaf0",
        baked: "#fffdf6",
        full: 0.8,
        on: "planche",
        top: "œuf*1",
        topReach: 0,
        crest: -0.08,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Servir sans attendre",
          line: "Ciboulette, un tour de poivre, et on trempe.",
        },
      ],
    },
  ],
});
