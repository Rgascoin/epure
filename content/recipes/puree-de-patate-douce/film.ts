import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "patates douces",
          label: "1 kg de patates douces",
          at: [-0.9, 0.85],
          note: [-0.08, 0.21],
          n: 3,
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [1.1, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "lait",
          label: "5 cl de lait",
          at: [-1.5, -0.95],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "épices",
          label: "1 pincée d’épices",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Purée de patate douce",
          line: "Rôties entières au four : le sucre se concentre, l’eau s’en va.",
        },
      ],
    },
    {
      set: "planche",
      food: "patate douce rôtie",
      peel: false,
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Après 55 minutes à 200 °C. Dix minutes, et la peau se détache seule.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e9893c",
      holds: [
        {
          pour: "crème",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Écraser",
          line: "La chair encore chaude, le beurre, le sel. À la fourchette.",
          sign: "un ruban épais",
          do: [
            {
              add: "patate douce*28",
              seconds: 1.7,
            },
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              blend: "#ea8c3e",
              stir: 3,
              seconds: 3.8,
              firm: 0.7,
            },
          ],
        },
        {
          step: "Goûter et ajuster",
          line: "Une pincée d’épice. Trop ferme ? Du lait chaud, par cuillerée.",
          do: [
            {
              pour: "lait",
              level: 0.05,
              seconds: 1.8,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              blend: "#ec9346",
              stir: 2.4,
              seconds: 3,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#ec9346",
      holds: [
        {
          pour: "crème",
          level: 0.34,
        },
      ],
      chapters: [
        {
          step: "Servir",
          line: "Bien chaude, un tour de poivre, une noisette de beurre.",
          do: [
            {
              stir: 1.2,
              firm: 0.6,
              seconds: 1.8,
            },
            {
              sprinkle: "poivre",
              seconds: 1.2,
            },
            {
              add: "beurre*3",
              seconds: 1,
            },
          ],
          seconds: 6.4,
        },
      ],
    },
  ],
});
