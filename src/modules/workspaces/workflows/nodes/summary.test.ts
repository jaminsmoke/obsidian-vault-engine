import { expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { nodeSummary } from "./summary";
import type { WorkflowNode } from "./types";

const node = (value: Record<string, unknown>) => value as WorkflowNode;

test("nodeSummary describe la configuración de cada tipo", () => {
  withLocale("es", () => {
    expect(nodeSummary(node({ type: "event", id: "e", event: "manual", workflow: "a.b" }))).toBe("a.b");
    expect(nodeSummary(node({ type: "event", id: "e", event: "custom", name: "revision", legacyStart: false })))
      .toBe("revision");
    expect(nodeSummary(node({ type: "event", id: "e", event: "manual", legacyStart: true })))
      .toBe("Formato antiguo (start)");
    expect(nodeSummary(node({ type: "tool", id: "t", tool: "GITHUB_X", account: "yo" })))
      .toBe("GITHUB_X · yo");
    expect(nodeSummary(node({ type: "call", id: "c", workflow: "a.b", output: "datos" })))
      .toBe("a.b → datos");
    expect(nodeSummary(node({ type: "for", id: "f", path: "items" }))).toContain("items");
    expect(nodeSummary(node({ type: "set", id: "s", name: "total", value: 5 }))).toBe("total = 5");
    expect(nodeSummary(node({ type: "return", id: "r", name: "datos", base: { n: "nombre" } })))
      .toContain("datos");
    expect(nodeSummary(node({ type: "if", id: "i", op: "older-than-days", path: "fecha", value: 30 })))
      .toContain("fecha");
  });
});

test("una consulta Dataview larga se resume sin pasar de 80 caracteres", () => {
  const query = "TABLE length(rows) AS Total FROM \"Documentación/Desarrollo/Conexiones\" WHERE toolkit GROUP BY toolkit";
  const summary = nodeSummary(node({ type: "dataview", id: "d", query }));
  expect(summary?.endsWith("…")).toBe(true);
  expect(summary?.length).toBeLessThanOrEqual(80);
});
