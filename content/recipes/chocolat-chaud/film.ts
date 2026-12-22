import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "lait", label: "50 cl de lait entier", at: [-1.5, -0.45], note: [-0.2, -0.1], tall: [0.1, -0.2] },
        { food: "chocolat", label: "80 g de chocolat noir", at: [-1, 0.85, 0.2], note: [-0.1, 0.2] },
        { food: "cacao", label: "1 c. à soupe de cacao", at: [0.75, 0.85], size: 0.9, note: [0.06, 0.2] },
        { food: "crème", label: "10 cl de crème, bien froide", at: [1.3, -0.4], note: [0.16, -0.12] },
        { food: "sucre", at: [0.1, -0.3], size: 0.75 },
      ],
      chapters: [{ title: "Chocolat chaud", line: "Deux grandes tasses, du vrai chocolat, et une chantilly minute." }],
    },
    {
      set: "saladier",
      room: "sky",
      chapters: [
        {
          step: "Monter la chantilly",
          line: "La crème bien froide et le sucre glace, au batteur. Puis au frais.",
          sign: "des pointes souples",
          do: [
            { pour: "crème", level: 0.22 },
            { sprinkle: "sucre" },
            { blend: "#fffaf0", stir: 7, firm: 0.9, cook: 1, rise: true, level: 0.36, seconds: 5.4 },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "chocolat",
      chop: true,
      chapters: [
        { step: "Hacher le chocolat", line: "En petits éclats. À côté, le cacao et le sucre se mélangent à sec." },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [{ pour: "lait", level: 0.46 }],
      chapters: [
        {
          step: "Chauffer le lait",
          line: "Sur feu moyen, jusqu’au frémissement. Il ne doit pas bouillir.",
          sign: "de petites bulles au bord",
          do: [{ cook: 0.5, seconds: 4 }],
        },
        {
          step: "Fondre hors du feu",
          line: "Chocolat, cacao, sucre. On compte jusqu’à trente, puis on fouette.",
          sign: "plus un éclat au fond",
          do: [
            { off: true },
            { add: ["chocolat*40", "cacao"], seconds: 1.6 },
            { blend: "#6d4029", stir: 3, seconds: 4.6 },
          ],
        },
        {
          step: "Fouetter jusqu’à mousser",
          line: "Feu doux, d’un vif mouvement de poignet. Il frissonne, sans bouillonner.",
          sign: "une mousse fine",
          do: [{ cook: 0.52, blend: "#75462e", stir: 5, seconds: 5 }],
        },
      ],
    },
    {
      set: "tasse",
      room: "rose",
      colour: "#75462e",
      chapters: [
        {
          step: "Servir tout de suite",
          line: "Dans des tasses chaudes, avec une belle cuillerée de chantilly.",
          seconds: 8.4,
          do: [
            { pour: "lait", level: 0.86, seconds: 2.8 },
            { add: "chantilly*3" },
            { sprinkle: "cacao", seconds: 1.5 },
          ],
        },
      ],
    },
  ],
});
