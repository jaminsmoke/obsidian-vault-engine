import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  WORKSPACE_FORMAT_VERSION,
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  classifyWorkspaceFolder,
  isFamilyFolder,
  isLooseUnderWorkspaces,
  isWorkspaceFolder,
  isWorkspaceManifestPath,
  parseWorkspaceManifest,
  serializeWorkspaceManifest,
  workspaceFolderForFile,
  workspaceTreeLabel,
} from "../src/workflows/workspace/format";

const reposManifest = resolve(
  import.meta.dir,
  "../ComposioPluginVault/Workspaces/GitHub/Repositorios sin actividad/workspace.json",
);

describe("workspace formato", () => {
  test("constantes y rutas de manifiesto", () => {
    expect(WORKSPACES_ROOT).toBe("Workspaces");
    expect(WORKSPACE_MANIFEST_NAME).toBe("workspace.json");
    expect(isWorkspaceManifestPath("Workspaces/GitHub/a/workspace.json")).toBe(true);
    expect(isWorkspaceManifestPath("Workspaces/workspace.json")).toBe(true);
    expect(isWorkspaceManifestPath("Workspaces/a/Flujo.workflow")).toBe(false);
  });

  test("discrimina family vs workspace por profundidad y manifiesto", () => {
    const manifests = new Set(["Workspaces/GitHub/Repositorios sin actividad"]);
    const has = (folder: string) => manifests.has(folder);

    expect(isFamilyFolder("Workspaces/GitHub", has)).toBe(true);
    expect(isWorkspaceFolder("Workspaces/GitHub", has)).toBe(false);
    expect(isWorkspaceFolder("Workspaces/GitHub/Repositorios sin actividad", has)).toBe(true);
    expect(isWorkspaceFolder("Workspaces/solo", has)).toBe(false);

    manifests.add("Workspaces/solo");
    expect(isWorkspaceFolder("Workspaces/solo", has)).toBe(true);
    expect(isFamilyFolder("Workspaces/solo", has)).toBe(false);

    expect(
      workspaceFolderForFile(
        "Workspaces/GitHub/Repositorios sin actividad/Flujo.workflow",
        has,
      ),
    ).toBe("Workspaces/GitHub/Repositorios sin actividad");
    expect(workspaceFolderForFile("Workspaces/GitHub/Flujo.workflow", has)).toBeUndefined();
  });

  test("rechaza workspace anidado si la family tiene manifiesto", () => {
    const has = (folder: string) =>
      folder === "Workspaces/GitHub" || folder === "Workspaces/GitHub/hijo";
    expect(isWorkspaceFolder("Workspaces/GitHub/hijo", has)).toBe(false);
  });

  test("parsea el manifiesto del ejemplo migrado", () => {
    const doc = parseWorkspaceManifest(readFileSync(reposManifest, "utf8"));
    expect(doc.composioWorkspaceVersion).toBe(WORKSPACE_FORMAT_VERSION);
    expect(doc.id).toBe("github.repositorios-sin-actividad");
    expect(doc.family).toBe("GitHub");
    expect(doc.workflow).toBe("Flujo.workflow");
    expect(doc.workpage).toBe("Herramienta.workpage");
    expect(doc.base).toBe("Resultados.base");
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

  test("etiquetas del árbol y archivos sueltos fuera de un workspace", () => {
    expect(workspaceTreeLabel("root")).toBe("workspaces");
    expect(workspaceTreeLabel("family")).toBe("family");
    expect(workspaceTreeLabel("workspace")).toBe("workspace");

    const manifests = new Set(["Workspaces/GitHub/Repositorios sin actividad"]);
    const has = (folder: string) => manifests.has(folder);
    expect(classifyWorkspaceFolder("Workspaces", has)).toBe("root");
    expect(classifyWorkspaceFolder("Workspaces/GitHub", has)).toBe("family");
    expect(classifyWorkspaceFolder("Workspaces/GitHub/Repositorios sin actividad", has)).toBe("workspace");
    expect(classifyWorkspaceFolder("Paneles", has)).toBeUndefined();

    expect(isLooseUnderWorkspaces("Workspaces/nota.md", has)).toBe(true);
    expect(isLooseUnderWorkspaces("Workspaces/GitHub/readme.md", has)).toBe(true);
    expect(
      isLooseUnderWorkspaces(
        "Workspaces/GitHub/Repositorios sin actividad/Flujo.workflow",
        has,
      ),
    ).toBe(false);
  });
});
