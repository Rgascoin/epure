import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "250 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "5 œufs",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "205 g de sucre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "75 cl de lait",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "crème",
          label: "25 cl de crème",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Flan pâtissier",
          line: "Une pâte brisée, une crème vanillée, et des taches brunes.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.62,
        baked: "#f0bf58",
        level: 0.95,
        swell: 0.05,
        spots: 0.75,
        shine: 0.75,
        heart: "#fbe6a6",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "Un grand disque de 3 mm, descendu dans l’angle sans l’étirer.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Chauffer le lait vanillé",
          line: "Le lait, la crème, la moitié du sucre, et la gousse grattée.",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.4,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Fouetter œufs et fécule",
          line: "Avec le reste du sucre, sans un grumeau.",
          do: [
            {
              add: "œuf*4",
              seconds: 0.9,
            },
            {
              add: ["sucre*26", "fécule*20"],
              seconds: 1,
            },
            {
              blend: "#f6d880",
              stir: 4,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#fae5a4",
      holds: [
        {
          pour: "lait",
          level: 0.45,
        },
      ],
      chapters: [
        {
          step: "Épaissir la crème",
          line: "À feu moyen, le fouet racle les bords et le fond.",
          sign: "elle épaissit, le fouet marque",
          do: [
            {
              cook: 0.6,
              stir: 6,
              seconds: 4,
              firm: 0.55,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.62,
        fill: "#fbe7a8",
        baked: "#f0bf58",
        level: 0.95,
        swell: 0.05,
        spots: 0.75,
        shine: 0.75,
        heart: "#fbe6a6",
      },
      baked: 0,
      chapters: [
        {
          act: "verser",
          step: "Garnir",
          line: "Bouillante, sur le fond glacé. Les petites bosses feront les taches.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fbe7a8",
          baked: "#f0bf58",
          level: 0.95,
          swell: 0.05,
          spots: 0.75,
          shine: 0.75,
          heart: "#fbe6a6",
        },
      },
      chapters: [
        {
          step: "Cuire",
          line: "Tout en bas du four, 55 minutes à 180 °C.",
          sign: "brun foncé par endroits, le centre tremble",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.62,
        fill: "#fbe7a8",
        baked: "#f0bf58",
        level: 0.95,
        swell: 0.05,
        spots: 0.75,
        shine: 0.75,
        heart: "#fbe6a6",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser refroidir",
          line: "Une heure sur une grille, dans son moule. Il retombe un peu.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fbe7a8",
          baked: "#f0bf58",
          level: 0.95,
          swell: 0.05,
          spots: 0.75,
          shine: 0.75,
          heart: "#fbe6a6",
        },
        before: 1,
      },
      chapters: [
        {
          step: "Réfrigérer",
          line: "Quatre heures au moins, idéalement une nuit.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.62,
          fill: "#fbe7a8",
          baked: "#f0bf58",
          level: 0.95,
          swell: 0.05,
          spots: 0.75,
          shine: 0.75,
          heart: "#fbe6a6",
        },
      },
      chapters: [
        {
          title: "À table",
          line: "De belles parts hautes, au couteau trempé dans l’eau chaude.",
        },
      ],
    },
  ],
});
