import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1,5 kg de pommes de terre",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "graisse de canard",
          label: "80 g de graisse",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "ail",
          label: "8 gousses d’ail",
          at: [2.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "thym",
          label: "6 brins de thym",
          at: [0, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "gros sel",
          label: "1 c. à soupe de gros sel",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pommes de terre rôties au four",
          line: "Précuites, secouées, puis saisies dans la graisse brûlante.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "demi-pommes de terre*12",
        cols: 4,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Couper les pommes de terre",
          line: "Lavées, avec la peau. En deux dans la longueur.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Précuire 8 minutes",
          line: "Départ à l’eau froide, huit minutes de frémissement.",
          sign: "les arêtes s’arrondissent",
          do: [
            {
              add: "demi-pommes de terre*12",
              seconds: 1.3,
            },
            {
              cook: 0.2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Égoutter et secouer",
          line: "Trois minutes à fumer, puis on secoue fort, couvercle tenu.",
          sign: "la surface devient pâteuse",
          do: [
            {
              add: "demi-pommes de terre*12",
              done: 0.2,
              seconds: 1.2,
            },
            {
              flip: true,
            },
            {
              flip: true,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["demi-pommes de terre*22"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Enrober de graisse brûlante",
          line: "Dans le plat sorti du four. Elles doivent grésiller.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["demi-pommes de terre*22"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Rôtir sans y toucher",
          line: "À 220 °C, 25 minutes, sans ouvrir.",
          sign: "le dessous se décolle tout seul",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["demi-pommes de terre*22", "gousses d’ail*8", "thym*8"],
        cover: "nu",
        before: 0.6,
      },
      chapters: [
        {
          step: "Retourner avec ail et thym",
          line: "Puis vingt minutes encore.",
          sign: "dorées et croustillantes",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["demi-pommes de terre*22", "gousses d’ail*8", "thym*8"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Saler et servir",
          line: "Fleur de sel, et l’ail à presser hors de sa peau.",
        },
      ],
    },
  ],
});
