import { describe, expect, test } from "bun:test";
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
    expect(emptyPrintCopy(print({ label: "Archivados" }))).toEqual({
      title: "Ningún resultado en «Archivados» con estos criterios.",
      hint: "La consulta terminó bien; no hay filas que mostrar.",
    });
  });

  test("sin etiqueta no usa «Sin resultados» ni parece un error", () => {
    const copy = emptyPrintCopy(print());
    expect(copy.title).toBe("Ningún resultado con estos criterios.");
    expect(copy.hint).toContain("terminó bien");
    expect(copy.title.toLowerCase()).not.toContain("error");
    expect(copy.title).not.toBe("Sin resultados");
  });
});
