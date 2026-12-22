import { defineFilm } from "@/lib/film/script";

const contents = { cover: "cake", colour: "#f8e294", crust: "#c08436", iced: "#fffdf6" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "citron",
          label: "2 citrons non traités",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          n: 2,
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0.1, 0.85],
          note: [0, 0.2],
          n: 3,
        },
        {
          food: "beurre",
          label: "90 g de beurre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "sucre",
          label: "230 g de sucre",
          at: [-1.35, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "farine",
          label: "180 g de farine",
          at: [0.05, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "crème",
          label: "8 cl de crème",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Cake au citron",
          line: "Le citron trois fois : dans la pâte, en sirop, en glaçage.",
        },
      ],
    },
    {
      set: "moule",
      contents: contents,
      prepare: ["papier"],
      empty: true,
      chapters: [
        {
          step: "Préparer four et moule",
          line: "Four à 170 °C, le moule chemisé, le beurre fondu puis tiédi.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter œufs et sucre",
          line: "Sur le sucre frotté de zeste. Trois minutes au batteur.",
          sign: "pâle et bien gonflé",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              add: "sucre",
              seconds: 1,
            },
            {
              blend: "#fbeeb0",
              cook: 1,
              firm: 0.25,
              seconds: 4.2,
            },
          ],
        },
        {
          step: "Ajouter crème et farine",
          line: "La crème au fouet, puis la farine tamisée avec la levure.",
          do: [
            {
              pour: "crème",
              level: 0.08,
              seconds: 1.9,
            },
            {
              add: "farine",
              seconds: 1.1,
            },
            {
              blend: "#f9e6a2",
              stir: 2.2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f9e6a2",
      holds: [
        {
          pour: "crème",
          level: 0.34,
        },
      ],
      chapters: [
        {
          step: "Ajouter le beurre",
          line: "En deux fois, en mélangeant doucement.",
          sign: "elle tombe en ruban épais",
          do: [
            {
              pour: "beurre fondu",
              level: 0.05,
              seconds: 1.9,
            },
            {
              blend: "#f8e294",
              stir: 2,
              firm: 0.2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents: contents,
      chapters: [
        {
          step: "Cuire le cake",
          line: "Un trait de beurre au centre, et il se fendra tout droit.",
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Cuire le cake",
          line: "Cinquante minutes, à mi-hauteur.",
          sign: "doré, fendu, la lame sèche",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "sirop",
          level: 0.14,
        },
      ],
      chapters: [
        {
          step: "Préparer le sirop",
          line: "Le jus et le sucre, jusqu’au premier frémissement. Versé sur le cake chaud.",
          sign: "le sucre est dissous",
          do: [
            {
              add: "sucre",
              seconds: 1.1,
            },
            {
              cook: 0.5,
              stir: 1.4,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser refroidir",
          line: "Imbibé de sirop, une heure sur la grille : le glaçage veut un cake froid.",
        },
        {
          step: "Glacer le cake",
          line: "Épais comme un miel froid. Il prend en une demi-heure.",
          seconds: 11,
        },
      ],
    },
  ],
});
