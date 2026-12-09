import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  WORKSPACE_FORMAT_VERSION,
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  isWorkspaceFolder,
  isWorkspaceManifestPath,
  parseWorkspaceManifest,
  serializeWorkspaceManifest,
  workspaceFolderForFile,
} from "./format";

const ejemploManifest = resolve(
  import.meta.dir,
  "../../../../../ComposioPluginVault/Workspaces/GitHub/Repositories List/workspace.json",
);

describe("workspace formato", () => {
  test("constantes y rutas de manifiesto", () => {
    expect(WORKSPACES_ROOT).toBe("Workspaces");
    expect(WORKSPACE_MANIFEST_NAME).toBe("workspace.json");
    expect(isWorkspaceManifestPath("Workspaces/GitHub/a/workspace.json")).toBe(true);
    expect(isWorkspaceManifestPath("Workspaces/workspace.json")).toBe(true);
    expect(isWorkspaceManifestPath("Workspaces/a/Flujo.workflow")).toBe(false);
  });

  test("discrimina workspace por profundidad y manifiesto", () => {
    const manifests = new Set(["Workspaces/GitHub/demo"]);
    const has = (folder: string) => manifests.has(folder);

    expect(isWorkspaceFolder("Workspaces/GitHub", has)).toBe(false);
    expect(isWorkspaceFolder("Workspaces/GitHub/demo", has)).toBe(true);
    expect(isWorkspaceFolder("Workspaces/solo", has)).toBe(false);

    manifests.add("Workspaces/solo");
    expect(isWorkspaceFolder("Workspaces/solo", has)).toBe(true);

    expect(
      workspaceFolderForFile("Workspaces/GitHub/demo/Flujo.workflow", has),
    ).toBe("Workspaces/GitHub/demo");
    expect(workspaceFolderForFile("Workspaces/GitHub/Flujo.workflow", has)).toBeUndefined();
  });

  test("rechaza workspace anidado si la family tiene manifiesto", () => {
    const has = (folder: string) =>
      folder === "Workspaces/GitHub" || folder === "Workspaces/GitHub/hijo";
    expect(isWorkspaceFolder("Workspaces/GitHub/hijo", has)).toBe(false);
  });

  test("parsea el manifiesto del ejemplo GitHub Repositories List", () => {
    const doc = parseWorkspaceManifest(readFileSync(ejemploManifest, "utf8"));
    expect(doc.composioWorkspaceVersion).toBe(WORKSPACE_FORMAT_VERSION);
    expect(doc.id).toBe("github.repositories-list");
    expect(doc.title).toBe("Repositories List");
    expect(doc.family).toBe("GitHub");
    expect(doc.workflow).toBe("Flujo.workflow");
    expect(doc.workpage).toBe("Repositories List.workpage");
    expect(parseWorkspaceManifest(serializeWorkspaceManifest(doc))).toEqual(doc);
  });

  test("rechaza manifiestos incompletos o con rutas", () => {
    expect(() => parseWorkspaceManifest("{}")).toThrow(/composioWorkspaceVersion/);
    expect(() =>
      parseWorkspaceManifest(JSON.stringify({
        composioWorkspaceVersion: 1,
        id: "x",
        title: "X",
        workflow: "../Flujo.workflow",
      })),
    ).toThrow(/workflow/);
  });
});
