import { describe, expect, test } from "bun:test";
import { withLocale } from "../src/i18n";
import { emptyPrintCopy } from "../src/workflows/ui/output";
import type { PrintNode } from "../src/workflows/nodes/types";

const print = (partial: Partial<PrintNode> = {}): PrintNode => ({
  type: "print",
  id: "resultado",
  format: "table",
  columns: [],
  ...partial,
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
