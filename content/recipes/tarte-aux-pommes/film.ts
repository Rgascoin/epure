import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme",
          label: "8 pommes",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 5,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "250 g de farine",
          at: [0.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "150 g de beurre",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "confiture d’abricot",
          label: "De la confiture d’abricot",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte aux pommes",
          line: "Une compote dessous, une rosace dessus.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler la pâte",
          line: "Farine, sucre, sel, et le beurre froid du bout des doigts.",
          sign: "un sable grossier",
          do: [
            {
              add: ["farine*50", "sucre*10"],
              seconds: 1.2,
            },
            {
              add: "beurre*18",
              seconds: 1,
            },
            {
              blend: "#f4e4bb",
              stir: 4,
              seconds: 3,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Cuire la compote",
          line: "À couvert, à feu doux, avec un peu d’eau et la vanille.",
          sign: "les morceaux s’écrasent tout seuls",
          do: [
            {
              add: "dés de pomme*46",
              seconds: 1.3,
            },
            {
              pour: "eau",
              level: 0.05,
              seconds: 0.7,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 1.8,
            },
            {
              blend: "#ecc872",
              stir: 3,
              seconds: 2.4,
              cook: 0.6,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        baked: "#e3b45a",
        level: 0.6,
        swell: 0.02,
        shine: 0.6,
        heart: "#ecc872",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "À 3 mm, bien appuyée dans les angles, puis au froid.",
        },
        {
          act: "lester",
          step: "Précuire à blanc",
          line: "Quinze minutes sous les billes, puis cinq à découvert.",
        },
      ],
    },
    {
      set: "planche",
      food: "pomme",
      peel: true,
      chapters: [
        {
          step: "Trancher les pommes",
          line: "Épluchées, en lamelles de 2 mm, et du jus de citron.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#eecb78",
        baked: "#e3b45a",
        level: 0.6,
        swell: 0.02,
        shine: 0.6,
        heart: "#ecc872",
        pieces: "lamelles de pomme*90",
        pattern: "rosace",
      },
      baked: 0.5,
      cooked: 0,
      chapters: [
        {
          act: "ranger",
          step: "Former la rosace",
          line: "Sur la compote, en cercles serrés, de l’extérieur vers le centre.",
          seconds: 8.4,
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          fill: "#eecb78",
          baked: "#e3b45a",
          level: 0.6,
          swell: 0.02,
          shine: 0.6,
          heart: "#ecc872",
          pieces: "lamelles de pomme*90",
          pattern: "rosace",
        },
        before: 0.3,
      },
      chapters: [
        {
          step: "Beurrer et cuire",
          line: "Un peu de beurre fondu et de sucre, puis 35 à 40 minutes à 180 °C.",
          sign: "le bord des lamelles dore",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#eecb78",
        baked: "#e3b45a",
        level: 0.6,
        swell: 0.02,
        shine: 0.6,
        heart: "#ecc872",
        pieces: "lamelles de pomme*90",
        pattern: "rosace",
      },
      baked: 1,
      chapters: [
        {
          act: "napper",
          step: "Napper",
          line: "La confiture tiède au pinceau, en tapotant.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          fill: "#eecb78",
          baked: "#e3b45a",
          level: 0.6,
          swell: 0.02,
          shine: 0.6,
          heart: "#ecc872",
          pieces: "lamelles de pomme*90",
          pattern: "rosace",
        },
      },
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Trente minutes sur une grille. Brûlante, la compote coulerait.",
        },
        {
          title: "À table",
          line: "Tiède, avec une boule de glace ou rien du tout.",
        },
      ],
    },
  ],
});
