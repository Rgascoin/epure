import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      room: "sage",
      items: [
        { food: "lait", label: "30 cl de lait entier", at: [-1.75, -1.35], note: [-0.22, -0.04], tall: [0.02, -0.26] },
        {
          food: "farine",
          label: "200 g de farine de blé",
          at: [-0.5, -0.75],
          note: [-0.08, -0.25],
          tall: [0.03, -0.14],
        },
        {
          food: "farine de sarrasin",
          label: "50 g de sarrasin",
          at: [0.75, -0.8],
          note: [0.13, -0.22],
          tall: [0.06, -0.27],
        },
        { food: "œuf entier", label: "2 œufs", n: 2, at: [1.95, -0.5], note: [0.18, -0.1], tall: [0.02, -0.13] },
        { food: "crème", label: "200 g de crème", size: 1.2, at: [-1.85, 0.3], note: [-0.2, 0.07], tall: [0.02, 0.17] },
        {
          food: "saumon fumé",
          label: "200 g de saumon fumé",
          at: [-0.6, 0.75],
          note: [-0.12, 0.2],
          tall: [0.03, 0.27],
        },
        {
          food: "levure de boulanger",
          label: "7 g de levure",
          size: 0.9,
          at: [0.65, 0.7],
          note: [0.03, 0.22],
          tall: [0.05, 0.19],
        },
        {
          food: "aneth",
          label: "6 brins d’aneth",
          size: 0.8,
          at: [1.85, 0.7],
          note: [0.16, 0.16],
          tall: [-0.02, 0.26],
        },
      ],
      chapters: [{ title: "Blinis maison", line: "Une pâte levée au sarrasin, la crème, le saumon, l’aneth." }],
    },
    {
      set: "saladier",
      room: "sky",
      chapters: [
        {
          step: "Réveiller la levure",
          line: "Dans le lait à peine tiède, 35 °C, avec le sucre.",
          sign: "une fine mousse beige se forme",
          do: [
            { pour: "lait", level: 0.34 },
            { add: "levure de boulanger" },
            { blend: "#efe2c6", stir: 1, seconds: 1.6 },
            { rise: true, level: 0.38, cook: 0.1, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      room: "cream",
      chapters: [
        {
          step: "Mélanger la pâte",
          line: "Les deux farines, les jaunes, puis le lait peu à peu.",
          sign: "lisse et épaisse",
          do: [
            { add: ["farine", "farine de sarrasin"] },
            { add: "œuf*2" },
            { pour: "lait", level: 0.3 },
            { blend: "#e8d3a6", stir: 3, seconds: 3 },
          ],
        },
        {
          step: "Laisser lever",
          line: "Une heure sous un torchon, loin des courants d’air.",
          sign: "presque doublée, criblée de bulles",
          do: [{ rise: true, level: 0.62, cook: 0.1, seconds: 4 }],
        },
      ],
    },
    {
      set: "saladier",
      room: "cream",
      tool: "spatule",
      holds: [{ pour: "lait", level: 0.5 }],
      chapters: [
        {
          step: "Incorporer les blancs",
          line: "En deux fois, à la spatule, de bas en haut. Sans lisser.",
          do: [{ add: "blancs en neige*9" }, { blend: "#eedcb4", stir: 2.4, firm: 0.5, seconds: 3.6 }],
        },
      ],
    },
    {
      set: "blinis",
      chapters: [
        {
          step: "Cuire par fournées",
          act: "cuire",
          line: "Une cuillerée par blini. Deux minutes, puis une minute de l’autre côté.",
          sign: "les bulles crèvent, les bords sont mats",
        },
      ],
    },
    {
      set: "saladier",
      room: "sky",
      tool: "spatule",
      chapters: [
        {
          step: "Parfumer la crème",
          line: "Un zeste fin de citron, un peu de jus, deux tours de poivre.",
          do: [
            { pour: "crème", level: 0.3 },
            { add: "citron*3" },
            { sprinkle: "poivre" },
            { seconds: 0.5 },
            { blend: "#fdf5df", stir: 1.6, firm: 0.6, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "blinis",
      room: "rose",
      chapters: [
        {
          step: "Garnir au dernier moment",
          act: "garnir",
          line: "Crème, saumon, œufs de lump, aneth. À servir dans le quart d’heure.",
        },
      ],
    },
  ],
});
