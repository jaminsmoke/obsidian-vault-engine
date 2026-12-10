import { describe, expect, test } from "bun:test";
import { WORKSPACES_ROOT } from "../paths";
import {
  classifyWorkspaceFolder,
  isFamilyFolder,
  isLooseUnderWorkspaces,
  workspaceTreeLabel,
} from "./format";

const WS = WORKSPACES_ROOT;

describe("familias de workspace", () => {
  test("una carpeta a profundidad 1 sin manifiesto es family", () => {
    const manifests = new Set([`${WS}/GitHub/demo`]);
    const has = (folder: string) => manifests.has(folder);

    expect(isFamilyFolder(`${WS}/GitHub`, has)).toBe(true);
    expect(isFamilyFolder(`${WS}/GitHub/demo`, has)).toBe(false);
    expect(isFamilyFolder(WS, has)).toBe(false);
    expect(isFamilyFolder("Paneles", has)).toBe(false);
  });

  test("una carpeta con manifiesto deja de ser family", () => {
    const has = (folder: string) => folder === `${WS}/solo`;
    expect(isFamilyFolder(`${WS}/solo`, has)).toBe(false);
  });

  test("etiquetas del árbol", () => {
    expect(workspaceTreeLabel("root")).toBe("workspaces");
    expect(workspaceTreeLabel("family")).toBe("family");
    expect(workspaceTreeLabel("workspace")).toBe("workspace");
  });

  test("clasifica raíz, workspace, family y lo que queda fuera", () => {
    const manifests = new Set([`${WS}/Ejemplo`]);
    const has = (folder: string) => manifests.has(folder);
    expect(classifyWorkspaceFolder(WS, has)).toBe("root");
    expect(classifyWorkspaceFolder(`${WS}/Ejemplo`, has)).toBe("workspace");
    expect(classifyWorkspaceFolder(`${WS}/GitHub`, has)).toBe("family");
    expect(classifyWorkspaceFolder("Paneles", has)).toBeUndefined();
  });

  test("detecta archivos sueltos fuera de un workspace", () => {
    const manifests = new Set([`${WS}/Ejemplo`]);
    const has = (folder: string) => manifests.has(folder);
    expect(isLooseUnderWorkspaces(`${WS}/nota.md`, has)).toBe(true);
    expect(isLooseUnderWorkspaces(`${WS}/GitHub/readme.md`, has)).toBe(true);
    expect(isLooseUnderWorkspaces(`${WS}/Ejemplo/Flujo.workflow`, has)).toBe(false);
    expect(isLooseUnderWorkspaces("Paneles/nota.md", has)).toBe(false);
  });
});
