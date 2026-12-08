import { describe, expect, test } from "bun:test";
import {
  classifyWorkspaceFolder,
  isFamilyFolder,
  isLooseUnderWorkspaces,
  workspaceTreeLabel,
} from "./format";

describe("familias de workspace", () => {
  test("una carpeta a profundidad 1 sin manifiesto es family", () => {
    const manifests = new Set(["Workspaces/GitHub/demo"]);
    const has = (folder: string) => manifests.has(folder);

    expect(isFamilyFolder("Workspaces/GitHub", has)).toBe(true);
    expect(isFamilyFolder("Workspaces/GitHub/demo", has)).toBe(false);
    expect(isFamilyFolder("Workspaces", has)).toBe(false);
    expect(isFamilyFolder("Paneles", has)).toBe(false);
  });

  test("una carpeta con manifiesto deja de ser family", () => {
    const has = (folder: string) => folder === "Workspaces/solo";
    expect(isFamilyFolder("Workspaces/solo", has)).toBe(false);
  });

  test("etiquetas del árbol", () => {
    expect(workspaceTreeLabel("root")).toBe("workspaces");
    expect(workspaceTreeLabel("family")).toBe("family");
    expect(workspaceTreeLabel("workspace")).toBe("workspace");
  });

  test("clasifica raíz, workspace, family y lo que queda fuera", () => {
    const manifests = new Set(["Workspaces/Ejemplo"]);
    const has = (folder: string) => manifests.has(folder);
    expect(classifyWorkspaceFolder("Workspaces", has)).toBe("root");
    expect(classifyWorkspaceFolder("Workspaces/Ejemplo", has)).toBe("workspace");
    expect(classifyWorkspaceFolder("Workspaces/GitHub", has)).toBe("family");
    expect(classifyWorkspaceFolder("Paneles", has)).toBeUndefined();
  });

  test("detecta archivos sueltos fuera de un workspace", () => {
    const manifests = new Set(["Workspaces/Ejemplo"]);
    const has = (folder: string) => manifests.has(folder);
    expect(isLooseUnderWorkspaces("Workspaces/nota.md", has)).toBe(true);
    expect(isLooseUnderWorkspaces("Workspaces/GitHub/readme.md", has)).toBe(true);
    expect(isLooseUnderWorkspaces("Workspaces/Ejemplo/Flujo.workflow", has)).toBe(false);
    expect(isLooseUnderWorkspaces("Paneles/nota.md", has)).toBe(false);
  });
});
