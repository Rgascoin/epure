import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1 kg de pommes de terre",
          at: [-1.3, 0.5, 0.16],
          note: [-0.02, 0.24],
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [1.3, 0.85],
          note: [0.08, 0.21],
          size: 1.3,
        },
        {
          food: "lait",
          label: "25 cl de lait entier",
          at: [-1.9, -1.1],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "gros sel",
          label: "1 c. à soupe de gros sel",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
          size: 0.7,
        },
      ],
      chapters: [
        {
          title: "Purée de pommes de terre",
          line: "Cuites entières, épluchées brûlantes, et le beurre avant le lait.",
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      chapters: [
        {
          step: "Démarrer à l’eau froide",
          line: "Entières, avec leur peau. L’eau froide, le gros sel.",
          do: [
            {
              add: "pomme de terre entière*8",
              seconds: 1.6,
            },
            {
              pour: "eau",
              level: 0.6,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Cuire à petit frémissement",
          line: "Une demi-heure environ, selon la taille.",
          sign: "la lame ressort sans les soulever",
          do: [
            {
              cook: 0.6,
              seconds: 4.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "lait",
          level: 0.24,
        },
      ],
      chapters: [
        {
          step: "Préparer beurre et lait",
          line: "Le beurre en dés, au froid. Le lait chauffé au dernier moment.",
          sign: "de petites bulles au bord",
          do: [
            {
              cook: 0.5,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e3a6",
      holds: [
        {
          pour: "crème",
          level: 0.05,
        },
      ],
      chapters: [
        {
          step: "Passer au presse-purée",
          line: "Épluchées à chaud. Jamais au mixeur : elle deviendrait collante.",
          do: [
            {
              add: "dés de pomme de terre*30",
              seconds: 1.8,
            },
            {
              blend: "#f5e2a8",
              stir: 2,
              seconds: 2.8,
              firm: 0.8,
            },
          ],
        },
        {
          step: "Ajouter le beurre",
          line: "Froid, en trois fois, en remuant vivement.",
          sign: "brillante, un peu plus lourde",
          do: [
            {
              add: "beurre*8",
              seconds: 1.2,
            },
            {
              blend: "#f5de98",
              stir: 2.6,
              seconds: 3.4,
              firm: 0.75,
            },
          ],
        },
        {
          step: "Détendre au lait",
          line: "Chaud, en quatre ou cinq fois. On s’arrête à temps.",
          sign: "elle tombe en gros rubans",
          do: [
            {
              pour: "lait",
              level: 0.14,
              seconds: 2.2,
              blend: "#f6e2a2",
              stir: 2,
            },
            {
              stir: 2,
              firm: 0.55,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a2",
      holds: [
        {
          pour: "crème",
          level: 0.34,
        },
      ],
      chapters: [
        {
          title: "À table",
          line: "Tout de suite, avec une noix de beurre.",
          seconds: 5.4,
          do: [
            {
              stir: 1.2,
              firm: 0.6,
              seconds: 1.8,
            },
            {
              add: "beurre*3",
              seconds: 1,
            },
          ],
        },
      ],
    },
  ],
});
