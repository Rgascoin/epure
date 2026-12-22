import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "carotte", label: "400 g de carottes", at: [-1.5, 0.9, 0.1], note: [-0.08, 0.2] },
        { food: "poireau", label: "2 poireaux", at: [0.75, 0.95, -0.1], note: [0.02, 0.2] },
        {
          food: "pomme de terre entière",
          label: "300 g de pommes de terre",
          size: 0.7,
          at: [2.2, 0.2],
          note: [0.14, -0.16],
          tall: [0, -0.22],
        },
        { food: "navet", label: "150 g de navet", at: [-1.9, -0.45], note: [-0.16, -0.12] },
        { food: "céleri-rave", label: "150 g de céleri-rave", at: [-0.3, -0.6], note: [-0.02, -0.18] },
        { food: "oignon", at: [0.85, -0.2] },
      ],
      chapters: [{ title: "Soupe de légumes", line: "Mixée ou en morceaux, avec ce que l’hiver met au panier." }],
    },
    {
      set: "planche",
      food: "carotte",
      chapters: [
        {
          step: "Couper selon la soupe",
          line: "De gros morceaux pour la mixer, de petits dés pour la laisser telle quelle.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Mouiller à hauteur",
          line: "Tous les légumes, le bouquet garni, un peu de sel, et l’eau froide.",
          do: [
            { add: ["carotte*30", "poireau*18"], seconds: 1.4 },
            { add: ["dés de pomme de terre*18", "navet*10", "céleri-rave*10"], seconds: 1.4 },
            { add: ["oignon*12", "thym*3"], seconds: 1 },
            { pour: "eau de cuisson", level: 0.52 },
          ],
        },
        {
          step: "Cuire à frémissement",
          line: "Ébullition sur feu vif, puis à petits bouillons, à demi couvert.",
          sign: "la carotte s’écrase sans résistance",
          do: [{ cook: 0.72, stir: 1.2, seconds: 5 }],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      holds: [
        { pour: "bouillon", level: 0.52 },
        { add: "carotte*24", done: 0.8 },
        { add: "poireau*12", done: 0.8 },
        { add: "dés de pomme de terre*14", done: 0.8 },
      ],
      chapters: [
        {
          step: "Mixer ou laisser en morceaux",
          line: "Sans le bouquet garni, le mixeur au fond de la marmite.",
          sign: "lisse",
          do: [{ blend: "#d0954a", stir: 5, cook: 0.4, seconds: 5.8 }],
        },
        {
          step: "Goûter, puis saler",
          line: "Maintenant seulement, par demi-cuillère. Puis le poivre.",
          do: [{ sprinkle: "sel" }, { sprinkle: "poivre", seconds: 1.5 }, { stir: 1.6, seconds: 2 }],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d0954a",
      chapters: [
        {
          step: "Servir",
          line: "Une cuillerée de crème, ou une noisette de beurre, et un peu de persil.",
          seconds: 8.4,
          do: [
            { pour: "bouillon", level: 0.66, seconds: 2.8 },
            { pour: "crème", swirl: true, seconds: 2.6 },
            { add: "persil*12" },
          ],
        },
      ],
    },
  ],
});
