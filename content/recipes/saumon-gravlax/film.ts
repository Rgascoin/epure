import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      room: "sky",
      items: [
        { food: "saumon", label: "1 kg de filet de saumon", at: [0, -0.55], note: [0.1, -0.24], tall: [0.02, -0.27] },
        { food: "gros sel", label: "80 g de gros sel", at: [-1.75, 0.85], note: [-0.1, 0.18] },
        { food: "sucre", label: "80 g de sucre", at: [-0.6, 0.95], note: [-0.02, 0.24] },
        { food: "aneth", label: "80 g d’aneth", at: [0.75, 0.9], note: [0.03, 0.2], tall: [0.02, 0.17] },
        {
          food: "moutarde",
          label: "3 c. de moutarde",
          at: [1.95, 0.75],
          note: [0.12, 0.14],
          tall: [-0.02, 0.27],
        },
      ],
      chapters: [{ title: "Saumon gravlax", line: "Du sel, du sucre, de l’aneth, et deux jours de patience." }],
    },
    {
      set: "frigo",
      holds: "saumon",
      freezer: true,
      chapters: [
        {
          step: "Congeler le saumon",
          line: "24 h à −20 °C : c’est ce qui détruit les parasites, pas le sel.",
        },
      ],
    },
    {
      set: "saumon",
      room: "sage",
      chapters: [
        {
          step: "Retirer les arêtes",
          act: "aretes",
          line: "Une à une, vers la tête. Puis le filet se coupe en deux.",
        },
      ],
    },
    {
      set: "saladier",
      room: "cream",
      tool: "spatule",
      chapters: [
        {
          step: "Préparer le mélange",
          line: "Autant de gros sel que de sucre, et le poivre concassé.",
          do: [
            { add: "gros sel" },
            { add: "sucre" },
            { sprinkle: "poivre" },
            { seconds: 0.6 },
            { stir: 1.6, seconds: 2.4 },
          ],
        },
      ],
    },
    {
      set: "saumon",
      room: "sky",
      chapters: [
        {
          step: "Refermer chair contre chair",
          act: "refermer",
          line: "L’aneth, le mélange, puis l’autre moitié retournée. Filmez serré.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "saumon pressé",
      chapters: [
        {
          step: "Presser au froid",
          line: "Une planchette, 1 kg dessus, 36 à 48 h. À retourner toutes les 12 h.",
        },
      ],
    },
    {
      set: "saumon",
      room: "sage",
      chapters: [
        {
          step: "Rincer et sécher",
          act: "rincer",
          line: "Quelques secondes sous l’eau froide, du papier, puis de l’aneth frais.",
          sign: "la surface est sèche, presque collante",
        },
      ],
    },
    {
      set: "saladier",
      room: "ochre",
      chapters: [
        {
          step: "Monter la sauce",
          line: "Moutarde, sucre, vinaigre, puis l’huile en filet sans cesser de fouetter.",
          sign: "épaisse et brillante",
          do: [
            { add: "moutarde*7" },
            { pour: "huile", level: 0.24, blend: "#dcb64a", stir: 4, firm: 0.6, seconds: 4.2 },
            { add: "aneth*16" },
            { stir: 1, seconds: 1.4 },
          ],
        },
      ],
    },
    {
      set: "saumon",
      room: "cream",
      chapters: [
        {
          step: "Trancher en biais",
          act: "trancher",
          line: "La lame presque couchée, depuis la queue, sans couper la peau.",
          sign: "on devine la lame à travers",
        },
      ],
    },
  ],
});
