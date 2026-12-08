import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  WORKPAGE_FILE_EXTENSION,
  WORKPAGE_FORMAT_VERSION,
  isWorkpageExtension,
  isWorkpagePath,
  parseWorkpageDocument,
  serializeWorkpageDocument,
  workpageFileExtensions,
  workpageRefToPanelSource,
} from "../src/workflows/workpage/format";

const examplePath = resolve(
  import.meta.dir,
  "../ComposioPluginVault/Workflows/GitHub/Repositorios sin actividad/Herramienta.workpage",
);

describe("work page formato", () => {
  test("reconoce la extensión .workpage", () => {
    expect(WORKPAGE_FILE_EXTENSION).toBe("workpage");
    expect(workpageFileExtensions()).toEqual(["workpage"]);
    expect(isWorkpageExtension("workpage")).toBe(true);
    expect(isWorkpageExtension("workflow")).toBe(false);
    expect(isWorkpagePath("Workflows/GitHub/Herramienta.workpage")).toBe(true);
  });

  test("parsea el ejemplo de la bóveda", () => {
    const doc = parseWorkpageDocument(readFileSync(examplePath, "utf8"));
    expect(doc.composioWorkpageVersion).toBe(WORKPAGE_FORMAT_VERSION);
    expect(doc.title).toBe("Repositorios sin actividad");
    expect(doc.workflows).toHaveLength(2);
    expect(doc.workflows[0]?.workflow).toBe("github.repositorios-sin-actividad");
    expect(doc.workflows[0]?.base).toBe("Resultados.base#Repositorios");
    expect(doc.workflows[1]?.with).toEqual({ dias: 90 });
  });

  test("parsea el gemelo V1 con header y sections", () => {
    const path = resolve(
      import.meta.dir,
      "../ComposioPluginVault/Workflows/GitHub/Repositorios sin actividad/Herramienta.v1-json.workpage",
    );
    const doc = parseWorkpageDocument(readFileSync(path, "utf8"));
    expect(doc.header?.banner).toBe("Documentación/Desarrollo/images/panel.png");
    expect(doc.header?.subtitle).toContain("JSON");
    expect(doc.sections).toHaveLength(2);
    expect(doc.sections?.[0]?.title).toBe("Qué hace");
    expect(doc.workflows).toHaveLength(2);
  });

  test("rechaza banner fuera del vault", () => {
    expect(() =>
      parseWorkpageDocument(
        JSON.stringify({
          title: "x",
          header: { banner: "https://evil.example/a.png" },
          workflows: [{ workflow: "a.b" }],
        }),
      ),
    ).toThrow(/ruta relativa/);
  });

  test("round-trip serialize → parse", () => {
    const once = parseWorkpageDocument(readFileSync(examplePath, "utf8"));
    const twice = parseWorkpageDocument(serializeWorkpageDocument(once));
    expect(twice.title).toBe(once.title);
    expect(twice.workflows).toEqual(once.workflows);
    expect(twice.composioWorkpageVersion).toBe(WORKPAGE_FORMAT_VERSION);
  });

  test("workpageRefToPanelSource genera un bloque view", () => {
    const source = workpageRefToPanelSource({
      workflow: "github.repositorios-sin-actividad",
      label: "Demo",
      with: { dias: 90 },
      output: "repositorios",
    });
    expect(source).toContain("type: view");
    expect(source).toContain("workflow: github.repositorios-sin-actividad");
    expect(source).toContain("\"dias\":90");
    expect(source).toContain("output: repositorios");
  });

  test("rechaza documentos incompletos", () => {
    expect(() => parseWorkpageDocument("{}")).toThrow(/title/);
    expect(() => parseWorkpageDocument('{"title":"x"}')).toThrow(/workflows/);
    expect(() =>
      parseWorkpageDocument('{"title":"x","workflows":[{}]}'),
    ).toThrow(/workflow/);
  });
});
