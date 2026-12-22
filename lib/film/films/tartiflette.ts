import { peelAndSlice } from "../scenes/board";
import { assemble, bake, serve } from "../scenes/dish";
import { tartifletteTable } from "../scenes/opening";
import { boil, deglaze, fry } from "../scenes/stove";
import type { Film } from "../types";

/**
 * The film of the tartiflette. Titles and timers come from the recipe (`step`
 * is the title of a recipe step): the film shows them, it never repeats them.
 */
export const tartiflette: Film = {
  recipe: "tartiflette",
  scenes: [
    {
      id: "table",
      build: tartifletteTable(),
      chapters: [
        {
          id: "ouverture",
          title: "Tartiflette au reblochon",
          line: "Six personnes, une heure et demie, un reblochon entier.",
          duration: 5.6,
          notes: [
            { id: "pommes", text: "1,5 kg de pommes de terre", from: 1.5, to: 5.4, dx: -0.02, dy: 0.24 },
            { id: "vin", text: "15 cl de vin blanc", from: 1.7, to: 5.4, dx: -0.27, dy: -0.12, tall: [0.16, -0.26] },
            { id: "reblochon", text: "1 reblochon", from: 1.9, to: 5.4, dx: -0.04, dy: 0.19 },
            { id: "lardons", text: "200 g de lardons", from: 2.1, to: 5.4, dx: 0.06, dy: -0.18, tall: [0, -0.27] },
            { id: "oignons", text: "2 oignons", from: 2.3, to: 5.4, dx: 0.08, dy: 0.2 },
          ],
        },
      ],
    },
    {
      id: "casserole",
      build: boil({ potatoes: 9 }),
      chapters: [
        {
          id: "cuire",
          step: "Cuire les pommes de terre",
          line: "Entières, dans leur peau, départ à l’eau froide salée.",
          duration: 8.2,
          clock: { from: 3.2, to: 6 },
          sign: { text: "la pointe entre, le centre résiste encore", at: 6.7 },
          notes: [{ id: "sel", text: "gros sel", from: 2, to: 3.3, dx: 0.2, dy: -0.04 }],
        },
      ],
    },
    {
      id: "sauteuse",
      build: fry({ lardons: 34, onions: 40 }),
      chapters: [
        {
          id: "lardons",
          step: "Dorer les lardons",
          line: "À sec, sur feu moyen : ils rendent leur gras tout seuls.",
          duration: 5.8,
          clock: { from: 1.7, to: 4.8 },
          notes: [{ id: "gras", text: "le gras fond", from: 3.2, to: 5.5, dx: 0.16, dy: 0.17 }],
        },
        {
          id: "oignons",
          step: "Fondre les oignons",
          line: "Dans la graisse des lardons, en remuant de temps en temps.",
          duration: 7,
          clock: { from: 1.7, to: 6 },
          sign: { text: "tendres, translucides et blonds", at: 5.2 },
        },
      ],
    },
    {
      id: "planche",
      build: peelAndSlice(),
      chapters: [
        {
          id: "couper",
          step: "Éplucher et couper",
          line: "Encore tièdes, la peau vient toute seule. Four à 200 °C.",
          duration: 10.4,
          notes: [{ id: "rondelle", text: "rondelles de 1 cm", from: 7, to: 10, dx: 0.14, dy: 0.2 }],
        },
      ],
    },
    {
      id: "deglacage",
      build: deglaze({ lardons: 34, onions: 40, rounds: 27 }),
      chapters: [
        {
          id: "deglacer",
          step: "Déglacer au vin blanc",
          line: "Feu vif, on gratte le fond. Poivrez, ne salez presque pas.",
          duration: 9.2,
          clock: { from: 2.8, to: 7.2 },
          sign: { text: "le vin est presque tout absorbé", at: 6.6 },
          notes: [{ id: "vin", text: "15 cl de vin blanc", from: 2.5, to: 4, dx: 0.24, dy: -0.12 }],
        },
      ],
    },
    {
      id: "plat",
      build: assemble(),
      chapters: [
        {
          id: "monter",
          step: "Monter le plat",
          line: "Ail, beurre, garniture. Puis le reblochon, coupé en deux dans l’épaisseur.",
          duration: 13,
          sign: { text: "croûte vers le haut", at: 10.8 },
          notes: [
            { id: "ail", text: "l’ail, partout", from: 1, to: 2.1, dx: 0.14, dy: -0.18 },
            { id: "gratter", text: "on gratte la croûte, sans l’enlever", from: 6.1, to: 7.2, dx: -0.12, dy: -0.32 },
          ],
        },
      ],
    },
    {
      id: "four",
      build: bake(),
      chapters: [
        {
          id: "enfourner",
          step: "Enfourner",
          line: "Au milieu du four, à 200 °C.",
          duration: 11.6,
          clock: { from: 4.2, to: 10.5 },
          sign: { text: "croûte dorée, bords qui bouillonnent", at: 9.2 },
        },
      ],
    },
    {
      id: "service",
      build: serve(),
      chapters: [
        {
          id: "reposer",
          step: "Laisser reposer",
          line: "Le fromage se raffermit : il se sert sans couler partout.",
          duration: 4.4,
          clock: { from: 0.7, to: 3.9 },
        },
        {
          id: "servir",
          title: "À table",
          line: "Avec une salade verte bien vinaigrée.",
          duration: 8,
        },
      ],
    },
  ],
};
