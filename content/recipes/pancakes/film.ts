import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "250 g de farine",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "30 cl de lait",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "levure chimique",
          label: "11 g de levure",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sirop d’érable",
          label: "Du sirop d’érable",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pancakes moelleux",
          line: "Quelques grumeaux, un peu de repos : c’est tout le secret.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les ingrédients secs",
          line: "Farine, levure, sucre et sel. Puis un puits au centre.",
          do: [
            {
              add: ["farine*50", "levure chimique*8", "sucre*16"],
              seconds: 1.4,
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
      set: "saladier",
      chapters: [
        {
          step: "Mélanger les liquides",
          line: "Œufs et lait au fouet, puis le beurre fondu en filet.",
          do: [
            {
              add: "œuf*2",
              seconds: 0.8,
            },
            {
              pour: "lait",
              level: 0.26,
              seconds: 1.2,
            },
            {
              blend: "#f8e3a8",
              stir: 3,
              seconds: 1.8,
            },
            {
              pour: "beurre fondu",
              level: 0.3,
              seconds: 1.1,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      colour: "#f8e3a8",
      holds: [
        {
          pour: "lait",
          level: 0.28,
        },
      ],
      chapters: [
        {
          step: "Assembler sans trop mélanger",
          line: "On s’arrête dès que la farine a disparu.",
          sign: "quelques petits grumeaux",
          do: [
            {
              add: "farine*40",
              seconds: 1,
            },
            {
              blend: "#f8e6b4",
              stir: 3,
              seconds: 3,
              firm: 0.45,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f8e6b4",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Quinze minutes, couverte. Des bulles viennent en surface.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire la première face",
          line: "Une louche au centre, sans étaler, et sans y toucher.",
          sign: "des bulles crèvent et restent ouvertes",
          do: [
            {
              add: "pancakes*3",
              seconds: 1,
            },
            {
              cook: 0.5,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Retourner et finir",
          line: "D’un geste franc. On ne l’écrase pas.",
          sign: "il gonfle encore",
          do: [
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      stack: true,
      chapters: [
        {
          step: "Servir en pile",
          line: "Bien chauds, avec du sirop et des fruits.",
          do: [
            {
              add: "pancakes*6",
              done: 0.75,
              seconds: 2.2,
            },
            {
              add: "myrtilles*12",
              seconds: 0.9,
            },
            {
              pour: "sirop d’érable",
              level: 0.12,
              seconds: 1.4,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
  ],
});
