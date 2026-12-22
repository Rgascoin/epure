import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "fruits rouges",
          label: "500 g de fruits rouges",
          at: [-1, 0.85],
          note: [-0.08, 0.21],
          size: 1,
        },
        {
          food: "sucre",
          label: "80 g de sucre",
          at: [0.95, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "citron",
          label: "1 c. à soupe de citron",
          at: [0.2, -0.5],
          note: [0.04, -0.2],
          n: 1,
        },
      ],
      chapters: [
        {
          title: "Coulis de fruits rouges",
          line: "Trois ingrédients, cinq minutes de feu, une passoire.",
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b01e3c",
      holds: [
        {
          pour: "fruits rouges",
          level: 0.16,
        },
        {
          add: "fruits rouges*70",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Cuire à gros bouillons",
          line: "Avec le sucre, en remuant, puis cinq minutes de vrai bouillon.",
          sign: "le jus nappe la cuillère",
          do: [
            {
              add: "sucre",
              seconds: 1.4,
            },
            {
              cook: 1,
              stir: 2.4,
              blend: "#a3182f",
              seconds: 5,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#a3182f",
      holds: [
        {
          pour: "sirop",
          level: 0.36,
        },
        {
          add: "fruits rouges*40",
          done: 0.9,
        },
      ],
      chapters: [
        {
          step: "Mixer brièvement",
          line: "Hors du feu, par impulsions, le pied bien au fond.",
          sign: "une purée fluide",
          do: [
            {
              blend: "#ac1c36",
              stir: 4,
              cook: 0.3,
              seconds: 5,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#b01e3a",
      chapters: [
        {
          step: "Filtrer et citronner",
          line: "À la passoire, en pressant : il ne reste que les pépins.",
          do: [
            {
              pour: "fruits rouges",
              level: 0.24,
              seconds: 3,
            },
            {
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#a81c36",
      chapters: [
        {
          step: "Filtrer et citronner",
          line: "Au frais, une fois refroidi.",
        },
      ],
    },
  ],
});
