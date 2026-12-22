import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "ailes de poulet",
          label: "2,5 kg de carcasses et d’ailes",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "carotte",
          label: "2 carottes",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [2.4, 0.85],
          note: [0.08, 0.21],
          n: 2,
          size: 0.85,
          tall: [0.08, 0.205],
        },
        {
          food: "poireau",
          label: "1 poireau",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "thym",
          label: "1 bouquet garni",
          at: [0.7, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "ail",
          at: [1.9, -0.5],
        },
      ],
      chapters: [
        {
          title: "Bouillon de volaille",
          line: "Des os, de l’eau froide, et un feu qui ne bout jamais.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Démarrer à froid",
          line: "Les os couverts d’eau froide, et trente minutes pour chauffer.",
          do: [
            {
              add: "ailes de poulet*10",
              seconds: 1.5,
            },
            {
              pour: "eau",
              level: 0.72,
              seconds: 2.6,
            },
            {
              cook: 0.3,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Écumer",
          line: "Avant le frémissement, dix minutes, à l’écumoire.",
          sign: "il ne monte plus que du blanc",
          do: [
            {
              cook: 0.42,
              stir: 1.2,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#dcc98e",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.6,
        },
        {
          add: "ailes de poulet*8",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Ajouter les aromates",
          line: "Glissés entre les os, sans remuer le fond.",
          do: [
            {
              add: ["tronçons de carotte*9", "poireau*9", "oignon*12"],
              seconds: 1.6,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 0.45,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Frémir sans bouillir",
          line: "Deux heures et demie, sans couvercle.",
          sign: "une bulle qui crève ici ou là",
          do: [
            {
              cook: 0.55,
              blend: "#dfb65c",
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e2b95e",
      chapters: [
        {
          step: "Filtrer sans presser",
          line: "À la louche, dans une passoire tapissée d’un torchon humide.",
          sign: "clair et doré",
          do: [
            {
              pour: "bouillon",
              level: 0.42,
              seconds: 3.8,
            },
            {
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#e3bd66",
      chapters: [
        {
          step: "Dégraisser à froid",
          line: "Une nuit : la graisse fige en surface, et se soulève à la cuillère.",
        },
      ],
    },
    {
      set: "casserole",
      colour: "#e3bd66",
      holds: [
        {
          pour: "bouillon",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Servir aux vermicelles",
          line: "Du sel, puis les vermicelles en pluie, trois à quatre minutes.",
          do: [
            {
              add: "vermicelles*70",
              seconds: 1.5,
            },
            {
              cook: 0.7,
              stir: 1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e3bd66",
      chapters: [
        {
          title: "À table",
          line: "Brûlant, avec un tour de poivre.",
          seconds: 7.6,
          do: [
            {
              pour: "bouillon",
              level: 0.55,
              seconds: 2.3,
            },
            {
              add: ["vermicelles*34", "persil*10"],
              seconds: 1.2,
            },
          ],
        },
      ],
    },
  ],
});
