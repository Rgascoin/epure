import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "10 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "cuisses de poulet",
          label: "8 hauts de cuisse",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "poivron",
          label: "2 poivrons rouges",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "poivron vert",
          label: "2 poivrons verts",
          at: [2.5, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "tomate",
          label: "800 g de tomates",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
          n: 2,
          tall: [0, -0.16],
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [0.9, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "épices",
          at: [2.1, -0.5],
        },
      ],
      chapters: [
        {
          title: "Poulet basquaise",
          line: "Du poulet doré, des poivrons fondus, une pincée d’Espelette.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.56,
        },
      ],
      chapters: [
        {
          step: "Peler les tomates",
          line: "Trente secondes dans l’eau bouillante, puis sous l’eau froide.",
          sign: "la peau part toute seule",
          do: [
            {
              add: "tomate entière*7",
              seconds: 1.3,
            },
            {
              cook: 0.4,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer le poulet",
          line: "Côté peau, huit minutes sans y toucher.",
          sign: "la peau croustille",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.5,
            },
            {
              add: "cuisses de poulet*4",
              seconds: 1.2,
            },
            {
              cook: 1,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre oignons et poivrons",
          line: "Douze minutes à feu moyen, puis l’ail.",
          sign: "souples, à peine colorés",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.3,
            },
            {
              add: ["oignon*20", "poivron*18", "poivron vert*16"],
              seconds: 1.5,
            },
            {
              cook: 0.6,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      colour: "#cc4a2c",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.1,
        },
        {
          add: "poivron*14",
          done: 0.6,
        },
        {
          add: "poivron vert*12",
          done: 0.6,
        },
        {
          add: "oignon*12",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Ajouter tomates et piment",
          line: "Le vin blanc d’abord, puis les tomates et le piment.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.62,
              seconds: 2.3,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              cook: 0.7,
              stir: 1.2,
              seconds: 2.2,
            },
          ],
        },
        {
          step: "Mijoter à couvert",
          line: "Le poulet posé dessus, la peau au-dessus de la sauce.",
          do: [
            {
              add: "cuisses de poulet*3",
              seconds: 1.2,
              done: 0.92,
            },
            {
              cook: 0.95,
              seconds: 3,
            },
          ],
        },
        {
          step: "Réduire à découvert",
          line: "Dix minutes, à petits bouillons.",
          sign: "la cuillère laisse un sillon",
          do: [
            {
              cook: 1,
              reduce: 0.75,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#b8401f",
      chapters: [
        {
          step: "Servir",
          line: "Une dernière pincée de piment. Du riz blanc à côté.",
          do: [
            {
              add: ["poivron*14", "poivron vert*12", "oignon*8"],
              seconds: 1.1,
              done: 0.7,
            },
            {
              add: "cuisses de poulet*2",
              seconds: 0.9,
              done: 0.95,
            },
            {
              pour: "tomates concassées",
              level: 0.24,
              seconds: 1.8,
            },
            {
              sprinkle: "épices",
              seconds: 0.9,
            },
          ],
          seconds: 7.6,
        },
      ],
    },
  ],
});
