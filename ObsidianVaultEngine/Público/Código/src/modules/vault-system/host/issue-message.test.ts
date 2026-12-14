import { describe, expect, test } from "bun:test";
import { containmentIssueMessage } from "./issue-message";

describe("containmentIssueMessage (P233)", () => {
  test("traduce cada código con su ruta y zona", () => {
    expect(containmentIssueMessage({ code: "public_under_private", path: "Privado/Documental" }))
      .toContain("Privado/Documental");
    const mismatch = containmentIssueMessage({
      code: "zone_mismatch",
      path: "Público/Código",
      zone: "private",
    });
    expect(mismatch).toContain("Público/Código");
    expect(mismatch).toContain("private");
    expect(containmentIssueMessage({ code: "path_outside_zone", path: "Otra/Sub" }))
      .toContain("Otra/Sub");
  });

  test("zones_fixed nombra las zonas canónicas", () => {
    const text = containmentIssueMessage({ code: "zones_fixed", path: "project-vault.json" });
    expect(text).toContain("Privado");
    expect(text).toContain("Público");
  });
});
