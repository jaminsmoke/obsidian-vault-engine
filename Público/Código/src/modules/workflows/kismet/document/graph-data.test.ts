import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { parseWorkflowDocument, serializeWorkflowDocument, WORKFLOW_DATA_FORMAT_VERSION, WORKFLOW_FORMAT_VERSION } from "./format";
import { isDataEdgeRecord, readWorkflowGraph } from "./graph";

const card = (id: string, config: unknown) => ({ id, type: "text", text: openWorkflowFence(JSON.stringify(config)) });
const parse = (source: string): unknown => JSON.parse(source);
const nodes = [
  card("c-e", { id: "inicio", type: "event", event: "manual" }),
  card("c-t", { id: "consulta", type: "tool", tool: "X", args: {} }),
  card("c-i", { id: "filtro", type: "if", op: "gt", path: "n", value: 1 }),
  card("c-p", { id: "fin", type: "print", format: "auto" }),
];
const flow = [
  { id: "f1", fromNode: "c-e", toNode: "c-t" },
  { id: "f2", fromNode: "c-t", toNode: "c-i" },
  { id: "f3", fromNode: "c-i", toNode: "c-p", label: "Sí" },
];
const wire = (fromNode: string, fromPin: string, toNode: string, toPin: string) => ({ id: `${fromPin}-${toPin}`, fromNode, fromPin, toNode, toPin });

describe("cables de datos explícitos en el grafo (P256)", () => {
  test("un documento sin cables de datos se lee igual que antes", () => {
    const graph = readWorkflowGraph({ nodes, edges: flow }, parse);
    expect(graph.data).toEqual([]);
    expect(graph.outgoing.get("filtro")).toEqual([{ from: "filtro", to: "fin", port: "true" }]);
  });

  test("los cables de datos no cuentan como entrada de flujo ni como ciclo", () => {
    const edges = [...flow, wire("c-e", "data-next", "c-p", "data-in"), wire("c-t", "data-next", "c-i", "threshold")];
    const graph = readWorkflowGraph({ nodes, edges }, parse);
    expect(graph.data).toEqual([
      { from: "inicio", fromPin: "data-next", to: "fin", toPin: "data-in" },
      { from: "consulta", fromPin: "data-next", to: "filtro", toPin: "threshold" },
    ]);
    expect(graph.outgoing.get("inicio")).toEqual([{ from: "inicio", to: "consulta", port: "next" }]);
    expect(isDataEdgeRecord(edges.at(-1))).toBe(true);
    expect(isDataEdgeRecord(flow[0])).toBe(false);
  });

  test("rechaza pines inexistentes, entradas duplicadas y cables a sí mismo", () => {
    withLocale("es", () => {
      expect(() => readWorkflowGraph({ nodes, edges: [...flow, wire("c-p", "data-next", "c-t", "data-in")] }, parse))
        .toThrow("usa un pin que no existe");
      expect(() => readWorkflowGraph({ nodes, edges: [...flow, wire("c-e", "data-next", "c-t", "nada")] }, parse))
        .toThrow("usa un pin que no existe");
      expect(() => readWorkflowGraph({ nodes, edges: [
        ...flow, wire("c-e", "data-next", "c-p", "data-in"), { ...wire("c-t", "data-next", "c-p", "data-in"), id: "otro" },
      ] }, parse)).toThrow("La entrada data-in de fin ya tiene un cable de datos.");
      expect(() => readWorkflowGraph({ nodes, edges: [...flow, wire("c-t", "data-next", "c-t", "data-in")] }, parse))
        .toThrow();
    });
  });

  test("el formato sube a la versión 2 solo si hay cables de datos", () => {
    const plain = parseWorkflowDocument(serializeWorkflowDocument({ nodes, edges: flow }));
    expect(plain.composioWorkflowVersion).toBe(WORKFLOW_FORMAT_VERSION);
    const typed = parseWorkflowDocument(serializeWorkflowDocument({ nodes, edges: [...flow, wire("c-e", "data-next", "c-p", "data-in")] }));
    expect(typed.composioWorkflowVersion).toBe(WORKFLOW_DATA_FORMAT_VERSION);
    expect(WORKFLOW_DATA_FORMAT_VERSION).toBe(2);
    const future = parseWorkflowDocument(serializeWorkflowDocument({ nodes, edges: flow, composioWorkflowVersion: 3 }));
    expect(future.composioWorkflowVersion).toBe(3);
  });
});
