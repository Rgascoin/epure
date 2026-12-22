import { defineFilm } from "@/lib/film/script";

const sauce = "#4a2614";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "chocolat", label: "200 g de chocolat noir", at: [-1.05, 0.7, 0.2], size: 1.2, note: [-0.12, 0.2] },
        { food: "sucre", label: "1 c. à soupe de sucre", at: [1, 0.75], size: 0.8, note: [0.12, 0.2] },
        { food: "lait", label: "20 cl de lait entier", at: [-0.75, -0.75], note: [-0.24, -0.14] },
        { food: "crème", label: "10 cl de crème entière", at: [0.8, -0.65], size: 1.1, note: [0.24, -0.14] },
      ],
      chapters: [{ title: "Sauce au chocolat", line: "Dix minutes, une casserole, un saladier : rien d’autre." }],
    },
    {
      set: "planche",
      food: "chocolat",
      chop: true,
      chapters: [{ step: "Hacher le chocolat", line: "En morceaux de la taille d’un pois chiche, ou plus petits." }],
    },
    {
      set: "casserole",
      holds: [{ pour: "lait", level: 0.26 }],
      chapters: [
        {
          step: "Chauffer lait et crème",
          line: "Avec le sucre et le sel, et hors du feu avant la vraie ébullition.",
          sign: "de fines bulles sur les bords",
          do: [
            { pour: "crème", level: 0.4 },
            { add: "sucre", seconds: 1.4 },
            { cook: 0.5, stir: 1.8, seconds: 4 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [{ add: "chocolat*80" }],
      chapters: [
        {
          step: "Verser en deux fois",
          line: "La moitié du lait, une minute sans y toucher, puis de petits cercles au centre.",
          sign: "épaisse d’abord, puis lisse",
          do: [
            { pour: "lait", level: 0.24 },
            { cook: 0.3, seconds: 1.6 },
            { blend: sauce, stir: 3, seconds: 4.8 },
          ],
        },
        {
          step: "Détendre et servir",
          line: "Le reste du lait en filet, sans cesser de mélanger.",
          sign: "elle coule en ruban de la spatule",
          do: [
            { pour: "lait", level: 0.2 },
            { blend: "#54301b", stir: 2.6, seconds: 4 },
          ],
        },
      ],
    },
  ],
});
