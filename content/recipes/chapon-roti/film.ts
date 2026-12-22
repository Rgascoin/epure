import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      room: "sage",
      items: [
        { food: "volaille", label: "un chapon", at: [-0.2, -0.75], note: [-0.27, -0.16], tall: [-0.02, -0.27] },
        { food: "beurre", label: "60 g de beurre", at: [-1.55, 0.95], note: [-0.08, 0.18] },
        { food: "ail", label: "4 gousses d’ail", at: [-0.5, 1.05], note: [-0.03, 0.22], tall: [0.02, 0.26] },
        { food: "thym", label: "thym et laurier", at: [0.65, 0.95], size: 0.8, note: [0.03, 0.2] },
        { food: "oignon", label: "un oignon", at: [1.65, 0.85], note: [0.12, 0.15] },
        { food: "bouillon", label: "40 cl de bouillon", at: [1.9, -0.9], note: [0.16, -0.24], tall: [-0.02, -0.3] },
      ],
      chapters: [
        { title: "Chapon rôti au four", line: "Trois heures à four doux, et un peu de chaleur vive à la fin." },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      stuffing: "aromates",
      room: "sage",
      chapters: [
        {
          step: "Sortir le chapon",
          act: "sortir",
          line: "Une heure avant, pas plus. Épongez-le : une peau sèche dore mieux.",
        },
        {
          step: "Garnir l’intérieur",
          act: "farcir",
          line: "Sel, poivre, oignon, ail, thym, laurier. Puis ficelez les cuisses.",
        },
        {
          step: "Beurrer sous la peau",
          act: "beurrer",
          line: "Un tiers sous la peau des filets, le reste en massage par-dessus.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      chapters: [
        {
          step: "Cuire sur un flanc",
          act: "flanc",
          line: "À 160 °C, couché sur une cuisse. Arrosez-le deux fois de son jus.",
        },
        {
          step: "Cuire sur l’autre flanc",
          act: "autre flanc",
          line: "On le retourne sans percer la peau, et on arrose encore.",
        },
        {
          step: "Finir sur le dos",
          act: "dos",
          line: "Les filets vers le haut, toujours à 160 °C.",
        },
        {
          step: "Dorer la peau",
          act: "dorer",
          line: "Le four à 220 °C, vingt minutes, cette fois sans arroser.",
          sign: "brun doré, elle croustille sous l’ongle",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 1,
      room: "cream",
      chapters: [
        {
          step: "Vérifier la cuisson",
          act: "sonder",
          line: "Au plus épais de la cuisse, sans toucher l’os.",
          sign: "74 °C, et un jus clair",
        },
        {
          step: "Laisser reposer",
          act: "reposer",
          line: "Une demi-heure sous l’aluminium, sans serrer.",
        },
      ],
    },
    {
      set: "casserole",
      room: "ochre",
      chapters: [
        {
          step: "Faire le jus",
          line: "Les sucs du plat, le reste du bouillon, et cinq minutes de réduction.",
          sign: "il nappe légèrement la cuillère",
          do: [
            { pour: "bouillon", level: 0.42 },
            { blend: "#8a4a1c", stir: 1.6, cook: 0.7, seconds: 3 },
            { reduce: 0.6, cook: 0.8, seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 1,
      room: "rose",
      chapters: [
        {
          step: "Découper",
          act: "decouper",
          line: "Les cuisses d’abord, puis les filets le long du bréchet, en tranches.",
        },
      ],
    },
  ],
});
