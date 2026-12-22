import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "chocolat", label: "200 g de chocolat noir", size: 1.2, at: [-1.75, 0.8, 0.2], note: [-0.1, 0.2] },
        { food: "œuf", n: 6, label: "6 œufs", at: [1.05, 0.95], note: [0.08, 0.2] },
        { food: "sucre", label: "30 g de sucre", size: 0.8, at: [1.2, -0.45], note: [0.2, -0.1] },
        { food: "beurre", label: "20 g de beurre", at: [-1, -0.45], note: [-0.2, -0.1] },
      ],
      chapters: [{ title: "Mousse au chocolat", line: "Pas de crème : ce sont les blancs en neige qui la portent." }],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      holds: [{ add: "chocolat*46" }, { add: "beurre*4" }],
      chapters: [
        {
          step: "Fondre le chocolat",
          line: "Sur une eau qui frémit à peine. Le saladier ne la touche pas.",
          sign: "lisse et brillant",
          do: [
            { cook: 0.4, seconds: 1.4 },
            { blend: "#43230f", cook: 1, stir: 2.6, seconds: 4.8 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      holds: [{ pour: "chocolat fondu", level: 0.26 }],
      chapters: [
        {
          step: "Incorporer les jaunes",
          line: "Dans le chocolat juste tiède, un par un, en fouettant.",
          sign: "toujours lisse et brillant",
          do: [
            { add: "œuf*3" },
            { blend: "#532c16", stir: 2, seconds: 2.6 },
            { add: "œuf*3" },
            { blend: "#5e3219", stir: 2, seconds: 2.8 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      room: "sky",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Vitesse moyenne, une pincée de sel. Quand ils moussent, le sucre en pluie.",
          sign: "un petit bec souple au bout du fouet",
          do: [
            { pour: "blanc d’œuf", level: 0.16 },
            { blend: "#fbf8e8", stir: 4, firm: 0.3, rise: true, level: 0.34, seconds: 3.4 },
            { sprinkle: "sucre" },
            { blend: "#fffdf8", stir: 5, firm: 0.9, rise: true, level: 0.5, seconds: 4 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#5e3219",
      holds: [{ pour: "chocolat fondu", level: 0.3 }],
      chapters: [
        {
          step: "Détendre le chocolat",
          line: "Un quart des blancs, mélangé franchement : il assouplit la masse.",
          do: [{ add: "blancs en neige*4" }, { blend: "#714530", stir: 2.4, seconds: 3.4 }],
        },
        {
          step: "Incorporer délicatement",
          line: "Le reste en deux fois : passez sous la masse, ramenez-la vers le haut.",
          sign: "plus de traces blanches, on s’arrête",
          do: [
            { add: "blancs en neige*9", seconds: 1.4 },
            { blend: "#80523b", stir: 2.2, firm: 0.5, seconds: 4.6 },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#7a4c35",
      chapters: [{ step: "Laisser prendre", line: "Six heures au moins, filmée. Une nuit, c’est encore mieux." }],
    },
  ],
});
