import { describe, expect, test } from "bun:test";
import {
  BASE_FILE_EXTENSION,
  CANVAS_FILE_EXTENSION,
  WORKFLOW_FILE_EXTENSION,
  WORKPAGE_FILE_EXTENSION,
  isFileExtension,
  isLocalNamedFile,
  pathHasExtension,
} from "./extensions";

describe("extensiones", () => {
  test("las constantes no llevan punto", () => {
    expect(WORKFLOW_FILE_EXTENSION).toBe("workflow");
    expect(CANVAS_FILE_EXTENSION).toBe("canvas");
    expect(WORKPAGE_FILE_EXTENSION).toBe("workpage");
    expect(BASE_FILE_EXTENSION).toBe("base");
  });

  test("isFileExtension ignora mayúsculas en la extensión", () => {
    expect(isFileExtension("WORKFLOW", "workflow")).toBe(true);
    expect(isFileExtension("Canvas", "canvas")).toBe(true);
    expect(isFileExtension("workflow", "canvas")).toBe(false);
  });

  test("pathHasExtension ignora mayúsculas en la ruta", () => {
    expect(pathHasExtension("Paneles/Nota.WORKFLOW", "workflow")).toBe(true);
    expect(pathHasExtension("Paneles/Nota.workflow.md", "workflow")).toBe(false);
  });

  test("isLocalNamedFile acepta solo un nombre suelto", () => {
    expect(isLocalNamedFile("Nota.workflow", "workflow")).toBe(true);
    expect(isLocalNamedFile("Nota.WORKFLOW", "workflow")).toBe(true);
    expect(isLocalNamedFile("Paneles/Nota.workflow", "workflow")).toBe(false);
    expect(isLocalNamedFile("Paneles\\Nota.workflow", "workflow")).toBe(false);
    expect(isLocalNamedFile("../Nota.workflow", "workflow")).toBe(false);
    expect(isLocalNamedFile("Nota.canvas", "workflow")).toBe(false);
  });
});
