import { describe, expect, it } from "vitest";
import { offlineSlugs, reviveNotebook, SEEN_MAX, withSaved, withSeen } from "@/lib/notebook";

const empty = { saved: [], seen: [] };

describe("mon carnet", () => {
  it("garde puis retire une recette, la dernière en premier", () => {
    const two = withSaved(withSaved(empty, "tiramisu"), "crepes");
    expect(two.saved).toEqual(["crepes", "tiramisu"]);
    expect(withSaved(two, "tiramisu").saved).toEqual(["crepes"]);
  });

  it("remonte une recette revue et n’en retient pas trop", () => {
    let n = withSeen(withSeen(withSeen(empty, "a"), "b"), "a");
    expect(n.seen).toEqual(["a", "b"]);
    for (let i = 0; i < 40; i++) n = withSeen(n, `r-${i}`);
    expect(n.seen).toHaveLength(SEEN_MAX);
  });

  it("se relève d’une sauvegarde abîmée", () => {
    expect(reviveNotebook(null)).toEqual(empty);
    expect(reviveNotebook({ saved: "x", seen: ["ok", 3, "../non", "ok"] })).toEqual({ saved: [], seen: ["ok"] });
  });

  it("garde hors connexion les favoris et les douze dernières vues", () => {
    const seen = Array.from({ length: 20 }, (_, i) => `r-${i}`);
    expect(offlineSlugs({ saved: ["tiramisu", "r-3"], seen })).toHaveLength(13);
  });
});
