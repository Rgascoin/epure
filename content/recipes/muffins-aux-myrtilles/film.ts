import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "myrtilles",
          label: "200 g de myrtilles",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "300 g de farine",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "20 cl de lait",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "150 g de sucre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Muffins aux myrtilles",
          line: "Deux saladiers, dix coups de maryse, et on arrête.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les secs",
          line: "Farine, sucre, levure, sel et zeste. Les myrtilles farinées à part.",
          do: [
            {
              add: ["farine*50", "sucre*26"],
              seconds: 1.3,
            },
            {
              stir: 2,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les liquides",
          line: "Les œufs, le lait, le beurre fondu tiède.",
          do: [
            {
              add: "œuf*2",
              seconds: 0.7,
            },
            {
              pour: "lait",
              level: 0.24,
              seconds: 1.3,
            },
            {
              pour: "beurre fondu",
              level: 0.28,
              seconds: 0.8,
            },
            {
              blend: "#f8e4a2",
              stir: 4,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f8e4a2",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.28,
        },
      ],
      chapters: [
        {
          step: "Réunir en quelques coups",
          line: "Une dizaine de tours, puis les myrtilles.",
          sign: "encore grumeleuse, c’est parfait",
          do: [
            {
              add: "farine*40",
              seconds: 1,
            },
            {
              blend: "#f6e2ac",
              stir: 2,
              seconds: 2,
              firm: 0.6,
            },
            {
              add: "myrtilles*30",
              seconds: 1,
            },
            {
              stir: 1,
              firm: 0.6,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "caissette",
        n: 12,
        cols: 4,
        fill: "#f6e2ac",
        baked: "#d9a251",
        full: 0.92,
        rise: 0.32,
        topReach: 0.15,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Remplir les caissettes",
          line: "Presque à ras, à la cuillère, et un peu de cassonade.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "caissette",
          n: 12,
          cols: 4,
          fill: "#f6e2ac",
          baked: "#d9a251",
          full: 0.92,
          rise: 0.32,
          top: "myrtilles*4",
          topReach: 0.15,
        },
      },
      chapters: [
        {
          step: "Finir à 180 °C",
          line: "Cinq minutes à 220 °C, puis quinze à dix-huit à 180 °C.",
          sign: "bombés, dorés, la lame sort sèche",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "caissette",
        n: 12,
        cols: 4,
        fill: "#f6e2ac",
        baked: "#d9a251",
        full: 0.92,
        rise: 0.32,
        top: "myrtilles*4",
        topReach: 0.15,
        on: "grille",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Démouler",
          line: "Cinq minutes dans le moule, puis sur une grille.",
        },
      ],
    },
  ],
});
