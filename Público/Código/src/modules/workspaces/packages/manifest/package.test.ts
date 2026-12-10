import { describe, expect, test } from "bun:test";
import type { Vault } from "obsidian";
import { WORKSPACES_ROOT } from "../../paths";
import {
  isWorkspacePackageFolder,
  manifestFoldersInTree,
  workspaceCheck,
  workspaceManifestFolders,
} from "./package";

const WS = WORKSPACES_ROOT;

const file = (name: string, path: string, parent?: string) => ({
  name,
  path,
  parent: parent ? { path: parent } : undefined,
});

const folder = (path: string, children: unknown[]) => ({ path, children });

type FakeFile = { name: string; path: string; parent?: { path: string } };

function fakeVault(tree: unknown, files: FakeFile[] = []): Vault {
  return {
    getAbstractFileByPath: (path: string) =>
      path === WS ? tree : null,
    getFiles: () => files,
  } as unknown as Vault;
}

describe("manifestFoldersInTree", () => {
  test("recoge las carpetas con workspace.json en cualquier nivel", () => {
    const tree = folder(WS, [
      folder(`${WS}/GitHub`, [
        folder(`${WS}/GitHub/Repos`, [
          file("workspace.json", `${WS}/GitHub/Repos/workspace.json`),
        ]),
        file("nota.md", `${WS}/GitHub/nota.md`),
      ]),
      folder(`${WS}/Gmail`, [
        file("workspace.json", `${WS}/Gmail/workspace.json`),
      ]),
    ]);
    expect([...manifestFoldersInTree(tree)]).toEqual([
      `${WS}/GitHub/Repos`,
      `${WS}/Gmail`,
    ]);
  });

  test("normaliza separadores de Windows", () => {
    const tree = folder(WS, [
      folder(`${WS}\\GitHub\\Repos`, [
        file("workspace.json", `${WS}\\GitHub\\Repos\\workspace.json`),
      ]),
    ]);
    expect([...manifestFoldersInTree(tree)]).toEqual([`${WS}/GitHub/Repos`]);
  });

  test("sin carpeta raíz válida devuelve un conjunto vacío", () => {
    expect(manifestFoldersInTree(null).size).toBe(0);
    expect(manifestFoldersInTree(file("workspace.json", "x")).size).toBe(0);
  });
});

describe("workspaceManifestFolders", () => {
  test("usa el árbol y completa con getFiles", () => {
    const tree = folder(WS, [
      folder(`${WS}/GitHub`, [
        file("workspace.json", `${WS}/GitHub/workspace.json`),
      ]),
    ]);
    const vault = fakeVault(tree, [
      file(
        "workspace.json",
        `${WS}/Gmail/workspace.json`,
        `${WS}/Gmail`,
      ),
    ]);
    expect([...workspaceManifestFolders(vault)]).toEqual([
      `${WS}/GitHub`,
      `${WS}/Gmail`,
    ]);
  });

  test("ignora manifiestos fuera de Workspaces", () => {
    const vault = fakeVault(null, [
      file("workspace.json", "Otra/workspace.json", "Otra"),
    ]);
    expect(workspaceManifestFolders(vault).size).toBe(0);
  });
});

describe("workspaceCheck", () => {
  const vault = fakeVault(
    folder(WS, [
      folder(`${WS}/GitHub`, [
        file("workspace.json", `${WS}/GitHub/workspace.json`),
      ]),
    ]),
  );

  test("reconoce una carpeta con manifiesto", () => {
    const check = workspaceCheck(vault);
    expect(check(`${WS}/GitHub`)).toBe(true);
    expect(check(`${WS}\\GitHub`)).toBe(true);
  });

  test("rechaza una carpeta sin manifiesto", () => {
    expect(workspaceCheck(vault)(`${WS}/Gmail`)).toBe(false);
  });
});

describe("isWorkspacePackageFolder", () => {
  const vault = fakeVault(
    folder(WS, [
      folder(`${WS}/GitHub`, [
        file("workspace.json", `${WS}/GitHub/workspace.json`),
      ]),
    ]),
  );

  test("combina la ruta bajo Workspaces con el manifiesto", () => {
    expect(isWorkspacePackageFolder(vault, `${WS}/GitHub`)).toBe(true);
    expect(isWorkspacePackageFolder(vault, "Otra/GitHub")).toBe(false);
  });
});
