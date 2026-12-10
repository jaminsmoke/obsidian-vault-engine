import { describe, expect, test } from "bun:test";
import { dataviewFormOptions } from "./options";

describe("dataviewFormOptions", () => {
  test("usa File por defecto y la ruta como etiqueta", () => {
    expect(dataviewFormOptions([
      { File: "Notas/a.md", estado: "Por hacer" },
      { File: "Notas/b.md", estado: "Hecho" },
    ], { query: "TABLE FROM \"Notas\"" })).toEqual([
      { label: "Notas/a.md", value: "Notas/a.md" },
      { label: "Notas/b.md", value: "Notas/b.md" },
    ]);
  });

  test("respeta valuePath y labelPath", () => {
    expect(dataviewFormOptions([
      { File: "Notas/a.md", titulo: "Alfa" },
      { File: "Notas/b.md", titulo: "Beta" },
    ], {
      query: "TABLE titulo FROM \"Notas\"",
      valuePath: "File",
      labelPath: "titulo",
    })).toEqual([
      { label: "Alfa", value: "Notas/a.md" },
      { label: "Beta", value: "Notas/b.md" },
    ]);
  });

  test("usa value en LIST y path en TASK", () => {
    expect(dataviewFormOptions([{ value: "a" }, { value: "b" }], { query: "LIST" }))
      .toEqual([{ label: "a", value: "a" }, { label: "b", value: "b" }]);
    expect(dataviewFormOptions([{ path: "Notas/a.md", text: "Tarea" }], { query: "TASK" }))
      .toEqual([{ label: "Notas/a.md", value: "Notas/a.md" }]);
  });

  test("deduplica y descarta filas sin valor", () => {
    expect(dataviewFormOptions([
      { File: "a.md" },
      { File: "a.md" },
      { File: " " },
      { otro: 1 },
    ], { query: "TABLE" })).toEqual([{ label: "a.md", value: "a.md" }]);
  });
});
