import { defineFilm } from "@/lib/film/script";

const contents = { cover: "gateau", colour: "#4a2618", crust: "#38190d", height: 0.45, dusted: true } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "moule",
      items: [
        { food: "chocolat", label: "200 g de chocolat noir", size: 1.2, at: [-1.75, 0.75, 0.2], note: [-0.1, 0.2] },
        { food: "beurre", label: "150 g de beurre doux", size: 1.2, at: [-1.85, -0.5], note: [-0.22, -0.1] },
        { food: "œuf", n: 4, label: "4 œufs", at: [0.15, 0.95], note: [0, 0.2] },
        { food: "sucre", label: "140 g de sucre", at: [1.9, -0.45], note: [0.22, -0.1] },
        { food: "farine", label: "50 g de farine", size: 0.8, at: [1.85, 0.8], note: [0.1, 0.2] },
      ],
      chapters: [
        {
          title: "Gâteau au chocolat fondant",
          line: "Très peu de farine et une cuisson courte : le cœur reste fondant.",
        },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      holds: [{ add: "chocolat*46" }, { add: "beurre*12" }],
      chapters: [
        {
          step: "Faire fondre le chocolat",
          line: "Avec le beurre, sur une eau qui frémit à peine et que le saladier ne touche pas.",
          sign: "lisse et brillant",
          do: [
            { cook: 0.4, seconds: 1.4 },
            { blend: "#4a2614", cook: 1, stir: 2.6, seconds: 4.8 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter œufs et sucre",
          line: "Trois à quatre minutes au batteur, avec une pincée de fleur de sel.",
          sign: "il retombe en ruban",
          do: [{ add: "œuf*4" }, { add: "sucre" }, { blend: "#fbeec4", cook: 1, firm: 0.35, seconds: 4.4 }],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [{ pour: "crème", level: 0.3 }],
      chapters: [
        {
          step: "Assembler la pâte",
          line: "Le chocolat tiède puis la farine, à la maryse, du fond vers le haut.",
          sign: "plus de farine visible, on s’arrête",
          do: [
            { pour: "chocolat fondu", level: 0.18 },
            { blend: "#6a3d26", stir: 2.2, seconds: 3.6 },
            { add: "farine" },
            { blend: "#5f3521", stir: 2, seconds: 3.2 },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents,
      chapters: [{ step: "Cuire sans trop cuire", line: "La pâte va dans le moule beurré, puis on lisse." }],
    },
    {
      set: "four",
      contents,
      chapters: [
        {
          step: "Cuire sans trop cuire",
          line: "À 180 °C, de 22 à 25 minutes, pas davantage.",
          sign: "bords craquelés, centre tremblant",
        },
      ],
    },
    {
      set: "service",
      contents,
      chapters: [
        { step: "Laisser prendre", line: "Il retombe un peu, c’est normal. Démoulez-le au bout de vingt minutes." },
        {
          step: "Saupoudrer et servir",
          line: "Sucre glace, puis un couteau trempé dans l’eau chaude, essuyé entre chaque part.",
          seconds: 9.8,
        },
      ],
    },
  ],
});
