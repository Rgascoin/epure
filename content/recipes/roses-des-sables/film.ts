import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "chocolat", label: "200 g de chocolat noir", at: [-1.05, 0.65, 0.2], size: 1.25, note: [-0.12, 0.2] },
        { food: "corn flakes", label: "90 g de corn flakes", at: [0.85, 0.2], size: 1.3, note: [0.14, 0.24] },
        { food: "beurre", label: "50 g de beurre", at: [-0.45, -0.7], size: 1.2, note: [-0.2, -0.14] },
      ],
      chapters: [{ title: "Roses des sables", line: "Trois ingrédients, sans four, à faire avec les enfants." }],
    },
    {
      set: "plaque",
      what: "rose",
      chapters: [
        { step: "Préparer la plaque", act: "papier", line: "Du papier cuisson, et de la place au réfrigérateur." },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      holds: [{ add: "chocolat*46" }, { add: "beurre*9" }],
      chapters: [
        {
          step: "Fondre au bain-marie",
          line: "Le saladier ne touche pas l’eau frémissante. Remuez à la spatule.",
          sign: "lisse et brillant",
          do: [
            { cook: 0.4, seconds: 1.4 },
            { blend: "#43230f", cook: 1, stir: 2.6, seconds: 4.8 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [{ pour: "chocolat fondu", level: 0.3 }],
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Cinq minutes hors du feu, en remuant une ou deux fois.",
          sign: "le bord du saladier est juste tiède",
          do: [{ cook: 0.1, stir: 1.2, seconds: 3.6 }],
        },
        {
          step: "Enrober les corn flakes",
          line: "En une fois. Soulevez depuis le fond, sans écraser.",
          sign: "plus un seul flocon jaune",
          do: [
            { add: "corn flakes*150", seconds: 1.6 },
            { coat: "#4b2716", stir: 2.6, seconds: 5 },
          ],
        },
      ],
    },
    {
      set: "plaque",
      what: "rose",
      chapters: [
        {
          step: "Former les roses",
          act: "poser",
          line: "Vingt petits tas, à la cuillère. Ne tassez pas : les pétales dépassent.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "roses",
      chapters: [
        {
          step: "Faire prendre au frais",
          line: "Une heure au réfrigérateur, sur la plaque.",
          sign: "elles se décollent d’un seul bloc",
        },
      ],
    },
    {
      set: "plaque",
      what: "rose",
      chapters: [
        { step: "Servir", act: "servir", line: "Fraîches. Le reste se garde au frais, dans une boîte fermée." },
      ],
    },
  ],
});
