import { describe, expect, test } from "bun:test";
import {
  resolveLogicalFolder,
  validateWorkflowCreation,
  workflowFileFromTitle,
  workflowFilePreview,
  workflowTitleChanges,
} from "./validation";

describe("validación de creación de workflow", () => {
  test("rechaza nombres vacíos, no latinos y puntos", () => {
    for (const title of ["", "日本語", "...", "_", "-.workflow", ".workflow"]) {
      expect(() => workflowFileFromTitle(title)).toThrow();
    }
    expect(workflowFileFromTitle("Revisión de datos.workflow")).toBe("revision-de-datos.workflow");
  });

  test("la vista previa muestra el nombre final y avisa cuando cambia", () => {
    expect(workflowFilePreview("Reunión semanal ñandú")).toBe("reunion-semanal-nandu.workflow");
    expect(workflowFilePreview("Segundo flujo")).toBe("segundo-flujo.workflow");
    expect(workflowFilePreview("日本語")).toBeNull();
    expect(workflowFilePreview("  ")).toBeNull();

    expect(workflowTitleChanges("Reunión semanal ñandú", "reunion-semanal-nandu.workflow")).toBe(true);
    expect(workflowTitleChanges("segundo flujo", "segundo-flujo.workflow")).toBe(true);
    expect(workflowTitleChanges("segundo-flujo", "segundo-flujo.workflow")).toBe(false);
    expect(workflowTitleChanges("Segundo-flujo.workflow", "segundo-flujo.workflow")).toBe(false);
  });

  test("rechaza rutas absolutas, navegación y caracteres reservados en ambas zonas", () => {
    for (const zone of ["public", "private"] as const) {
      for (const folder of ["../escape", "foo/../escape", "./foo", "/escape", "C:/escape", "foo\\bar", "foo//bar", "foo?bar", "foo/ ", "foo/./bar"]) {
        expect(() => resolveLogicalFolder(zone, folder)).toThrow();
      }
    }
    expect(resolveLogicalFolder("public", "Notas/Diarias")).toBe("Público/Lógica/Notas/Diarias");
    expect(resolveLogicalFolder("private", "")).toBe("Privado/Lógica");
  });

  test("detecta duplicados antes de crear carpetas y solo consulta rutas válidas", async () => {
    const checked: string[] = [];
    const exists = async (path: string) => { checked.push(path); return path === "Público/Lógica/Notas/ejemplo.workflow"; };
    const duplicate = await validateWorkflowCreation({ title: "Ejemplo", folder: "Notas" }, exists)
      .then(() => "", (error: Error) => error.message);
    expect(duplicate).toContain("ejemplo.workflow");
    expect(checked).toEqual(["Público/Lógica/Notas/ejemplo.workflow"]);
    for (const options of [{ title: "日本語", folder: "Nuevas" }, { title: "Ejemplo", folder: "../escape" }]) {
      const failed = await validateWorkflowCreation(options, exists).then(() => false, () => true);
      expect(failed).toBe(true);
    }
    expect(checked).toHaveLength(1);
  });
});
