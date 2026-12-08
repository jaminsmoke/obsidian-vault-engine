import { describe, expect, test } from "bun:test";
import { withLocale } from "../src/i18n";
import {
  canUseWorkspaces,
  slugifyWorkspaceName,
  workpageFileFromTitle,
  workflowFileFromTitle,
  workflowIdForFile,
} from "../src/workflows/workspace/gates";
import { parseWorkpageDocument, serializeWorkpageDocument } from "../src/workflows/workpage/format";

describe("canUseWorkspaces", () => {
  test("exige interruptor y Project API key", () => {
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "ak_x" })).toBe(true);
    expect(canUseWorkspaces({ workspacesEnabled: false, projectApiKey: "ak_x" })).toBe(false);
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "" })).toBe(false);
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "   " })).toBe(false);
  });
});

describe("slugifyWorkspaceName", () => {
  test("normaliza títulos a ids de carpeta", () => {
    expect(slugifyWorkspaceName("Ejemplo Mínimo")).toBe("ejemplo-minimo");
    expect(slugifyWorkspaceName("  GitHub  ")).toBe("github");
    expect(slugifyWorkspaceName("!!!")).toBe("");
  });
});

describe("workflowFileFromTitle", () => {
  test("genera un .workflow seguro", () => {
    expect(workflowFileFromTitle("Segundo flujo")).toBe("segundo-flujo.workflow");
    expect(workflowFileFromTitle("Otro.workflow")).toBe("otro.workflow");
  });

  test("rechaza vacío o inválido", () => {
    withLocale("es", () => {
      expect(() => workflowFileFromTitle("   ")).toThrow(/nombre/);
      expect(() => workflowFileFromTitle("!!!")).toThrow(/válido/);
    });
    withLocale("en", () => {
      expect(() => workflowFileFromTitle("   ")).toThrow(/name/);
      expect(() => workflowFileFromTitle("!!!")).toThrow(/valid/);
    });
  });
});

describe("workflowIdForFile", () => {
  test("primario usa el id del manifiesto; adicionales lo sufijan", () => {
    expect(workflowIdForFile("ejemplo.minimo", "Flujo.workflow", true)).toBe("ejemplo.minimo");
    expect(workflowIdForFile("ejemplo.minimo", "segundo-flujo.workflow", false)).toBe(
      "ejemplo.minimo.segundo-flujo",
    );
  });
});

describe("workpageFileFromTitle", () => {
  test("genera un .workpage seguro", () => {
    expect(workpageFileFromTitle("Herramienta")).toBe("herramienta.workpage");
    expect(workpageFileFromTitle("Panel.workpage")).toBe("panel.workpage");
  });

  test("rechaza vacío o inválido", () => {
    withLocale("es", () => {
      expect(() => workpageFileFromTitle("   ")).toThrow(/nombre/);
      expect(() => workpageFileFromTitle("!!!")).toThrow(/válido/);
    });
  });
});

describe("workpage mínima", () => {
  test("JSON con título y workflows vacío es válido", () => {
    const raw = serializeWorkpageDocument({
      composioWorkpageVersion: 1,
      title: "Herramienta",
      workflows: [],
    });
    const doc = parseWorkpageDocument(raw);
    expect(doc.title).toBe("Herramienta");
    expect(doc.workflows).toEqual([]);
  });
});
