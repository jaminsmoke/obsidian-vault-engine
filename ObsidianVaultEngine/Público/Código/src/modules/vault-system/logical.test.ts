import { describe, expect, test } from "bun:test";
import {
  canUseLogicalWorkflows,
  enclosingFolder,
  isUnderLogical,
  logicalRoot,
  logicalRoots,
  logicalZoneOf,
} from "./logical";

describe("logical (Vault System)", () => {
  test("raíces pública y privada", () => {
    expect(logicalRoots()).toEqual(["Público/Lógica", "Privado/Lógica"]);
    expect(logicalRoot("public")).toBe("Público/Lógica");
    expect(logicalRoot("private")).toBe("Privado/Lógica");
  });

  test("isUnderLogical y zona", () => {
    expect(isUnderLogical("Público/Lógica")).toBe(true);
    expect(isUnderLogical("Público/Lógica/a.workflow")).toBe(true);
    expect(isUnderLogical("Privado/Lógica/x/y.workpage")).toBe(true);
    expect(isUnderLogical("Público/Documental/a.md")).toBe(false);
    expect(logicalZoneOf("Privado/Lógica/Flujo.workflow")).toBe("private");
    expect(logicalZoneOf("Público/Lógica/GitHub/a.workflow")).toBe("public");
    expect(logicalZoneOf("Otra/x")).toBeUndefined();
  });

  test("enclosingFolder y gate", () => {
    expect(enclosingFolder("Público/Lógica/a.workflow")).toBe("Público/Lógica");
    expect(canUseLogicalWorkflows({ projectApiKey: "  " })).toBe(false);
    expect(canUseLogicalWorkflows({ projectApiKey: "key" })).toBe(true);
  });
});
