import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "potiron", label: "1,3 kg de potiron", size: 1.15, at: [-1.3, 0.85], note: [-0.1, 0.23] },
        { food: "oignon", label: "1 oignon", at: [0.35, 0.95], note: [0.075, 0.2] },
        { food: "dés de pomme de terre", label: "1 pomme de terre, en dés", at: [1.8, 0.75], note: [0.08, 0.2] },
        { food: "bouillon", label: "70 cl de bouillon", size: 1.2, at: [-1.25, -0.6], note: [-0.2, -0.1] },
        { food: "crème", label: "100 g de crème épaisse", at: [1.4, -0.55], note: [0.18, -0.1] },
        { food: "beurre", at: [0.2, -0.4] },
      ],
      chapters: [
        { title: "Soupe de potiron", line: "Une pomme de terre pour l’onctuosité, et surtout pas trop d’eau." },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer l’oignon",
          line: "Dans le beurre, à feu moyen-doux, sans la moindre coloration.",
          sign: "translucide et tendre",
          do: [
            { add: "beurre*6", seconds: 1 },
            { cook: 0.25, seconds: 1.4 },
            { add: "oignon*40", seconds: 1.4 },
            { cook: 0.62, stir: 2, seconds: 4 },
          ],
        },
        {
          step: "Enrober les légumes",
          line: "Potiron, pomme de terre et sel : les cubes se couvrent de beurre.",
          do: [
            { add: ["potiron*38", "dés de pomme de terre*10"], seconds: 1.7 },
            { sprinkle: "sel", seconds: 0.9 },
            { cook: 0.55, stir: 2, seconds: 3.8 },
          ],
        },
        {
          step: "Mouiller sans noyer",
          line: "Le bouillon chaud aux trois quarts des légumes, puis on couvre.",
          sign: "un cube s’écrase sans effort",
          do: [
            { pour: "bouillon", level: 0.34 },
            { cook: 0.72, seconds: 4.2 },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      holds: [
        { pour: "bouillon", level: 0.46 },
        { add: "potiron*34", done: 0.8 },
        { add: "dés de pomme de terre*8", done: 0.8 },
      ],
      chapters: [
        {
          step: "Mixer",
          line: "Hors du feu, deux minutes, le pied bien au fond.",
          sign: "ni morceau, ni filament",
          do: [{ blend: "#e39a26", stir: 5, cook: 0.4, seconds: 6 }],
        },
        {
          step: "Ajuster la texture",
          line: "Trop épaisse, un peu d’eau chaude. Trop liquide, elle réduit à découvert.",
          do: [
            { sprinkle: "poivre", seconds: 1.6 },
            { stir: 2, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e39a26",
      chapters: [
        {
          step: "Servir chaud",
          line: "La crème au centre de chaque bol, pas dans la casserole. Et de la ciboulette.",
          seconds: 9.4,
          do: [
            { pour: "bouillon", level: 0.66, seconds: 2.8 },
            { pour: "crème", swirl: true, seconds: 2.8 },
            { add: "ciboulette*16" },
          ],
        },
      ],
    },
  ],
});
