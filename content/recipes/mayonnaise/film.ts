import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "huile", label: "20 cl d’huile neutre", at: [-1.3, -1.1], note: [-0.24, -0.1], tall: [0.02, -0.3] },
        {
          food: "vinaigre",
          label: "1 c. à café de vinaigre",
          at: [1.3, -1.1],
          size: 0.85,
          note: [0.22, -0.14],
          tall: [0.02, -0.27],
        },
        { food: "œuf", label: "1 jaune d’œuf", at: [-1.1, 0.65], size: 1.5, note: [-0.1, 0.18] },
        { food: "moutarde", label: "1 c. à café de moutarde", at: [0.95, 0.55], size: 1.2, note: [0.12, 0.2] },
        { food: "sel", at: [0, 0.15], size: 1.1 },
      ],
      chapters: [{ title: "Mayonnaise maison", line: "Un jaune, de l’huile, un fouet, et cinq minutes devant soi." }],
    },
    {
      set: "saladier",
      room: "sky",
      holds: [{ pour: "eau", level: 0.72 }],
      chapters: [
        {
          step: "Tempérer l’œuf",
          line: "Cinq minutes dans l’eau tiède : un jaune froid prend mal.",
          do: [{ add: "œuf entier*1" }, { cook: 0.1, seconds: 3 }],
        },
      ],
    },
    {
      set: "saladier",
      scale: 1.35,
      chapters: [
        {
          step: "Fouetter jaune et moutarde",
          line: "Le jaune, la moutarde, le sel. Trente secondes au fouet.",
          sign: "une crème lisse, un peu plus claire",
          do: [{ add: ["œuf*1", "moutarde*2"] }, { sprinkle: "sel" }, { blend: "#f2c64a", stir: 3, seconds: 3 }],
        },
        {
          step: "Verser goutte à goutte",
          line: "Une goutte après l’autre, sans cesser de fouetter.",
          sign: "le fouet laisse des sillons",
          do: [{ pour: "huile", drip: true, level: 0.12, blend: "#f4d265", stir: 5, firm: 0.35, seconds: 5.4 }],
        },
        {
          step: "Poursuivre en filet",
          line: "La base est prise : le reste de l’huile, en filet très fin.",
          sign: "elle tient en pointe au bout du fouet",
          do: [
            { pour: "huile", level: 0.26, blend: "#f5da7c", stir: 5, firm: 0.8, seconds: 4.8 },
            { stir: 1.4, firm: 1, seconds: 1.8 },
          ],
        },
        {
          step: "Assaisonner",
          line: "Le vinaigre : elle blanchit et s’assouplit un peu, c’est normal.",
          do: [
            { pour: "vinaigre", level: 0.02 },
            { blend: "#f7e39a", stir: 2.4, firm: 0.85, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#f7e08e",
      chapters: [
        {
          step: "Garder au frais",
          line: "En pot fermé, aussitôt. Elle se finit le lendemain au plus tard.",
        },
      ],
    },
  ],
});
