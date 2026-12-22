import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "beurre", label: "30 g de beurre", at: [-0.75, 0.8, 0.2], note: [-0.12, 0.2] },
        { food: "farine", label: "30 g de farine", at: [0.95, 0.75], note: [0.12, 0.2] },
        { food: "lait", label: "50 cl de lait froid", at: [-1.5, -0.35], note: [-0.2, -0.1], tall: [0.1, -0.2] },
        { food: "muscade", label: "un peu de muscade", at: [1.15, -0.4], note: [0.22, -0.08] },
      ],
      chapters: [
        {
          step: "Tout peser d’abord",
          line: "Une fois le roux lancé, on ne quitte plus le feu. Le lait reste au froid.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "beurre fondu", level: 0.06 }],
      chapters: [
        {
          step: "Faire fondre le beurre",
          line: "Feu moyen, sans le colorer. Quand il mousse, la farine d’un coup.",
          sign: "une pâte lisse qui se détache du fond",
          do: [
            { add: "beurre*6", seconds: 1.2 },
            { cook: 0.4, seconds: 2.2 },
            { add: "farine", seconds: 1.4 },
            { blend: "#f3dc9c", stir: 2.2, seconds: 4 },
          ],
        },
        {
          step: "Cuire le roux",
          line: "Sans arrêter de remuer : il mousse, sent le biscuit et reste blond très pâle.",
          do: [{ cook: 0.6, stir: 2, seconds: 4.4 }],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [{ pour: "beurre fondu", level: 0.07 }],
      chapters: [
        {
          step: "Verser le lait froid",
          line: "En trois fois, au fouet, jusque dans les angles de la casserole.",
          sign: "lisse avant chaque ajout",
          do: [
            { pour: "lait", level: 0.18, blend: "#f6e6b8", seconds: 2.4 },
            { stir: 1.6, seconds: 2.4 },
            { pour: "lait", level: 0.42, blend: "#fbf1d6", seconds: 2.6 },
            { stir: 1.8, seconds: 2.6 },
          ],
        },
        {
          step: "Porter à ébullition",
          line: "On fouette jusqu’aux premiers bouillons : elle épaissit d’un coup.",
          do: [{ cook: 0.8, stir: 2.4, seconds: 4.6 }],
        },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "crème", level: 0.4 }],
      chapters: [
        {
          step: "Laisser frémir",
          line: "Feu doux, à la spatule cette fois, en raclant le fond.",
          sign: "elle nappe le dos de la cuillère",
          do: [{ cook: 0.55, stir: 2.4, seconds: 5 }],
        },
        {
          step: "Assaisonner",
          line: "Hors du feu : sel, poivre, muscade. Et l’on goûte.",
          do: [{ off: true }, { sprinkle: "sel" }, { sprinkle: "poivre", seconds: 1.6 }, { stir: 1.4 }],
        },
      ],
    },
  ],
});
