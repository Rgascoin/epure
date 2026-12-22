import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "lait", label: "20 cl de lait entier", at: [-1.95, -1.2], note: [-0.18, -0.06], tall: [0.02, -0.27] },
        {
          food: "pain de mie",
          label: "8 tranches de pain de mie",
          at: [-0.35, -0.6, -0.15],
          note: [0, -0.24],
          tall: [0.02, -0.2],
        },
        { food: "comté", label: "120 g de comté", size: 1.15, at: [1.5, -0.5], note: [0.18, -0.14], tall: [0, -0.2] },
        {
          food: "jambon",
          label: "4 tranches de jambon",
          at: [-1.2, 0.75],
          note: [-0.12, 0.2],
          tall: [-0.02, 0.14],
        },
        { food: "beurre", label: "60 g de beurre doux", at: [0.35, 0.85], note: [0.02, 0.2], tall: [0.02, 0.27] },
        {
          food: "farine",
          label: "20 g de farine",
          size: 0.9,
          at: [1.65, 0.75],
          note: [0.15, 0.17],
          tall: [0.02, 0.2],
        },
      ],
      chapters: [{ title: "Croque-monsieur", line: "Une vraie béchamel, du comté, et vingt minutes devant soi." }],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [{ pour: "beurre fondu", level: 0.05 }],
      chapters: [
        {
          step: "Faire le roux",
          line: "Le beurre fondu, la farine d’un coup, puis le fouet, une à deux minutes.",
          sign: "il mousse et sent le biscuit, sans colorer",
          do: [
            { add: "farine", seconds: 1.5 },
            { blend: "#f1d998", cook: 0.5, stir: 2, seconds: 3.6 },
          ],
        },
        {
          step: "Lier au lait",
          line: "Le lait froid en une fois, sans cesser de fouetter. Sel, poivre, muscade.",
          sign: "épaisse, de grosses bulles lentes",
          do: [
            { pour: "lait", level: 0.36 },
            { blend: "#f9eed3", cook: 0.7, stir: 3, seconds: 4.4 },
          ],
        },
      ],
    },
    {
      set: "croque",
      room: "sage",
      chapters: [
        { step: "Beurrer le pain", act: "beurrer", line: "Une seule face, jusqu’aux bords : c’est elle qui dorera." },
        {
          step: "Garnir les croques",
          act: "monter",
          line: "Béchamel, fromage, jambon, fromage. On referme, beurre vers le haut.",
        },
      ],
    },
    {
      set: "croque",
      chapters: [
        {
          step: "Dorer au four",
          act: "griller",
          line: "À 220 °C : 8 minutes, on retourne, puis 4 à 5 minutes de plus.",
          sign: "doré des deux côtés, le fromage file",
        },
      ],
    },
    {
      set: "croque",
      room: "ochre",
      chapters: [
        { step: "Servir aussitôt", act: "couper", line: "En deux, dans la diagonale, avec une salade verte." },
      ],
    },
  ],
});
