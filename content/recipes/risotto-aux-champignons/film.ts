import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "riz rond",
          label: "320 g de riz carnaroli",
          at: [-1.45, 0.85],
          note: [-0.08, 0.21],
          size: 1.05,
        },
        {
          food: "champignon",
          label: "400 g de champignons",
          at: [0.35, 0.85],
          note: [0, 0.24],
        },
        {
          food: "beurre",
          label: "75 g de beurre",
          at: [1.95, 0.85],
          note: [0.08, 0.21],
          tall: [0.01, 0.27],
        },
        {
          food: "bouillon",
          label: "1,2 litre de bouillon",
          at: [-1.45, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "échalote",
          at: [-0.15, -0.5],
          n: 2,
        },
        {
          food: "parmesan",
          label: "70 g de parmesan",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Risotto aux champignons",
          line: "Dix-sept minutes de louches, et du beurre froid à la fin.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "bouillon",
          level: 0.55,
        },
      ],
      chapters: [
        {
          step: "Chauffer le bouillon",
          line: "Avec l’eau des cèpes, filtrée. Il reste chaud à côté jusqu’à la fin.",
          do: [
            {
              cook: 0.5,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Poêler les champignons",
          line: "Trois minutes sans y toucher. Puis le beurre, l’ail et les cèpes.",
          sign: "dorés dessous",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: "champignons émincés*28",
              seconds: 1.3,
            },
            {
              cook: 0.75,
              seconds: 2,
            },
            {
              add: ["beurre*3", "ail*10"],
              seconds: 0.9,
            },
            {
              cook: 1,
              stir: 1.4,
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
          step: "Suer les échalotes",
          line: "Cinq minutes à feu doux, avec une pincée de sel.",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "échalote*36",
              seconds: 1.2,
            },
            {
              cook: 0.5,
              stir: 1.4,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Nacrer le riz",
          line: "Deux minutes en remuant : il chauffe et crépite.",
          sign: "le bord devient translucide",
          do: [
            {
              add: "riz rond*230",
              seconds: 1.4,
            },
            {
              cook: 0.6,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
        {
          step: "Déglacer au vin blanc",
          line: "On remue jusqu’à ce qu’il soit bu.",
          do: [
            {
              pour: "vin blanc",
              level: 0.4,
              seconds: 2,
            },
            {
              reduce: 0.05,
              cook: 0.62,
              stir: 1.2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#ecd9ac",
      holds: [
        {
          pour: "bouillon",
          level: 0.3,
        },
        {
          add: "riz rond*260",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Mouiller louche après louche",
          line: "Une louche, on remue, et la suivante quand la cuillère laisse une trace.",
          sign: "tendre, le cœur encore ferme",
          do: [
            {
              pour: "bouillon",
              level: 0.72,
              seconds: 1.9,
            },
            {
              reduce: 0.55,
              cook: 0.65,
              stir: 1.4,
              seconds: 2.4,
            },
            {
              pour: "bouillon",
              level: 0.72,
              seconds: 1.9,
            },
            {
              add: "champignons émincés*10",
              seconds: 0.9,
              done: 0.95,
            },
            {
              reduce: 0.6,
              cook: 0.7,
              stir: 1.6,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Battre hors du feu",
          line: "Beurre froid et parmesan, battus vivement. Deux minutes couvert.",
          sign: "brillant et nappant",
          do: [
            {
              off: true,
            },
            {
              add: ["beurre*6", "parmesan*26"],
              seconds: 1.2,
            },
            {
              cook: 0.72,
              stir: 2.6,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#efdfb6",
      chapters: [
        {
          step: "Servir à plat",
          line: "On tapote l’assiette : il s’étale tout seul.",
          do: [
            {
              pour: "bouillon",
              level: 0.3,
              seconds: 2.2,
            },
            {
              add: "riz rond*250",
              seconds: 1.4,
            },
            {
              add: "champignons émincés*8",
              seconds: 1,
            },
            {
              add: ["parmesan*10", "persil*8"],
              seconds: 1,
            },
          ],
          seconds: 8,
        },
      ],
    },
  ],
});
