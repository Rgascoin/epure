import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "150 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "5 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 5,
          tall: [0.08, 0.3],
        },
        {
          food: "chocolat",
          label: "200 g de chocolat noir",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          size: 1.15,
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "12,5 cl de lait",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "100 g de beurre",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "boules de glace",
          label: "75 cl de glace vanille",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Profiteroles",
          line: "Des choux secs, de la glace, et du chocolat brûlant.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Faire bouillir le liquide",
          line: "L’eau, le lait, le beurre en dés. Il fond avant l’ébullition.",
          do: [
            {
              pour: "lait",
              level: 0.16,
              seconds: 1,
            },
            {
              add: "beurre*9",
              seconds: 0.8,
            },
            {
              cook: 0.6,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Verser la farine d’un coup",
          line: "Hors du feu, on mélange vivement, puis on dessèche.",
          sign: "une boule lisse, une pellicule au fond",
          do: [
            {
              add: "farine*44",
              seconds: 1,
            },
            {
              blend: "#f6e2a8",
              stir: 4,
              seconds: 3,
              firm: 0.9,
              cook: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a8",
      holds: [
        {
          pour: "œufs battus",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Ajouter les œufs",
          line: "Battus, en quatre ou cinq fois, énergiquement.",
          sign: "elle retombe en bec",
          do: [
            {
              pour: "œufs battus",
              level: 0.28,
              seconds: 1.6,
            },
            {
              stir: 4,
              firm: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâte à choux*20",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher les choux",
          line: "La poche bien verticale, des boules de 3,5 cm.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "pâte à choux*20",
          cols: 5,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire sans ouvrir",
          line: "Vingt-cinq à trente minutes, à 180 °C.",
          sign: "dorés, même dans les fentes",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "choux dorés*20",
        cols: 5,
        on: "grille",
      },
      chapters: [
        {
          act: "patienter",
          step: "Sécher puis refroidir",
          line: "Dix minutes four entrouvert, puis sur une grille.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la sauce chocolat",
          line: "La crème frémissante sur le chocolat haché.",
          sign: "lisse et brillante",
          do: [
            {
              add: "chocolat*26",
              seconds: 1,
            },
            {
              pour: "crème",
              level: 0.24,
              seconds: 1.5,
            },
            {
              blend: "#4a2616",
              stir: 3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les amandes",
          line: "À sec, trois à quatre minutes, en remuant.",
          sign: "elles sentent bon",
          do: [
            {
              add: "amandes effilées*60",
              seconds: 1,
            },
            {
              cook: 0.55,
              stir: 3,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Garnir au dernier moment",
          line: "Un chou, une boule de glace, et la sauce qui coule dessus.",
          do: [
            {
              add: "choux dorés*3",
              seconds: 1.1,
            },
            {
              add: "boules de glace*2",
              seconds: 0.9,
            },
            {
              pour: "chocolat fondu",
              level: 0.16,
              seconds: 1.4,
            },
            {
              add: "amandes effilées*16",
              seconds: 0.8,
            },
            {
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
