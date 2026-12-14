import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../core/i18n";
import type { WorkflowResult } from "../engine/run/run";
import { isProjectionManifest, projectBaseRows, rowFilePattern } from "./rows";

const result = (data: unknown, base: Record<string, string> | undefined): WorkflowResult => ({
  node: { type: "return", id: "fin", name: "repos", base },
  data,
});

describe("projectBaseRows", () => {
  test("publica una fila por elemento con nombre correlativo", () => {
    const projection = projectBaseRows(
      "github.repos",
      result([{ name: "uno" }, { name: "dos" }], { titulo: "name" }),
      "2026-12-08T12:00:00Z",
    );

    expect(projection.workflow).toBe("github.repos");
    expect(projection.output).toBe("repos");
    expect(projection.rows.map((row) => row.name)).toEqual([
      "fila-0001.md",
      "fila-0002.md",
    ]);
    expect(projection.rows[0]?.content).toContain('titulo: "uno"');
    expect(projection.rows[0]?.content).toContain('composio_registro: "fila"');
    expect(projection.rows[0]?.content).toContain('composio_salida: "repos"');
    expect(projection.manifest).toContain('composio_registro: "publicacion"');
    expect(projection.manifest).toContain("composio_filas: 2");
  });

  test("convierte nulos y valida escalares", () => {
    const projection = projectBaseRows(
      "wf",
      result([{ name: null, stars: 3, activo: true }], {
        titulo: "name",
        estrellas: "stars",
        activo: "activo",
      }),
      "2026-12-08",
    );
    expect(projection.rows[0]?.content).toContain("titulo: null");
    expect(projection.rows[0]?.content).toContain("estrellas: 3");
    expect(projection.rows[0]?.content).toContain("activo: true");

    withLocale("es", () => {
      expect(() =>
        projectBaseRows("wf", result([{ name: { a: 1 } }], { titulo: "name" }), "x"),
      ).toThrow("La columna titulo necesita un valor simple.");
    });
  });

  test("exige base y lista de datos", () => {
    withLocale("es", () => {
      expect(() => projectBaseRows("wf", result([], undefined), "x")).toThrow(
        "necesita una lista para generar su Base.",
      );
      expect(() =>
        projectBaseRows("wf", result({ a: 1 }, { titulo: "name" }), "x"),
      ).toThrow("necesita una lista para generar su Base.");
    });
  });

  test("respeta el tope de filas", () => {
    const many = Array.from({ length: 2001 }, (_, index) => ({ name: String(index) }));
    withLocale("es", () => {
      expect(() =>
        projectBaseRows("wf", result(many, { titulo: "name" }), "x"),
      ).toThrow("Se pueden publicar hasta 2000 filas en una Base.");
    });
  });

  test("el patrón de fila solo acepta nombres correlativos", () => {
    expect(rowFilePattern.test("fila-0001.md")).toBe(true);
    expect(rowFilePattern.test("fila-1.md")).toBe(false);
    expect(rowFilePattern.test("fila-0001.markdown")).toBe(false);
  });
});

describe("isProjectionManifest", () => {
  const source = projectBaseRows(
    "github.repos",
    result([{ name: "uno" }], { titulo: "name" }),
    "2026-12-08",
  );

  test("reconoce un manifiesto de la misma publicación", () => {
    const manifest = {
      composio_generado: true,
      composio_registro: "publicacion",
      composio_workflow: "github.repos",
      composio_salida: "repos",
    };
    expect(isProjectionManifest(manifest, source)).toBe(true);
  });

  test("rechaza otro workflow, otra salida o un registro distinto", () => {
    const base = {
      composio_generado: true,
      composio_registro: "publicacion",
      composio_workflow: "github.repos",
      composio_salida: "repos",
    };
    expect(isProjectionManifest({ ...base, composio_workflow: "otro" }, source)).toBe(false);
    expect(isProjectionManifest({ ...base, composio_salida: "otra" }, source)).toBe(false);
    expect(isProjectionManifest({ ...base, composio_registro: "fila" }, source)).toBe(false);
    expect(isProjectionManifest({ ...base, composio_generado: false }, source)).toBe(false);
  });

  test("rechaza valores que no son objetos", () => {
    expect(isProjectionManifest(null, source)).toBe(false);
    expect(isProjectionManifest("x", source)).toBe(false);
  });
});
