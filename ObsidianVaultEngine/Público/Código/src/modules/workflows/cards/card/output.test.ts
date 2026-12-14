import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { automaticFormat, emptyPrintCopy } from "./output";
import type { PrintNode } from "../../kismet/nodes/types";

const print = (partial: Partial<PrintNode> = {}): PrintNode => ({
  type: "print",
  id: "resultado",
  format: "table",
  columns: [],
  ...partial,
});

describe("automaticFormat", () => {
  test("usa tabla cuando todas las filas son registros", () => {
    expect(automaticFormat([{ toolkit: "gmail", Total: 63 }, { toolkit: "notion", Total: 62 }]))
      .toBe("table");
  });

  test("usa lista para escalares, mixtos o vacío", () => {
    expect(automaticFormat(["a", "b"])).toBe("list");
    expect(automaticFormat([1, 2])).toBe("list");
    expect(automaticFormat([{ a: 1 }, 2])).toBe("list");
    expect(automaticFormat([])).toBe("list");
  });

  test("un objeto suelto es JSON y un escalar es texto", () => {
    expect(automaticFormat({ a: 1 })).toBe("json");
    expect(automaticFormat("hola")).toBe("text");
    expect(automaticFormat(null)).toBe("text");
  });
});

describe("emptyPrintCopy", () => {
  test("con etiqueta deja claro que la lista vacía es legítima", () => {
    expect(withLocale("es", () => emptyPrintCopy(print({ label: "Archivados" })))).toEqual({
      title: "Ningún resultado en «Archivados» con estos criterios.",
      hint: "La consulta terminó bien; no hay filas que mostrar.",
    });
  });

  test("en inglés mantiene el mismo tono sin error", () => {
    const copy = withLocale("en", () => emptyPrintCopy(print({ label: "Archived" })));
    expect(copy.title).toBe("No results in “Archived” with these criteria.");
    expect(copy.hint).toContain("finished successfully");
  });

  test("sin etiqueta no usa «Sin resultados» ni parece un error", () => {
    const copy = withLocale("es", () => emptyPrintCopy(print()));
    expect(copy.title).toBe("Ningún resultado con estos criterios.");
    expect(copy.hint).toContain("terminó bien");
    expect(copy.title.toLowerCase()).not.toContain("error");
    expect(copy.title).not.toBe("Sin resultados");
  });
});
