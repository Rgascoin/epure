import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "250 g de chocolat noir",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "140 g de beurre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "30 cl de crème",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "œuf",
          label: "1 œuf",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "sucre glace",
          label: "70 g de sucre glace",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte au chocolat",
          line: "Un fond bien cuit, une ganache, et rien d’autre.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler la pâte",
          line: "Le beurre froid du bout des doigts : un sable fin, puis une boule.",
          sign: "plus un morceau de beurre",
          do: [
            {
              add: ["farine*50", "sucre glace*14"],
              seconds: 1.2,
            },
            {
              add: "beurre*18",
              seconds: 1,
            },
            {
              blend: "#f4e4bb",
              stir: 4,
              seconds: 3,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f4e4bb",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Une heure au frais, en disque, bien emballée.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        baked: "#3e2014",
        level: 0.88,
        swell: 0,
        shine: 0.95,
        heart: "#4a2818",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "Étalée à 3 mm, bien appuyée dans les angles, puis au congélateur.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Papier, billes de cuisson jusqu’en haut, et au four.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          baked: "#3e2014",
          level: 0.88,
          swell: 0,
          shine: 0.95,
          heart: "#4a2818",
        },
        before: 0.25,
      },
      chapters: [
        {
          step: "Dorer le fond",
          line: "Sans les billes, dix à douze minutes.",
          sign: "doré partout, centre compris",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Verser la crème",
          line: "Frémissante, par tiers, en petits cercles depuis le centre.",
          sign: "brillante, élastique",
          do: [
            {
              add: "chocolat*30",
              seconds: 1,
            },
            {
              pour: "crème",
              level: 0.28,
              seconds: 1.9,
            },
            {
              blend: "#4a2818",
              stir: 4,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Ajouter le beurre",
          line: "Quand la ganache est tiède, jusqu’à ce qu’il disparaisse.",
          do: [
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              blend: "#472616",
              stir: 3,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        fill: "#4a2818",
        baked: "#3e2014",
        level: 0.88,
        swell: 0,
        shine: 0.95,
        heart: "#4a2818",
      },
      baked: 0.9,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          step: "Garnir et laisser prendre",
          line: "Jusqu’à 2 mm du bord, puis deux heures à température ambiante.",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          fill: "#4a2818",
          baked: "#3e2014",
          level: 0.88,
          swell: 0,
          shine: 0.95,
          heart: "#4a2818",
        },
      },
      chapters: [
        {
          step: "Servir",
          line: "Vingt minutes hors du froid : elle retrouve son brillant.",
        },
      ],
    },
  ],
});
