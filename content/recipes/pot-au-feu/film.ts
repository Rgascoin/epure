import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "bœuf",
          label: "2,2 kg de bœuf à bouillir",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "carotte",
          label: "6 carottes",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "navet",
          label: "3 navets",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "poireau",
          label: "3 poireaux",
          at: [-1.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.5, -0.5],
          note: [0.04, -0.2],
        },
        {
          food: "thym",
          label: "1 bouquet garni",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pot-au-feu",
          line: "Trois viandes, des légumes, et une bulle de temps en temps.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Démarrer à froid",
          line: "Les viandes couvertes d’eau froide, à feu moyen.",
          do: [
            {
              add: "bœuf*16",
              seconds: 1.5,
            },
            {
              pour: "eau",
              level: 0.7,
              seconds: 2.6,
            },
            {
              cook: 0.3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Écumer patiemment",
          line: "Un peu d’eau froide pour relancer l’écume, et on recommence.",
          sign: "la mousse devient blanche",
          do: [
            {
              cook: 0.42,
              stir: 1.2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#dcc592",
      holds: [
        {
          pour: "bouillon",
          level: 0.58,
        },
        {
          add: "bœuf*14",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Aromatiser",
          line: "L’oignon noirci, le bouquet garni, le gros sel, le poivre.",
          do: [
            {
              add: ["oignon*14", "thym*3"],
              seconds: 1.2,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
          ],
        },
        {
          step: "Laisser frissonner",
          line: "Deux heures et demie, couvert aux trois quarts.",
          sign: "une bulle de temps en temps",
          do: [
            {
              cook: 0.75,
              blend: "#d3a659",
              seconds: 4.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#d3a659",
      holds: [
        {
          pour: "bouillon",
          level: 0.52,
        },
        {
          add: "bœuf*12",
          done: 0.95,
        },
      ],
      chapters: [
        {
          step: "Ajouter les légumes",
          line: "Carottes, navets, poireaux, céleri : trois quarts d’heure.",
          sign: "tendres sous la pointe",
          do: [
            {
              add: ["tronçons de carotte*12", "navet*9", "poireau*10"],
              seconds: 1.8,
            },
            {
              cook: 0.6,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "bouillon",
          level: 0.4,
        },
      ],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "À part, dans un peu de bouillon.",
          do: [
            {
              add: "dés de pomme de terre*20",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d3a659",
      chapters: [
        {
          step: "Servir en deux temps",
          line: "Le bouillon d’abord. Puis les viandes et les légumes, avec du gros sel.",
          do: [
            {
              add: ["bœuf*8", "tronçons de carotte*7", "navet*5", "dés de pomme de terre*6", "poireau*5"],
              seconds: 1.8,
              done: 0.95,
            },
            {
              pour: "bouillon",
              level: 0.22,
              seconds: 1.8,
            },
            {
              add: "persil*6",
              seconds: 0.7,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
