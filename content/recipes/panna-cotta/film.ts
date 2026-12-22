import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "crème",
          label: "50 cl de crème entière",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.35,
          tall: [-0.08, 0.205],
        },
        {
          food: "fruits rouges",
          label: "300 g de fruits rouges",
          at: [0.2, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "sucre",
          label: "110 g de sucre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "10 cl de lait",
          at: [-1.5, -0.9],
          note: [-0.2, -0.12],
          tall: [0.06, -0.3],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [0, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "gélatine",
          label: "4 feuilles de gélatine",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Panna cotta",
          line: "De la crème à peine prise, et un coulis de fruits rouges.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Ramollir la gélatine",
          line: "Dix minutes dans l’eau très froide, une feuille à la fois.",
          sign: "souple comme un tissu mouillé",
          do: [
            {
              pour: "eau",
              level: 0.3,
              seconds: 2.2,
            },
            {
              add: "gélatine*4",
              seconds: 1.4,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser la vanille",
          line: "Crème, lait, sucre et vanille, jusqu’au frémissement.",
          do: [
            {
              pour: "crème",
              level: 0.42,
              seconds: 2.3,
            },
            {
              add: "vanille*1",
              seconds: 0.7,
            },
            {
              sprinkle: "sucre",
              seconds: 1,
            },
            {
              cook: 0.5,
              stir: 1.4,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Fondre la gélatine",
          line: "Essorée, dans la crème chaude, hors du feu.",
          sign: "plus aucun filament",
          do: [
            {
              off: true,
            },
            {
              add: "gélatine*4",
              seconds: 1.1,
            },
            {
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#fdf6e6",
      chapters: [
        {
          step: "Refroidir en remuant",
          line: "Un quart d’heure, le bol dans l’eau glacée.",
          sign: "elle nappe à peine la cuillère",
          do: [
            {
              pour: "crème",
              level: 0.32,
              seconds: 2.6,
            },
            {
              blend: "#fdf6e4",
              stir: 3,
              seconds: 3.6,
              firm: 0.15,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#fdf6e6",
      chapters: [
        {
          step: "Laisser prendre",
          line: "Six heures au moins, dans des ramequins ou des verrines.",
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b01e3c",
      holds: [
        {
          pour: "fruits rouges",
          level: 0.12,
        },
        {
          add: "fruits rouges*60",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Cuire le coulis",
          line: "Cinq minutes de frémissement, puis mixé et filtré.",
          sign: "les fruits s’effondrent",
          do: [
            {
              sprinkle: "sucre",
              seconds: 1,
            },
            {
              cook: 0.9,
              stir: 2,
              blend: "#a3182f",
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Démouler et servir",
          line: "Cinq secondes dans l’eau chaude, et elle glisse. Le coulis autour.",
          do: [
            {
              add: "panna cotta*1",
              seconds: 0.9,
            },
            {
              pour: "fruits rouges",
              level: 0.12,
              seconds: 2.2,
            },
            {
              add: ["fruits rouges*8", "menthe*3"],
              seconds: 0.9,
            },
          ],
          seconds: 7.6,
        },
      ],
    },
  ],
});
