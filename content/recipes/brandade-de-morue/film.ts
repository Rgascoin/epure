import { defineFilm } from "@/lib/film/script";

const contents = { cover: "gratin", colour: "#f6e8c2", mash: true, cheese: false, brimming: 0.13 } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        {
          food: "pomme de terre",
          label: "600 g de pommes de terre",
          at: [-2, 0.5, 0.16],
          note: [-0.02, 0.24],
          tall: [-0.02, 0.205],
        },
        {
          food: "morue",
          label: "600 g de morue salée",
          at: [0.6, 0.8],
          size: 1.1,
          note: [0.03, 0.24],
          tall: [0.03, 0.3],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [2.4, 0.75],
          note: [0.09, 0.17],
          tall: [0.09, 0.205],
        },
        {
          food: "lait",
          label: "20 cl de lait",
          at: [-3.1, -0.95],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "huile",
          label: "15 cl d’huile d’olive",
          at: [2.7, -0.95],
          note: [0.22, -0.12],
          tall: [0, -0.27],
        },
      ],
      chapters: [
        {
          title: "Brandade de morue",
          line: "Vingt-quatre heures de dessalage, puis tout va assez vite.",
        },
      ],
    },
    {
      set: "saladier",
      holds: [
        {
          pour: "eau",
          level: 0.34,
        },
      ],
      chapters: [
        {
          step: "Dessaler la morue",
          line: "Vingt-quatre heures au frais, en changeant l’eau trois ou quatre fois.",
          do: [
            {
              add: "morue*3",
              seconds: 1.4,
            },
            {
              cook: 0.1,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#d3dfd8",
      holds: [
        {
          pour: "eau",
          level: 0.7,
        },
      ],
      chapters: [
        {
          step: "Pocher sans bouillir",
          line: "Dix minutes : l’eau tremble, jamais plus.",
          sign: "des lamelles nacrées",
          do: [
            {
              add: "morue*4",
              seconds: 1.3,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 0.4,
              seconds: 3,
            },
          ],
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
          step: "Cuire les pommes de terre",
          line: "Départ à l’eau froide, sans sel : la morue en apporte assez.",
          sign: "la pointe entre sans résister",
          do: [
            {
              add: "dés de pomme de terre*24",
              seconds: 1.5,
            },
            {
              cook: 0.66,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "huile",
          level: 0.14,
        },
      ],
      chapters: [
        {
          step: "Tiédir l’huile et le lait",
          line: "L’ail dans l’huile, au plus doux. Le lait à part.",
          sign: "l’ail reste blanc",
          do: [
            {
              add: "ail*20",
              seconds: 1.1,
            },
            {
              cook: 0.2,
              stir: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f8efd8",
      holds: [
        {
          pour: "crème",
          level: 0.05,
        },
      ],
      chapters: [
        {
          step: "Monter la brandade",
          line: "L’huile à l’ail en filet, puis le lait, en alternant et en battant fort.",
          sign: "blanche et crémeuse",
          do: [
            {
              add: "morue effeuillée*34",
              seconds: 1.4,
            },
            {
              pour: "huile",
              level: 0.08,
              seconds: 1.9,
            },
            {
              blend: "#f8efd8",
              stir: 2.6,
              seconds: 2.6,
              firm: 0.5,
            },
            {
              pour: "lait",
              level: 0.08,
              seconds: 1.6,
            },
            {
              stir: 2,
              firm: 0.6,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Ajouter les pommes de terre",
          line: "En purée, en deux fois. On goûte avant de saler.",
          sign: "souple, elle tient à la cuillère",
          do: [
            {
              add: "dés de pomme de terre*16",
              seconds: 1.3,
            },
            {
              blend: "#f7e9c2",
              stir: 2.4,
              seconds: 3,
              firm: 0.65,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      contents: contents,
      chapters: [
        {
          step: "Gratiner au four",
          line: "Étalée, striée à la fourchette, un peu de chapelure.",
          seconds: 8,
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Gratiner au four",
          line: "Vingt minutes à 200 °C.",
          sign: "doré, les bords frémissent",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          title: "À table",
          line: "Aussitôt, avec une salade verte.",
        },
      ],
      beside: ["salade"],
    },
  ],
});
