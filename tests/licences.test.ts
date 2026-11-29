import { describe, expect, it } from "vitest";
import { licenceFamily, licenceUrl } from "@/lib/licences";

describe("licences des photos", () => {
  it("classe les licences libres, non commerciales et sans modification", () => {
    for (const l of ["CC0", "Public domain", "Domaine public", "CC BY 2.0", "CC BY-SA 4.0"])
      expect(licenceFamily(l), l).toBe("free");
    for (const l of ["CC BY-NC 2.0", "CC BY-NC-SA 4.0"]) expect(licenceFamily(l), l).toBe("nc");
    for (const l of ["CC BY-ND 2.0", "CC BY-NC-ND 4.0"]) expect(licenceFamily(l), l).toBe("nd");
    for (const l of ["Tous droits réservés", "libre", ""]) expect(licenceFamily(l), l).toBe("unknown");
  });

  it("donne le lien vers le texte de la licence", () => {
    expect(licenceUrl("CC BY-NC-SA 2.0")).toBe("https://creativecommons.org/licenses/by-nc-sa/2.0/deed.fr");
    expect(licenceUrl("CC0")).toBe("https://creativecommons.org/publicdomain/zero/1.0/deed.fr");
    expect(licenceUrl("licence maison")).toBeUndefined();
  });
});
