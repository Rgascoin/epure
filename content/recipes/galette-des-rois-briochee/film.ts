import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "500 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "125 g de beurre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "8 cl de lait",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "orange",
          label: "1 orange",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre perlé",
          label: "Du sucre perlé",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Galette des rois briochée",
          line: "Une nuit de patience, de la fleur d’oranger, du sucre en grains.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Délayer la levure",
          line: "Émiettée dans le lait tiède, cinq minutes.",
          sign: "de petites bulles apparaissent",
          do: [
            {
              pour: "lait",
              level: 0.14,
              seconds: 1.2,
            },
            {
              add: "levure de boulanger*10",
              seconds: 0.9,
            },
            {
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f7e3a8",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir la pâte",
          line: "Farine, sucre, œufs, fleur d’oranger, puis le beurre mou en trois fois.",
        },
        {
          act: "gonfler",
          step: "Première levée",
          line: "Une heure et demie à température ambiante.",
          sign: "elle double de volume",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "couronne briochée*1",
        cols: 1,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Former la couronne",
          line: "Une boule percée aux pouces, puis élargie en tournant. Et la fève.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "couronne briochée*1",
        cols: 1,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Laisser pousser",
          line: "Une heure et demie sous un torchon.",
          sign: "le doigt laisse une empreinte",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "couronne briochée*1",
        cols: 1,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "lustrer",
          step: "Dorer et sucrer",
          line: "Jaune et lait, au pinceau, sans appuyer.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "couronne briochée*1",
        cols: 1,
        on: "plaque",
        top: "sucre perlé*150",
        topReach: 0.74,
        topRing: 0.62,
        crest: 0.42,
      },
      cold: true,
      chapters: [
        {
          act: "parsemer",
          title: "Le sucre perlé",
          line: "En bandes sur la couronne, pendant que la dorure colle encore.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "couronne briochée*1",
          cols: 1,
          on: "plaque",
          top: "sucre perlé*150",
          topReach: 0.74,
          topRing: 0.62,
          crest: 0.42,
        },
      },
      chapters: [
        {
          step: "Cuire la brioche",
          line: "À mi-hauteur, vingt-cinq minutes.",
          sign: "brune, elle sonne creux",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "couronne briochée*1",
        cols: 1,
        on: "grille",
        top: "sucre perlé*150",
        topReach: 0.74,
        topRing: 0.62,
        crest: 0.42,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser refroidir",
          line: "Nappée de confiture tiède, puis trente minutes sur une grille.",
        },
      ],
    },
  ],
});
