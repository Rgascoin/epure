import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "marron", label: "450 g de marrons cuits", size: 1.15, at: [-1.3, 0.85], note: [-0.1, 0.23] },
        { food: "lardons", label: "100 g de lardons fumés", at: [1.3, 0.8], note: [0.1, 0.2] },
        { food: "oignon", label: "1 oignon", at: [0.1, 0.95], note: [0.075, 0.2] },
        { food: "bouillon", label: "80 cl de bouillon", size: 1.2, at: [-1.25, -0.6], note: [-0.2, -0.1] },
        { food: "crème", label: "15 cl de crème entière", at: [1.3, -0.5], note: [0.18, -0.1] },
        { food: "beurre", at: [0.15, -0.4] },
      ],
      chapters: [{ title: "Velouté de châtaignes", line: "Trois quarts d’heure, et une entrée de fête." }],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer l’oignon",
          line: "Dans le beurre, cinq minutes, sans le laisser colorer.",
          do: [
            { add: "beurre*5", seconds: 1 },
            { cook: 0.25, seconds: 1.3 },
            { add: "oignon*40", seconds: 1.4 },
            { cook: 0.62, stir: 1.8, seconds: 3.6 },
          ],
        },
        {
          step: "Ajouter les marrons",
          line: "Émiettés, sauf les plus beaux, gardés pour la fin.",
          sign: "une odeur de noisette grillée",
          do: [
            { add: "marron*30", seconds: 1.5 },
            { cook: 0.55, stir: 2, seconds: 3.6 },
          ],
        },
        {
          step: "Mouiller et cuire",
          line: "Le bouillon chaud, puis vingt minutes à couvert, feu doux.",
          do: [
            { pour: "bouillon", level: 0.42 },
            { cook: 0.72, seconds: 4 },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      holds: [
        { pour: "bouillon", level: 0.48 },
        { add: "marron*28", done: 0.8 },
      ],
      chapters: [
        {
          step: "Mixer longuement",
          line: "Hors du feu, avec la crème.",
          sign: "parfaitement lisse et brillant",
          do: [
            { pour: "crème", level: 0.54 },
            { blend: "#b98c5e", stir: 5, cook: 0.4, seconds: 5.6 },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les lardons",
          line: "À sec, sur feu moyen. On garde leur gras dans la poêle.",
          do: [{ add: "lardons*30" }, { cook: 1, stir: 1, seconds: 4.2 }],
        },
        {
          step: "Dorer les marrons",
          line: "Dans ce gras, en morceaux, jusqu’à ce qu’ils dorent de tous côtés.",
          do: [{ add: "marron*8" }, { cook: 1, stir: 2, seconds: 3.8 }],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#b98c5e",
      chapters: [
        {
          step: "Servir",
          line: "Brûlant, et aussitôt : la garniture reste croustillante.",
          seconds: 8.4,
          do: [
            { pour: "bouillon", level: 0.66, seconds: 2.8 },
            { add: "marron*3" },
            { add: "lardons*14" },
            { add: "ciboulette*14" },
          ],
        },
      ],
    },
  ],
});
