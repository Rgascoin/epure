import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "foie gras",
          label: "500 g de foie gras cru",
          at: [-1, 0.85],
          note: [-0.08, 0.21],
          size: 1.4,
          tall: [-0.08, 0.205],
        },
        {
          food: "sel",
          label: "6 g de sel fin",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "poivre",
          label: "1 g de poivre blanc",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cognac",
          label: "2 c. à soupe d’armagnac",
          at: [0.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Foie gras mi-cuit en terrine",
          line: "Du sel, du poivre, un four tiède, et deux jours de patience.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "foie gras*2",
        cols: 2,
        on: "planche",
        turn: 0.3,
      },
      chapters: [
        {
          act: "patienter",
          step: "Tempérer le foie",
          line: "Une heure hors du froid, dans son emballage.",
          sign: "il cède sous le doigt",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "foie gras*4",
        cols: 2,
        on: "planche",
        turn: 0.3,
      },
      chapters: [
        {
          act: "deposer",
          step: "Déveiner",
          line: "Chaque lobe ouvert, la veine soulevée à la pointe et tirée doucement.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "foie gras*4",
        cols: 2,
        on: "planche",
        turn: 0.3,
        dust: "#fff3df",
      },
      chapters: [
        {
          act: "saupoudrer",
          step: "Assaisonner",
          line: "Sel et poivre sur toutes les faces, puis l’armagnac.",
        },
      ],
    },
    {
      set: "moule",
      contents: {
        under: ["morceaux de foie gras*40"],
        cover: "cake",
        colour: "#ecc598",
        crust: "#e8c878",
        flat: true,
      },
      chapters: [
        {
          step: "Tasser en terrine",
          line: "Le grand lobe au fond, le petit dessus. On tasse fermement.",
          sign: "plus aucune poche d’air",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["morceaux de foie gras*40"],
        cover: "cake",
        colour: "#ecc598",
        crust: "#e8c878",
        flat: true,
      },
      chapters: [
        {
          step: "Cuire au bain-marie",
          line: "À 100 °C, dans une eau à 70 °C. On suit la sonde, pas la montre.",
          sign: "55 °C à cœur",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        under: ["morceaux de foie gras*40"],
        cover: "cake",
        colour: "#ecc598",
        crust: "#e8c878",
        flat: true,
        before: 0.4,
      },
      chapters: [
        {
          step: "Presser",
          line: "Un poids sur la planchette, une heure. La graisse remonte, on la garde.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        under: ["morceaux de foie gras*40"],
        cover: "cake",
        colour: "#ecc598",
        crust: "#e8c878",
        flat: true,
        before: 0.4,
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Quarante-huit heures. Le sel gagne le centre, le foie se raffermit.",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Trancher",
          line: "Un couteau fin, trempé dans l’eau chaude à chaque tranche.",
          do: [
            {
              add: "tranches de foie gras*4",
              seconds: 1.6,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              add: "tranches de pain*1",
              seconds: 0.9,
            },
            {
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
