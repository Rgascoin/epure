import { defineFilm } from "@/lib/film/script";

const contents = { cover: "gateau", colour: "#f8e6ae", height: 0.85, dusted: true } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "moule",
      items: [
        { food: "farine", label: "210 g de farine" },
        { food: "sucre", label: "200 g de sucre" },
        { food: "yaourt", label: "1 yaourt nature" },
        { food: "œuf", n: 3, label: "3 œufs" },
        { food: "huile", label: "6 cl d’huile neutre" },
        "levure chimique",
        "beurre",
      ],
      chapters: [{ title: "Gâteau au yaourt", line: "Le pot de yaourt sert de mesure : pas besoin de balance." }],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter œufs et sucre",
          line: "Deux minutes au fouet, avec une pincée de sel.",
          sign: "le mélange pâlit et mousse",
          do: [{ add: "œuf*3" }, { add: "sucre" }, { blend: "#fbeab0", cook: 1, seconds: 3 }],
        },
        {
          step: "Ajouter yaourt et huile",
          line: "Le yaourt, puis l’huile en filet, sans cesser de fouetter.",
          sign: "une pâte lisse et brillante",
          do: [
            { pour: "yaourt", level: 0.2 },
            { pour: "huile", level: 0.08 },
            { blend: "#fdf1cc", seconds: 2.4 },
          ],
        },
        {
          step: "Incorporer la farine",
          line: "Une vingtaine de tours suffit : trop mélanger rend le gâteau compact.",
          do: [{ add: ["farine", "levure chimique"] }, { blend: "#f8e6ae", stir: 2 }],
        },
      ],
    },
    { set: "moule", contents, chapters: [{ step: "Cuire le gâteau", line: "La pâte va dans le moule beurré." }] },
    {
      set: "four",
      contents,
      chapters: [{ step: "Cuire le gâteau", line: "À 180 °C, sans ouvrir la porte.", sign: "la lame ressort sèche" }],
    },
    {
      set: "service",
      contents,
      chapters: [
        { step: "Démouler le gâteau", line: "Dix minutes dans le moule, puis une lame fine sur le pourtour." },
        {
          step: "Laisser refroidir",
          line: "Une demi-heure sur la grille, le sucre glace, puis huit parts.",
          seconds: 9.8,
        },
      ],
    },
  ],
});
