import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "cuisses de poulet",
          label: "8 hauts de cuisse",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "olives",
          label: "150 g d’olives",
          at: [0.4, 0.85],
          note: [0, 0.21],
          tall: [0, 0.3],
        },
        {
          food: "citron confit",
          label: "2 citrons confits",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "4 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "oignon",
          label: "3 oignons",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "épices",
          label: "safran, gingembre, curcuma",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "coriandre",
          at: [2.6, -0.5],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Tajine de poulet au citron",
          line: "Du safran, des citrons confits, et des olives.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e8962c",
      chapters: [
        {
          step: "Infuser le safran",
          line: "Dans deux cuillerées d’eau tiède. Puis l’ail, les épices, l’huile.",
          sign: "orange vif",
          do: [
            {
              pour: "huile au paprika",
              level: 0.09,
              seconds: 1.9,
            },
            {
              add: ["ail*12", "coriandre*12"],
              seconds: 1,
            },
            {
              sprinkle: "épices",
              seconds: 0.9,
            },
            {
              blend: "#e39a34",
              stir: 2,
              seconds: 2,
            },
          ],
        },
        {
          step: "Mariner le poulet",
          line: "Bien enrobé, trente minutes, ou jusqu’au lendemain.",
          do: [
            {
              add: "cuisses de poulet*4",
              seconds: 1.1,
            },
            {
              coat: "#eab35c",
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre les oignons",
          line: "Dix minutes à feu moyen-doux, en remuant.",
          sign: "mous et dorés",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.4,
            },
            {
              add: "oignon*46",
              seconds: 1.4,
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
      set: "casserole",
      chunky: true,
      colour: "#dd9f3e",
      holds: [
        {
          pour: "bouillon",
          level: 0.08,
        },
        {
          add: "oignon*26",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Mijoter le poulet",
          line: "Sur les oignons, avec la marinade et un verre d’eau.",
          sign: "ça frémit à peine",
          do: [
            {
              add: "cuisses de poulet*4",
              seconds: 1.2,
              done: 0.5,
            },
            {
              pour: "bouillon",
              level: 0.26,
              seconds: 2,
            },
            {
              cook: 0.75,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter citrons et olives",
          line: "L’écorce en lanières, les olives autour. Quinze minutes.",
          do: [
            {
              add: ["citron confit*16", "olives*16"],
              seconds: 1.3,
            },
            {
              cook: 0.8,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Réduire la sauce",
          line: "À découvert, à feu doux. Puis les herbes.",
          sign: "elle nappe la cuillère",
          do: [
            {
              cook: 0.85,
              reduce: 0.75,
              blend: "#d08d2c",
              seconds: 2.6,
            },
            {
              add: "coriandre*14",
              seconds: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d08d2c",
      chapters: [
        {
          title: "À table",
          line: "Dans la tajine, avec du pain ou de la semoule.",
          seconds: 7.6,
          do: [
            {
              add: "cuisses de poulet*3",
              seconds: 1,
              done: 0.85,
            },
            {
              add: ["citron confit*10", "olives*12", "oignon*8"],
              seconds: 1.1,
              done: 0.6,
            },
            {
              pour: "bouillon",
              level: 0.24,
              seconds: 1.7,
            },
            {
              add: "coriandre*12",
              seconds: 0.8,
            },
          ],
        },
      ],
    },
  ],
});
