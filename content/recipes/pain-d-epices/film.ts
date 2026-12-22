import { defineFilm } from "@/lib/film/script";

const contents = { cover: "cake", colour: "#9c7048" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "lait", label: "15 cl de lait", at: [-2.5, -1.5], note: [-0.24, -0.06], tall: [0.02, -0.3] },
        { food: "farine de seigle", label: "125 g de farine de seigle", at: [-0.75, -0.75], note: [-0.02, -0.2] },
        { food: "farine", label: "125 g de farine de blé", at: [0.8, -0.8], note: [0.24, -0.14] },
        { food: "épices", at: [2, -0.35] },
        { food: "orange", at: [-2.05, -0.15] },
        { food: "œuf", n: 2, label: "2 œufs", at: [-1.75, 1], note: [-0.06, 0.18] },
        { food: "cassonade", label: "80 g de cassonade", at: [-0.45, 0.9], note: [0, 0.23] },
        { food: "beurre", at: [0.6, 0.5] },
        { food: "miel", label: "250 g de miel liquide", at: [1.6, 0.85, 0.2], size: 1.25, note: [0.12, 0.18] },
      ],
      chapters: [{ title: "Pain d’épices au miel", line: "Du seigle, un quart de miel, et une cuisson douce." }],
    },
    {
      set: "moule",
      contents,
      empty: true,
      chapters: [
        {
          step: "Préchauffer et chemiser",
          line: "Four à 160 °C. Une bande de papier dépasse : elle servira à démouler.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Tiédir le miel",
          line: "Miel, lait, cassonade et beurre, sur feu doux. Sans bouillir.",
          sign: "le sucre ne crisse plus",
          do: [
            { pour: "miel", level: 0.24 },
            { pour: "lait", level: 0.42 },
            { add: "beurre*6" },
            { blend: "#c08d52", cook: 0.4, stir: 2, seconds: 3.6 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les poudres",
          line: "Les deux farines, la levure, les épices et le zeste d’orange.",
          do: [
            { add: ["farine", "farine de seigle"] },
            { add: ["épices", "levure chimique"] },
            { blend: "#d6b68c", stir: 1.6, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      holds: [{ pour: "farine de seigle", level: 0.22 }],
      chapters: [
        {
          step: "Assembler la pâte",
          line: "Les œufs fouettés dans le miel tiède, puis le tout sur les poudres.",
          sign: "elle retombe en ruban lourd",
          do: [
            { pour: "miel tiède", level: 0.38 },
            { blend: "#9c7048", stir: 2.6, seconds: 3.8 },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents,
      chapters: [{ step: "Cuire doucement", line: "La pâte va dans le moule chemisé." }],
    },
    {
      set: "four",
      contents,
      chapters: [
        { step: "Cuire doucement", line: "À 160 °C, à mi-hauteur, une petite heure.", sign: "la lame ressort sèche" },
      ],
    },
    {
      set: "service",
      contents,
      chapters: [
        { step: "Refroidir", line: "Dix minutes dans le moule, puis une heure sur la grille." },
        {
          step: "Emballer et patienter",
          line: "Bien emballé jusqu’au lendemain, il devient plus souple et se tranche net.",
        },
      ],
    },
  ],
});
