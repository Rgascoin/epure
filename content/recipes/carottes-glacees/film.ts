import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "carotte",
          label: "800 g de carottes",
          at: [-0.95, 0.85],
          note: [-0.08, 0.21],
          n: 3,
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [1, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "sucre",
          label: "1 c. à soupe de sucre",
          at: [-0.95, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "persil",
          label: "10 g de persil",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Carottes glacées",
          line: "De l’eau, du beurre, du sucre : le glaçage se fait tout seul.",
        },
      ],
    },
    {
      set: "planche",
      food: "carotte",
      chapters: [
        {
          step: "Trancher régulièrement",
          line: "Des rondelles de 5 mm, toutes pareilles : elles cuisent ensemble.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Lancer la cuisson",
          line: "Carottes, beurre, sucre, sel. L’eau juste à hauteur.",
          do: [
            {
              add: "carotte*46",
              seconds: 1.7,
            },
            {
              add: "beurre*6",
              seconds: 0.9,
            },
            {
              pour: "eau de cuisson",
              level: 0.85,
              seconds: 2.3,
            },
          ],
        },
        {
          step: "Cuire sous la cartouche",
          line: "Un disque de papier dessus, un quart d’heure à bon frémissement.",
          sign: "un fond de sirop, un léger croquant",
          do: [
            {
              cook: 0.6,
              reduce: 0.3,
              seconds: 5,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#e39a3e",
      holds: [
        {
          pour: "sirop",
          level: 0.34,
        },
        {
          add: "carotte*46",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Glacer",
          line: "Sans le papier, on secoue : le sirop enrobe tout.",
          sign: "brillantes de partout",
          do: [
            {
              cook: 0.74,
              reduce: 0.2,
              stir: 2,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Finir au persil",
          line: "Du poivre, du persil, et tout le glaçage du fond.",
          do: [
            {
              add: "carotte*34",
              seconds: 1.6,
            },
            {
              sprinkle: "poivre",
              seconds: 1.3,
            },
            {
              add: "persil*16",
              seconds: 1.1,
            },
          ],
          seconds: 6.6,
        },
      ],
    },
  ],
});
