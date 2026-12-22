import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "lait", label: "50 cl de lait entier", at: [-1.3, -0.4], note: [-0.2, -0.1], tall: [0.1, -0.2] },
        { food: "œuf", n: 5, label: "5 jaunes d’œufs", at: [-0.7, 0.9], note: [-0.12, 0.2] },
        { food: "sucre", label: "80 g de sucre", at: [1.3, 0.8], note: [0.1, 0.2] },
        { food: "vanille", label: "1 gousse de vanille", at: [1, -0.4], note: [0.22, -0.1] },
      ],
      chapters: [{ title: "Crème anglaise", line: "Du lait, des jaunes, et une température à ne jamais dépasser." }],
    },
    {
      set: "casserole",
      holds: [{ pour: "lait", level: 0.46 }],
      chapters: [
        {
          step: "Infuser la vanille",
          line: "La gousse et ses graines dans le lait. Au frémissement, on couvre hors du feu.",
          sign: "le lait sent la vanille",
          do: [{ add: "vanille*2" }, { cook: 0.5, stir: 1, seconds: 4.4 }],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger jaunes et sucre",
          line: "Au fouet, sans faire mousser : les bulles gêneraient pour juger la cuisson.",
          sign: "lisse, un peu plus pâle",
          do: [{ add: "œuf*5" }, { add: "sucre" }, { blend: "#f8d873", stir: 2.6, seconds: 3.6 }],
        },
        {
          step: "Verser le lait chaud",
          line: "Un tiers d’abord, pour réchauffer les jaunes doucement, puis le reste.",
          do: [
            { pour: "lait", level: 0.16 },
            { blend: "#f9e08c", stir: 1.6, seconds: 2 },
            { pour: "lait", level: 0.3 },
            { blend: "#fbeab0", stir: 2, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#fae6a4",
      holds: [{ pour: "lait", level: 0.46 }],
      chapters: [
        {
          step: "Cuire à la nappe",
          line: "Feu doux, à la spatule, en dessinant des 8. Jamais d’ébullition.",
          sign: "à 83 °C, elle nappe la spatule",
          do: [{ cook: 0.35, stir: 4, seconds: 7 }],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#fae6a4",
      chapters: [
        {
          step: "Filtrer et refroidir",
          line: "Aussitôt, à travers la passoire, dans un saladier froid. Tiède ou bien fraîche.",
        },
      ],
    },
  ],
});
