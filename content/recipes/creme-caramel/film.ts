import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "50 cl de lait",
          at: [0.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Crème caramel",
          line: "Quatre ingrédients, et le geste du démoulage.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "sirop",
          level: 0.13,
        },
      ],
      chapters: [
        {
          step: "Cuire le caramel",
          line: "Sucre et eau, sans remuer. On fait seulement tourner la casserole.",
          sign: "ambré, puis on s’arrête",
          do: [
            {
              add: "sucre*60",
              seconds: 1.3,
            },
            {
              cook: 0.8,
              seconds: 1.6,
              blend: "#e2a640",
            },
            {
              cook: 1,
              seconds: 2.4,
              blend: "#a24e16",
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 6,
        cols: 3,
        fill: "#a24e16",
        full: 0.16,
      },
      chapters: [
        {
          act: "remplir",
          step: "Napper les ramequins",
          line: "Aussitôt, une cuillerée chacun. Il durcit en quelques secondes.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser le lait",
          line: "La vanille fendue et grattée. Un frémissement, puis on couvre.",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.6,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger œufs et sucre",
          line: "Sans faire mousser, puis le lait tiède en filet.",
          do: [
            {
              add: "œuf*4",
              seconds: 1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.9,
            },
            {
              blend: "#f6d376",
              stir: 3,
              seconds: 2,
            },
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.9,
              blend: "#f9e2a4",
              stir: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 6,
        cols: 3,
        fill: "#f8dc98",
        baked: "#f3cf80",
        full: 0.85,
        bath: true,
      },
      chapters: [
        {
          act: "remplir",
          step: "Filtrer et remplir",
          line: "À travers une passoire, sur le caramel durci. Sans mousse.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 6,
          cols: 3,
          fill: "#f8dc98",
          baked: "#f3cf80",
          full: 0.85,
          bath: true,
        },
      },
      chapters: [
        {
          step: "Cuire au bain-marie",
          line: "De l’eau très chaude à mi-hauteur, 35 à 40 minutes.",
          sign: "le centre bouge d’un seul bloc",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 6,
          cols: 3,
          fill: "#f8dc98",
          baked: "#f3cf80",
          full: 0.85,
        },
        before: 1,
      },
      chapters: [
        {
          step: "Réfrigérer",
          line: "Quatre heures au moins, une nuit si possible. Le caramel se liquéfie.",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      stack: true,
      chapters: [
        {
          step: "Démouler",
          line: "Une lame autour, l’assiette dessus, et on retourne d’un geste.",
          do: [
            {
              add: "crème caramel*1",
              seconds: 1.6,
            },
            {
              seconds: 3.2,
            },
          ],
        },
      ],
    },
  ],
});
