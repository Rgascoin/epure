import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "poireau", n: 3, label: "3 poireaux", at: [-1.1, 0.85, 0.1], note: [-0.1, 0.21] },
        {
          food: "pomme de terre entière",
          label: "500 g de pommes de terre",
          size: 0.8,
          at: [1.3, 0.7],
          note: [0.1, 0.25],
        },
        { food: "beurre", label: "30 g de beurre", at: [-1, -0.45], note: [-0.2, -0.1] },
        { food: "crème", label: "10 cl de crème épaisse", at: [1.1, -0.5], note: [0.2, -0.1] },
      ],
      chapters: [
        {
          title: "Soupe poireaux pommes de terre",
          line: "Quatre ingrédients, de l’eau, et des poireaux qui ne dorent jamais.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer les poireaux",
          line: "Au beurre, à couvert, dix minutes à feu moyen-doux.",
          sign: "souples et brillants, jamais dorés",
          do: [
            { add: "beurre*6", seconds: 1 },
            { cook: 0.25, seconds: 1.4 },
            { add: "poireau*46", seconds: 1.6 },
            { cook: 0.6, stir: 2, seconds: 4.4 },
          ],
        },
        {
          step: "Ajouter les pommes de terre",
          line: "En cubes de 2 cm, avec l’eau et le reste du sel. Feu vif.",
          do: [
            { add: "dés de pomme de terre*30", seconds: 1.4 },
            { pour: "eau de cuisson", level: 0.5 },
          ],
        },
        {
          step: "Laisser frémir",
          line: "À demi couvert, de 20 à 25 minutes.",
          sign: "un cube s’écrase sans résistance",
          do: [{ cook: 0.72, stir: 1.2, seconds: 4.6 }],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      holds: [
        { pour: "eau de cuisson", level: 0.5 },
        { add: "poireau*26", done: 0.8 },
        { add: "dés de pomme de terre*24", done: 0.8 },
      ],
      chapters: [
        {
          step: "Mixer ou écraser",
          line: "Hors du feu, une dizaine d’impulsions brèves, pas davantage.",
          do: [{ blend: "#dcdc9a", stir: 4.4, cook: 0.4, seconds: 5.6 }],
        },
        {
          step: "Finir et servir",
          line: "La crème, le poivre, et un dernier frémissement.",
          sign: "elle nappe la louche",
          do: [
            { pour: "crème", level: 0.56, blend: "#e9e6b8", seconds: 2.6 },
            { stir: 2, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e9e6b8",
      chapters: [
        {
          title: "À table",
          line: "Bien chaude, avec un tour de moulin et du bon pain.",
          seconds: 8,
          do: [
            { pour: "bouillon", level: 0.66, seconds: 2.8 },
            { pour: "crème", swirl: true, seconds: 2.6 },
            { sprinkle: "poivre", seconds: 1.4 },
          ],
        },
      ],
    },
  ],
});
