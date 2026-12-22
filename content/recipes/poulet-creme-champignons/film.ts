import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "filets de poulet",
          label: "4 filets de poulet",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
        },
        {
          food: "champignons de Paris",
          label: "400 g de champignons",
          at: [0.7, 0.85],
          note: [0.05, 0.23],
        },
        {
          food: "vin blanc",
          label: "10 cl de vin blanc",
          at: [-2.75, -0.35],
          note: [0.23, 0],
          tall: [0.25, -0.09],
        },
        {
          food: "crème",
          label: "25 cl de crème entière",
          at: [1.35, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "échalote",
          at: [2.05, 0.85],
          n: 1,
        },
        {
          food: "beurre",
          at: [-0.1, -0.5],
        },
      ],
      chapters: [
        {
          title: "Poulet à la crème",
          line: "Une seule poêle, et des champignons vraiment dorés.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les champignons",
          line: "Feu vif, une seule couche. Leur eau sort, puis s’évapore.",
          sign: "la poêle grésille de nouveau",
          do: [
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              cook: 0.25,
              seconds: 0.9,
            },
            {
              add: "champignons de Paris*22",
              seconds: 1.4,
            },
            {
              cook: 0.7,
              seconds: 2,
            },
            {
              cook: 1,
              stir: 1.6,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir le poulet",
          line: "Cinq minutes sans y toucher, puis on le retourne pour trois.",
          sign: "la croûte se décolle seule",
          do: [
            {
              add: "beurre*4",
              seconds: 0.8,
            },
            {
              cook: 0.25,
              seconds: 0.9,
            },
            {
              add: "filets de poulet*4",
              seconds: 1.3,
            },
            {
              cook: 1,
              seconds: 5,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre les échalotes",
          line: "Dans la graisse restante, avec le thym.",
          do: [
            {
              add: "beurre*2",
              seconds: 0.7,
            },
            {
              add: ["échalote*34", "thym*3"],
              seconds: 1.2,
            },
            {
              cook: 0.6,
              stir: 1.6,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Déglacer au vin blanc",
          line: "On gratte les sucs. Il réduit de moitié.",
          do: [
            {
              pour: "vin blanc",
              level: 0.42,
              seconds: 2.1,
            },
            {
              reduce: 0.45,
              cook: 0.65,
              stir: 1.2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "filets de poulet*4",
          done: 0.95,
        },
      ],
      chapters: [
        {
          step: "Cuire dans la crème",
          line: "Dix minutes à petit frémissement, à demi couvert.",
          sign: "74 °C à cœur",
          do: [
            {
              pour: "crème",
              level: 0.72,
              seconds: 2.3,
            },
            {
              cook: 1,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#f0dcae",
      holds: [
        {
          pour: "crème",
          level: 0.75,
        },
      ],
      chapters: [
        {
          step: "Réduire la sauce",
          line: "Sans le poulet, à feu plus vif. Les champignons reviennent.",
          sign: "un doigt y laisse une trace nette",
          do: [
            {
              add: "champignons de Paris*14",
              seconds: 1.2,
              done: 0.95,
            },
            {
              cook: 0.6,
              reduce: 0.6,
              stir: 1.6,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#f0dcae",
      chapters: [
        {
          step: "Trancher et servir",
          line: "Les tranches en biais, nappées de sauce, et du persil.",
          do: [
            {
              pour: "crème",
              level: 0.36,
              seconds: 2.3,
            },
            {
              add: "poulet tranché*7",
              seconds: 1.2,
            },
            {
              add: "champignons de Paris*7",
              seconds: 1.1,
            },
            {
              add: "persil*10",
            },
          ],
          seconds: 8,
        },
      ],
    },
  ],
});
