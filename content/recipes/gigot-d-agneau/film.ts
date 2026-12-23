import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "gigot",
          label: "1 gigot de 2,2 kg",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.6,
          tall: [-0.08, 0.205],
        },
        {
          food: "ail",
          label: "12 gousses d’ail",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "gros sel",
          label: "De la fleur de sel",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "thym",
          label: "Thym et romarin",
          at: [0.5, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Gigot d’agneau rôti à l’ail",
          line: "Un four brûlant, puis de la douceur, puis du repos.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gigot*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Préchauffer et parer",
          line: "Le four à 230 °C. On retire l’excès de gras, pas tout.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gigot*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
        top: "ail*12",
        topReach: 0.34,
        topLong: 1.3,
      },
      cold: true,
      chapters: [
        {
          act: "parsemer",
          step: "Piquer d’ail",
          line: "Une douzaine d’entailles, un bâtonnet dans chacune.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["gigot*1", "gousses d’ail*8", "thym*8"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Huiler et assaisonner",
          line: "Le côté bombé en haut, les herbes et l’ail en chemise autour.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["gigot*1", "gousses d’ail*8", "thym*8"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Saisir à 230 °C",
          line: "Quinze minutes.",
          sign: "la surface grésille et blondit",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["gigot*1", "gousses d’ail*8", "thym*8"],
        cover: "nu",
        before: 0.5,
      },
      chapters: [
        {
          step: "Baisser et arroser",
          line: "À 180 °C, un fond d’eau, et le jus à la cuillère, trois fois.",
          sign: "rosé : 55 °C à cœur",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "gigot*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
        high: true,
      },
      baked: 0.9,
      chapters: [
        {
          act: "patienter",
          step: "Laisser reposer",
          line: "Vingt minutes sous l’aluminium, sans serrer.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "bouillon",
          level: 0.1,
        },
      ],
      chapters: [
        {
          step: "Déglacer le jus",
          line: "L’ail confit écrasé, un verre d’eau, et on gratte les sucs.",
          sign: "il nappe la cuillère",
          do: [
            {
              add: "gousses d’ail*5",
              seconds: 0.9,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 3.2,
              reduce: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Découper le gigot",
          line: "La noix d’abord, en tranches fines jusqu’à l’os.",
          do: [
            {
              add: "tranches de gigot*4",
              seconds: 1.4,
            },
            {
              add: "gousses d’ail*3",
              done: 0.9,
              seconds: 0.8,
            },
            {
              pour: "fond de veau",
              level: 0.05,
              seconds: 1,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              seconds: 1.8,
            },
          ],
        },
      ],
    },
  ],
});
