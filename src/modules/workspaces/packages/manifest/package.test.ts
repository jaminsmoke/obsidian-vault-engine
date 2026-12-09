import { describe, expect, test } from "bun:test";
import type { Vault } from "obsidian";
import {
  isWorkspacePackageFolder,
  manifestFoldersInTree,
  workspaceCheck,
  workspaceManifestFolders,
} from "./package";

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
      path === "Workspaces" ? tree : null,
    getFiles: () => files,
  } as unknown as Vault;
}

describe("manifestFoldersInTree", () => {
  test("recoge las carpetas con workspace.json en cualquier nivel", () => {
    const tree = folder("Workspaces", [
      folder("Workspaces/GitHub", [
        folder("Workspaces/GitHub/Repos", [
          file("workspace.json", "Workspaces/GitHub/Repos/workspace.json"),
        ]),
        file("nota.md", "Workspaces/GitHub/nota.md"),
      ]),
      folder("Workspaces/Gmail", [
        file("workspace.json", "Workspaces/Gmail/workspace.json"),
      ]),
    ]);
    expect([...manifestFoldersInTree(tree)]).toEqual([
      "Workspaces/GitHub/Repos",
      "Workspaces/Gmail",
    ]);
  });

  test("normaliza separadores de Windows", () => {
    const tree = folder("Workspaces", [
      folder("Workspaces\\GitHub\\Repos", [
        file("workspace.json", "Workspaces\\GitHub\\Repos\\workspace.json"),
      ]),
    ]);
    expect([...manifestFoldersInTree(tree)]).toEqual(["Workspaces/GitHub/Repos"]);
  });

  test("sin carpeta raíz válida devuelve un conjunto vacío", () => {
    expect(manifestFoldersInTree(null).size).toBe(0);
    expect(manifestFoldersInTree(file("workspace.json", "x")).size).toBe(0);
  });
});

describe("workspaceManifestFolders", () => {
  test("usa el árbol y completa con getFiles", () => {
    const tree = folder("Workspaces", [
      folder("Workspaces/GitHub", [
        file("workspace.json", "Workspaces/GitHub/workspace.json"),
      ]),
    ]);
    const vault = fakeVault(tree, [
      file(
        "workspace.json",
        "Workspaces/Gmail/workspace.json",
        "Workspaces/Gmail",
      ),
    ]);
    expect([...workspaceManifestFolders(vault)]).toEqual([
      "Workspaces/GitHub",
      "Workspaces/Gmail",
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
    folder("Workspaces", [
      folder("Workspaces/GitHub", [
        file("workspace.json", "Workspaces/GitHub/workspace.json"),
      ]),
    ]),
  );

  test("reconoce una carpeta con manifiesto", () => {
    const check = workspaceCheck(vault);
    expect(check("Workspaces/GitHub")).toBe(true);
    expect(check("Workspaces\\GitHub")).toBe(true);
  });

  test("rechaza una carpeta sin manifiesto", () => {
    expect(workspaceCheck(vault)("Workspaces/Gmail")).toBe(false);
  });
});

describe("isWorkspacePackageFolder", () => {
  const vault = fakeVault(
    folder("Workspaces", [
      folder("Workspaces/GitHub", [
        file("workspace.json", "Workspaces/GitHub/workspace.json"),
      ]),
    ]),
  );

  test("combina la ruta bajo Workspaces con el manifiesto", () => {
    expect(isWorkspacePackageFolder(vault, "Workspaces/GitHub")).toBe(true);
    expect(isWorkspacePackageFolder(vault, "Otra/GitHub")).toBe(false);
  });
});
