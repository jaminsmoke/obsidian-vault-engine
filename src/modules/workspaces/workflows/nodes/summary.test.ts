import { expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { nodeSummary } from "./summary";

test("distingue el formato visible del nombre de una salida publicada", () => {
  withLocale("es", () => {
    expect(nodeSummary({ type: "print", id: "p", format: "auto", columns: [] })).toBe("Formato · Automático");
    expect(nodeSummary({ type: "print", id: "p", format: "table", columns: [] })).toBe("Formato · Tabla");
    expect(nodeSummary({ type: "print", id: "p", format: "list", columns: [] })).toBe("Formato · Lista");
    expect(nodeSummary({ type: "return", id: "r", name: "datos", base: { nombre: "name" } })).toBe("Salida datos · Base");
  });
});

test("usa la acción de catálogo o el identificador de respaldo sin mostrar la cuenta", () => {
  const node = { type: "tool", id: "t", tool: "GITHUB_LIST_REPOS", account: "mi-cuenta", args: { value: "local" } } as const;
  const toolkit = { slug: "github", name: "GitHub" };
  expect(nodeSummary(node)).toBe("GITHUB_LIST_REPOS");
  expect(nodeSummary(node, { tool: { name: "List repositories", toolkit } })).toBe("GitHub · List repositories");
  expect(nodeSummary(node, { tool: { name: "", toolkit } })).toBe("GitHub · GITHUB_LIST_REPOS");
});

test("resume consultas por tipo de DQL y origen o agrupación, sin copiar el cuerpo", () => {
  withLocale("es", () => {
    expect(nodeSummary({ type: "dataview", id: "d", query: "list", origin: "Notas/Portada.md" }))
      .toBe("LIST · Notas/Portada.md");
    expect(nodeSummary({
      type: "dataview", id: "d",
      query: 'TABLE length(rows) AS "GROUP BY decoy"\nFROM "Conexiones"\nGROUP BY toolkit\nSORT length(rows) DESC',
    })).toBe("TABLE · Agrupa por toolkit");
    expect(nodeSummary({ type: "dataview", id: "d", query: 'TASK WHERE text = "GROUP BY decoy here"' })).toBe("TASK");
  });
});

test("explica destino, ruta de lista, operador y contrato de llamada", () => {
  withLocale("es", () => {
    expect(nodeSummary({ type: "templater", id: "t", template: "Plantillas/Acta.md", folder: "Equipo/Actas" }))
      .toBe("Acta.md → Actas");
    expect(nodeSummary({ type: "for", id: "f", path: "items" })).toBe("Recorre items");
    expect(nodeSummary({ type: "for", id: "f" })).toBe("Lista de entrada");
    expect(nodeSummary({ type: "if", id: "i", op: "eq", path: "archived", value: true })).toBe("archived · es igual a");
    expect(nodeSummary({ type: "if", id: "i", op: "older-than-days", path: "fecha", value: "{{input.dias}}" }))
      .toBe("fecha · antigüedad mínima en días · dias");
    expect(nodeSummary({ type: "call", id: "c", workflow: "a.b", output: "datos" })).toBe("a.b");
  });
});
