import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "choucroute",
          label: "1,5 kg de choucroute crue",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "palette fumée",
          label: "800 g de palette fumée",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "saucisses de Strasbourg",
          label: "6 saucisses de Strasbourg",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vin blanc",
          label: "37,5 cl de riesling",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "pomme de terre",
          label: "1,2 kg de pommes de terre",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
          n: 3,
        },
      ],
      chapters: [
        {
          title: "Choucroute garnie",
          line: "Du chou, du riesling, et une belle tablée de cochon.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre les oignons",
          line: "Dans le saindoux, à feu moyen-doux.",
          sign: "translucides, sans colorer",
          do: [
            {
              pour: "graisse de canard",
              level: 0.05,
              seconds: 1,
            },
            {
              add: "oignon*36",
              seconds: 1.2,
            },
            {
              cook: 0.35,
              stir: 3,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      chapters: [
        {
          step: "Monter la cocotte",
          line: "Du chou, les viandes fumées, les épices, encore du chou, et le vin.",
          sign: "un frémissement régulier",
          do: [
            {
              add: "choucroute*70",
              seconds: 1.4,
            },
            {
              add: "palette fumée*4",
              seconds: 0.9,
            },
            {
              add: ["graines d’épices*20", "choucroute*60"],
              seconds: 1.2,
            },
            {
              pour: "vin blanc",
              level: 0.42,
              seconds: 1.5,
            },
            {
              cook: 0.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "Pendant ce temps, départ à l’eau froide salée.",
          do: [
            {
              add: "pommes de terre vapeur*9",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              seconds: 3.2,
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
          add: "choucroute*110",
          done: 0.5,
        },
        {
          pour: "vin blanc",
          level: 0.35,
        },
      ],
      chapters: [
        {
          step: "Ajouter les Montbéliard",
          line: "Enfouies dans le chou, entières, sans les piquer.",
          do: [
            {
              add: "saucisses de Montbéliard*4",
              seconds: 1.2,
            },
            {
              cook: 0.6,
              seconds: 3,
            },
          ],
        },
        {
          step: "Réchauffer les Strasbourg",
          line: "Sur le chou, à couvert : elles chauffent à la vapeur.",
          sign: "gonflées, sans éclater",
          do: [
            {
              add: "saucisses de Strasbourg*6",
              seconds: 1.2,
            },
            {
              cook: 0.75,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "choucroute*110",
          done: 0.7,
        },
        {
          add: "palette fumée*3",
          done: 0.8,
        },
        {
          add: "saucisses de Montbéliard*3",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Vérifier les cuissons",
          line: "La lame traverse la palette sans résistance. Les Montbéliard à 70 °C.",
          do: [
            {
              poke: true,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Dresser",
          line: "Le chou en dôme, les viandes autour, et la moutarde à part.",
          do: [
            {
              add: "choucroute*170",
              done: 0.75,
              seconds: 1.8,
            },
            {
              add: "palette fumée*3",
              done: 0.8,
              seconds: 1,
            },
            {
              add: ["saucisses de Strasbourg*3", "pommes de terre vapeur*4"],
              done: 0.8,
              seconds: 1.4,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
  ],
});
