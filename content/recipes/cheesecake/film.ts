import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "fromage blanc",
          label: "900 g de cream cheese",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "biscuits digestive",
          label: "200 g de biscuits",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "80 g de beurre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Cheesecake",
          line: "Cuit au bain-marie, refroidi lentement, dense et lisse.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.6,
        dough: "#c89a5c",
        crust: "#a8763e",
        baked: "#fae3b2",
        level: 0.96,
        swell: 0.07,
        spots: 0.12,
        shine: 0.3,
        heart: "#fdf1d2",
      },
      chapters: [
        {
          act: "foncer",
          step: "Cuire la base",
          line: "Les biscuits en sable, le beurre fondu, tassés au fond. Douze minutes.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Lisser le fromage",
          line: "À vitesse lente, avec le sucre, la farine et le sel.",
          sign: "plus un seul grumeau",
          do: [
            {
              pour: "fromage blanc",
              level: 0.2,
              seconds: 1.5,
            },
            {
              add: ["sucre*30", "farine*12"],
              seconds: 1,
            },
            {
              blend: "#fdf5e2",
              stir: 4,
              seconds: 2.6,
              firm: 0.4,
            },
          ],
        },
        {
          step: "Ajouter les œufs",
          line: "Un par un, sans incorporer d’air.",
          do: [
            {
              add: "œuf*4",
              seconds: 1.2,
            },
            {
              blend: "#fdf0cc",
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Finir l’appareil",
          line: "La crème aigre, la vanille, le zeste et un peu de citron.",
          do: [
            {
              pour: "crème",
              level: 0.38,
              seconds: 1.4,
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
      set: "tarte",
      tart: {
        height: 0.6,
        dough: "#c89a5c",
        crust: "#a8763e",
        fill: "#fdf3da",
        baked: "#fae3b2",
        level: 0.96,
        swell: 0.07,
        spots: 0.12,
        shine: 0.3,
        heart: "#fdf1d2",
      },
      baked: 0.6,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          title: "Sur la base refroidie",
          line: "On lisse, puis on tapote le moule pour chasser l’air.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.6,
          dough: "#c89a5c",
          crust: "#a8763e",
          fill: "#fdf3da",
          baked: "#fae3b2",
          level: 0.96,
          swell: 0.07,
          spots: 0.12,
          shine: 0.3,
          heart: "#fdf1d2",
        },
        before: 0.3,
      },
      chapters: [
        {
          step: "Cuire au bain-marie",
          line: "À 160 °C, 65 à 75 minutes, de l’eau jusqu’à mi-hauteur.",
          sign: "le centre tremble encore",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.6,
        dough: "#c89a5c",
        crust: "#a8763e",
        fill: "#fdf3da",
        baked: "#fae3b2",
        level: 0.96,
        swell: 0.07,
        spots: 0.12,
        shine: 0.3,
        heart: "#fdf1d2",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Décoller et laisser tiédir",
          line: "Une lame fine le long de la paroi, puis deux heures sur une grille.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "tarte",
        tart: {
          height: 0.6,
          dough: "#c89a5c",
          crust: "#a8763e",
          fill: "#fdf3da",
          baked: "#fae3b2",
          level: 0.96,
          swell: 0.07,
          spots: 0.12,
          shine: 0.3,
          heart: "#fdf1d2",
        },
        before: 1,
      },
      chapters: [
        {
          step: "Laisser prendre au froid",
          line: "Huit heures, idéalement une nuit. Il devient dense et se tient.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Préparer le coulis",
          line: "Les fruits rouges et le sucre, cinq minutes à feu moyen.",
          sign: "ils éclatent, le jus nappe",
          do: [
            {
              add: "framboises*36",
              seconds: 1.1,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              pour: "fruits rouges",
              level: 0.14,
              seconds: 1,
            },
            {
              cook: 0.6,
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.6,
          dough: "#c89a5c",
          crust: "#a8763e",
          fill: "#fdf3da",
          baked: "#fae3b2",
          level: 0.96,
          swell: 0.07,
          spots: 0.12,
          shine: 0.3,
          heart: "#fdf1d2",
        },
      },
      chapters: [
        {
          step: "Démouler et servir",
          line: "Un grand couteau trempé dans l’eau chaude, essuyé à chaque part.",
        },
      ],
    },
  ],
});
