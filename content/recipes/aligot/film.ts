import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1,2 kg de pommes de terre",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          n: 4,
        },
        {
          food: "tome",
          label: "600 g de tome fraîche",
          at: [1.3, 0.85],
          note: [0.08, 0.21],
          size: 1.2,
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [-1.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [0, -0.5],
          note: [0, -0.2],
        },
        {
          food: "crème",
          label: "20 cl de crème épaisse",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Aligot",
          line: "Des pommes de terre, de la tome fraîche, et du muscle.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.62,
        },
      ],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "Départ à l’eau froide, avec l’ail et le gros sel.",
          sign: "la pointe du couteau entre sans forcer",
          do: [
            {
              add: ["pommes de terre vapeur*10", "gousses d’ail*2"],
              seconds: 1.6,
            },
            {
              cook: 0.8,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "tome*15",
        cols: 5,
        on: "planche",
        turn: 0.2,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Préparer la tome",
          line: "En lamelles de 5 mm. Fines, elles fondent vite et d’un seul coup.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Écraser bien chaud",
          line: "Égouttées, séchées un instant, puis passées au presse-purée.",
          do: [
            {
              add: "pulpe de pomme de terre*70",
              seconds: 1.8,
            },
            {
              blend: "#f8e6b0",
              stir: 3,
              seconds: 3.4,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      colour: "#f8e6b0",
      holds: [
        {
          pour: "aligot",
          level: 0.28,
        },
      ],
      chapters: [
        {
          step: "Ajouter beurre et crème",
          line: "À feu doux : le beurre morceau par morceau, puis la crème.",
          sign: "lisse et souple",
          do: [
            {
              add: "beurre*10",
              seconds: 1,
            },
            {
              pour: "crème",
              level: 0.34,
              seconds: 1.6,
              blend: "#f9e9ba",
              stir: 3,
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
      set: "casserole",
      tool: "spatule",
      colour: "#f9e9ba",
      holds: [
        {
          pour: "aligot",
          level: 0.4,
        },
      ],
      chapters: [
        {
          step: "Battre la tome en huit",
          line: "Par tiers, en soulevant la masse. On arrête dès qu’elle file.",
          sign: "elle se décolle et file",
          do: [
            {
              add: "tome*24",
              seconds: 1.6,
            },
            {
              cook: 0.5,
              stir: 6,
              seconds: 4.4,
              blend: "#f8e3a4",
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          line: "En rubans, dans des assiettes chaudes. Il raffermit en quelques minutes.",
          step: "Servir aussitôt",
          do: [
            {
              pour: "aligot",
              level: 0.62,
              seconds: 3.4,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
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
