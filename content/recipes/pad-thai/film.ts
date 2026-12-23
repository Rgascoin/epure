import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "nouilles de riz",
          label: "250 g de nouilles de riz",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "crevettes",
          label: "300 g de crevettes",
          at: [0, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "tofu",
          label: "200 g de tofu ferme",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "tamarin",
          label: "60 g de tamarin",
          at: [-1.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "pousses de soja",
          label: "200 g de soja",
          at: [-0.4, -0.5],
          note: [-0.02, -0.2],
        },
        {
          food: "cacahuètes",
          label: "60 g de cacahuètes",
          at: [0.9, -0.5],
          note: [0.05, -0.2],
        },
        {
          food: "citron vert",
          label: "2 citrons verts",
          at: [2, -0.5],
          note: [0.2, -0.1],
          n: 2,
        },
      ],
      chapters: [
        {
          title: "Pad thaï",
          line: "Tout est coupé avant. Ensuite, cinq minutes de feu vif.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [
        {
          pour: "eau",
          level: 0.35,
        },
      ],
      chapters: [
        {
          step: "Tremper les nouilles",
          line: "Trente minutes à l’eau tiède. Jamais bouillante.",
          sign: "elles plient sans casser",
          do: [
            {
              add: "nouilles de riz*50",
              seconds: 1.6,
            },
            {
              stir: 1,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Préparer la sauce",
          line: "Tamarin, sucre de palme et sauce poisson, à feu doux.",
          do: [
            {
              pour: "tamarin",
              level: 0.14,
              seconds: 1.2,
            },
            {
              pour: "nuoc-mâm",
              level: 0.2,
              seconds: 0.9,
            },
            {
              cook: 0.4,
              stir: 3,
              seconds: 2.6,
              blend: "#7a4216",
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer le tofu",
          line: "Le wok fume, l’huile, puis le tofu. On le retourne peu.",
          sign: "doré sur toutes les faces",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 0.8,
            },
            {
              add: "tofu*24",
              seconds: 1,
            },
            {
              cook: 0.7,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir les crevettes",
          line: "Ail, échalote, puis les crevettes. Une minute de chaque côté.",
          sign: "roses et recourbées",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 0.7,
            },
            {
              add: ["ail*12", "échalote*14"],
              seconds: 0.8,
            },
            {
              add: "crevettes*16",
              seconds: 1,
            },
            {
              cook: 0.7,
              stir: 2,
              seconds: 2,
            },
          ],
        },
        {
          step: "Ajouter nouilles et sauce",
          line: "On remue sans arrêt : les nouilles boivent la sauce.",
          sign: "souples et brillantes",
          do: [
            {
              add: "nouilles sautées*46",
              seconds: 1.5,
            },
            {
              pour: "tamarin",
              level: 0.06,
              seconds: 1,
            },
            {
              cook: 0.8,
              stir: 4,
              seconds: 2.6,
              reduce: 0.3,
            },
          ],
        },
        {
          step: "Brouiller les œufs",
          line: "Sur le côté du wok, vingt secondes sans toucher, puis on mêle.",
          do: [
            {
              add: "omelette*22",
              seconds: 1,
            },
            {
              cook: 0.9,
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Finir et servir",
          line: "Tofu, soja, verts d’oignon. Trente secondes à peine.",
          sign: "le soja croque encore",
          do: [
            {
              add: "tofu*18",
              done: 0.7,
              seconds: 0.8,
            },
            {
              add: ["pousses de soja*30", "oignon nouveau*20"],
              seconds: 1,
            },
            {
              cook: 0.95,
              stir: 2,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          title: "À table",
          line: "Cacahuètes, citron vert, et du piment à part.",
          seconds: 7.6,
          do: [
            {
              add: "nouilles sautées*46",
              seconds: 1.2,
            },
            {
              add: ["crevettes*7", "tofu*9"],
              done: 0.7,
              seconds: 1,
            },
            {
              add: ["pousses de soja*14", "cacahuètes*24"],
              seconds: 0.9,
            },
            {
              add: "citron vert*3",
              seconds: 0.7,
            },
          ],
        },
      ],
    },
  ],
});
