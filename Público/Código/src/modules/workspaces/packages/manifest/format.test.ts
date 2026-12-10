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
  "../../../../../../../Público/Lógica/Workspaces/GitHub/Repositories List/workspace.json",
);

const WS = "Público/Lógica/Workspaces";

describe("workspace formato", () => {
  test("constantes y rutas de manifiesto", () => {
    expect(WORKSPACES_ROOT).toBe(WS);
    expect(WORKSPACE_MANIFEST_NAME).toBe("workspace.json");
    expect(isWorkspaceManifestPath(`${WS}/GitHub/a/workspace.json`)).toBe(true);
    expect(isWorkspaceManifestPath(`${WS}/workspace.json`)).toBe(true);
    expect(isWorkspaceManifestPath(`${WS}/a/Flujo.workflow`)).toBe(false);
  });

  test("discrimina workspace por profundidad y manifiesto", () => {
    const manifests = new Set([`${WS}/GitHub/demo`]);
    const has = (folder: string) => manifests.has(folder);

    expect(isWorkspaceFolder(`${WS}/GitHub`, has)).toBe(false);
    expect(isWorkspaceFolder(`${WS}/GitHub/demo`, has)).toBe(true);
    expect(isWorkspaceFolder(`${WS}/solo`, has)).toBe(false);

    manifests.add(`${WS}/solo`);
    expect(isWorkspaceFolder(`${WS}/solo`, has)).toBe(true);

    expect(
      workspaceFolderForFile(`${WS}/GitHub/demo/Flujo.workflow`, has),
    ).toBe(`${WS}/GitHub/demo`);
    expect(workspaceFolderForFile(`${WS}/GitHub/Flujo.workflow`, has)).toBeUndefined();
  });

  test("rechaza workspace anidado si la family tiene manifiesto", () => {
    const has = (folder: string) =>
      folder === `${WS}/GitHub` || folder === `${WS}/GitHub/hijo`;
    expect(isWorkspaceFolder(`${WS}/GitHub/hijo`, has)).toBe(false);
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
