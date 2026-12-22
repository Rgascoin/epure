import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poulet",
          label: "1,2 kg de hauts de cuisse",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "yaourt",
          label: "250 g de yaourt",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "poivron",
          label: "1 poivron rouge",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "2 oignons rouges",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "citron",
          label: "1 citron",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Brochettes de poulet marinées",
          line: "Du yaourt, du citron, des épices : le reste se fait au frais.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "poulet*20",
        cols: 5,
        on: "planche",
      },
      chapters: [
        {
          act: "deposer",
          step: "Tailler le poulet",
          line: "Des cubes de 3 à 4 cm, réguliers, sans le plus gros du gras.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Préparer la marinade",
          line: "Yaourt, zeste et jus de citron, ail, huile, paprika et cumin.",
          do: [
            {
              pour: "yaourt",
              level: 0.2,
              seconds: 1.5,
            },
            {
              add: "ail*10",
              seconds: 0.8,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              blend: "#f0c08c",
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Mariner au frais",
          line: "Le poulet bien enrobé, à couvert. Deux heures au moins.",
          do: [
            {
              add: "poulet*44",
              seconds: 1.6,
            },
            {
              stir: 2,
              seconds: 2.6,
              coat: "#eeb984",
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "brochettes*6",
        cols: 2,
        on: "planche",
        turn: 0,
      },
      chapters: [
        {
          act: "deposer",
          step: "Monter les brochettes",
          line: "Poulet, oignon et poivron en alternance, sans les serrer.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "brochettes*4",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Griller les brochettes",
          line: "Un quart de tour toutes les 3 minutes, à feu vif.",
          sign: "bien dorées de partout",
          do: [
            {
              cook: 0.45,
              seconds: 3,
            },
            {
              flip: true,
            },
            {
              cook: 0.95,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Vérifier et servir",
          line: "74 °C au centre du plus gros morceau. Le jus est clair.",
          sign: "la chair blanche à cœur",
          do: [
            {
              poke: true,
            },
            {
              off: true,
              seconds: 1.4,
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
          line: "Tout de suite, avec un quartier de citron.",
          seconds: 7.6,
          do: [
            {
              add: "salade*20",
              seconds: 1,
            },
            {
              add: "brochettes*3",
              done: 0.95,
              seconds: 1.3,
            },
            {
              add: "citron*3",
              seconds: 0.9,
            },
          ],
        },
      ],
    },
  ],
});
