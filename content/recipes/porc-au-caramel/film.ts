import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poitrine de porc",
          label: "800 g de poitrine de porc",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1,
          tall: [-0.08, 0.205],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [0.25, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "échalote",
          label: "3 échalotes",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.205],
        },
        {
          food: "nuoc-mâm",
          label: "4 c. à soupe de nuoc-mâm",
          at: [-1.5, -1],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "ail",
          label: "4 gousses d’ail",
          at: [0.1, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "oignon nouveau",
          label: "2 oignons nouveaux",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Porc au caramel",
          line: "Un caramel poussé jusqu’à l’acajou, et du temps.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "sirop",
          level: 0.05,
        },
      ],
      chapters: [
        {
          step: "Faire un caramel à sec",
          line: "Sans y toucher, puis on fait tourner la cocotte.",
          sign: "acajou, une légère fumée",
          do: [
            {
              add: "sucre",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              blend: "#d99434",
              seconds: 2.4,
            },
            {
              cook: 1,
              blend: "#8c3c10",
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#8c3c10",
      holds: [
        {
          pour: "caramel",
          level: 0.06,
        },
      ],
      chapters: [
        {
          step: "Enrober le porc",
          line: "D’un coup, en reculant d’un pas. Le caramel durcit, puis refond.",
          sign: "brun et brillant",
          do: [
            {
              add: "poitrine de porc*18",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              stir: 2.4,
              seconds: 4,
            },
          ],
        },
        {
          step: "Ajouter les aromates",
          line: "Échalotes et ail, deux minutes. Puis le nuoc-mâm et le poivre.",
          do: [
            {
              add: ["échalote*24", "ail*12"],
              seconds: 1.1,
            },
            {
              pour: "nuoc-mâm",
              level: 0.1,
              seconds: 1.7,
            },
            {
              cook: 0.85,
              stir: 1.6,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#8f4a1e",
      chunky: true,
      holds: [
        {
          pour: "fond de veau",
          level: 0.24,
        },
        {
          add: "poitrine de porc*22",
          done: 0.85,
        },
        {
          add: "échalote*12",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Mijoter à couvert",
          line: "L’eau chaude, presque à hauteur. Trois quarts d’heure à feu doux.",
          do: [
            {
              pour: "eau",
              level: 0.29,
              seconds: 2.2,
            },
            {
              cook: 0.95,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
        {
          step: "Réduire à découvert",
          line: "Une bonne demi-heure, en remuant de temps en temps.",
          sign: "de grosses bulles brillantes",
          do: [
            {
              cook: 1,
              reduce: 0.72,
              blend: "#6f2e10",
              stir: 1.6,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau",
          level: 0.36,
        },
      ],
      chapters: [
        {
          step: "Cuire le riz",
          line: "Douze minutes au plus doux, puis dix hors du feu, couvert.",
          do: [
            {
              add: "riz rond*230",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              reduce: 0.3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#6f2e10",
      chunky: true,
      chapters: [
        {
          step: "Rectifier et servir",
          line: "Du poivre, de l’oignon nouveau, et le riz à côté.",
          do: [
            {
              add: "poitrine de porc*18",
              seconds: 1.5,
              done: 1,
            },
            {
              pour: "fond de veau",
              level: 0.12,
              seconds: 1.8,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
            {
              add: "oignon nouveau*16",
              seconds: 1,
            },
          ],
          seconds: 7.4,
        },
      ],
    },
  ],
});
