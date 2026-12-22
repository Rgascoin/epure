import { defineFilm } from "@/lib/film/script";

const contents = { cover: "cake", colour: "#d8b277", crust: "#8a5028" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "banane",
          label: "3 bananes très mûres",
          at: [-1.35, 0.85],
          note: [-0.06, 0.25],
          n: 3,
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          n: 2,
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "farine",
          label: "220 g de farine",
          at: [-1.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "cassonade",
          label: "120 g de vergeoise",
          at: [0.25, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "cerneaux de noix",
          label: "80 g de noix",
          at: [1.65, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Banana bread",
          line: "Des bananes presque noires, et le moins de gestes possible.",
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
          step: "Préchauffer et chemiser",
          line: "Four à 170 °C. Le papier dépasse : il servira de poignées.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "fouet",
      chapters: [
        {
          step: "Écraser les bananes",
          line: "À la fourchette, en laissant quelques morceaux.",
          do: [
            {
              add: "banane*26",
              seconds: 1.6,
            },
            {
              blend: "#f0dba0",
              stir: 2.4,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Mélanger beurre, sucre, œufs",
          line: "Beurre fondu tiède, vergeoise, œufs, vanille.",
          sign: "épais, un peu grumeleux",
          do: [
            {
              pour: "beurre fondu",
              level: 0.1,
              seconds: 1.9,
            },
            {
              add: "cassonade",
              seconds: 1,
            },
            {
              add: "œuf*2",
              seconds: 0.9,
            },
            {
              blend: "#e2c083",
              stir: 2.6,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e2c083",
      holds: [
        {
          pour: "crème",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Incorporer la farine",
          line: "On soulève la pâte, et l’on s’arrête dès que la farine a disparu.",
          sign: "plus de farine sèche",
          do: [
            {
              add: ["farine", "épices"],
              seconds: 1.3,
            },
            {
              blend: "#dcb97e",
              stir: 2,
              seconds: 3.4,
            },
            {
              add: "cerneaux de noix*16",
              seconds: 1.1,
            },
            {
              stir: 1.2,
              seconds: 2,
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
          line: "La pâte dans le moule, le dessus bien lissé.",
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Cuire le cake",
          line: "Une heure, à mi-hauteur, porte fermée.",
          sign: "bombé, la lame presque sèche",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser refroidir",
          line: "Un quart d’heure dans le moule, une heure sur la grille.",
        },
        {
          step: "Trancher",
          line: "Au couteau à pain, en sciant doucement. Encore meilleur demain.",
        },
      ],
    },
  ],
});
