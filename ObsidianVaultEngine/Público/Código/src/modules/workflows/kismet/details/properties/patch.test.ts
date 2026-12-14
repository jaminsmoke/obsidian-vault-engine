import { describe, expect, test } from "bun:test";
import type { WorkflowGraph } from "../../document/graph";
import {
  applyPatch, durationText, eventKindPatch, eventReaching, nodeIdProblem, patchProblem, replacementPatch, yamlObject,
} from "./patch";

const parse = (source: string): unknown => Bun.YAML.parse(source);

describe("guardado por campo del panel Details (P249)", () => {
  const tool = { id: "consulta", type: "tool", tool: "EXAMPLE_LIST", args: {}, account: "cuenta" };

  test("applyPatch fija y borra claves sin tocar el resto", () => {
    expect(applyPatch(tool, { account: undefined, label: "Leer" }))
      .toEqual({ id: "consulta", type: "tool", tool: "EXAMPLE_LIST", args: {}, label: "Leer" });
    expect(tool).toHaveProperty("account", "cuenta");
  });

  test("patchProblem valida el nodo resultante antes de guardar", () => {
    expect(patchProblem(tool, { account: "otra" })).toBeUndefined();
    expect(patchProblem(tool, { tool: "minúsculas" })).toBeString();
    expect(patchProblem(tool, { paginate: { pageSize: 10 } })).toBeString();
    expect(patchProblem(tool, { paginate: { path: "items", pageSize: 10 } })).toBeUndefined();
    const event = { id: "inicio", type: "event", event: "interval", every: "15m" };
    expect(patchProblem(event, { every: "5s" })).toBeString();
    expect(patchProblem(event, { every: "2h" })).toBeUndefined();
  });

  test("replacementPatch deja el YAML igual al texto avanzado", () => {
    const next = { id: "consulta", type: "tool", tool: "EXAMPLE_LIST", args: { page: 2 } };
    const patch = replacementPatch(tool, next);
    expect(patch).toEqual({ ...next, account: undefined });
    expect(applyPatch(tool, patch)).toEqual(next);
  });

  test("nodeIdProblem: id libre y bien formado", () => {
    const taken = ["inicio", "consulta"];
    expect(nodeIdProblem(taken, "consulta", "consulta")).toBeUndefined();
    expect(nodeIdProblem(taken, "consulta", "leer")).toBeUndefined();
    expect(nodeIdProblem(taken, "consulta", "inicio")).toContain("inicio");
    expect(nodeIdProblem(taken, "consulta", "con espacio")).toBeString();
  });

  test("cambiar de subtipo quita los campos del anterior y añade los iniciales del nuevo", () => {
    const raw = { id: "inicio", type: "event", event: "file-modify", match: "Notas/**", debounce: "3s", workflow: "mi.flujo" };
    const patch = eventKindPatch(raw, "inicio", "interval", parse);
    expect(patch).toEqual({ event: "interval", match: undefined, debounce: undefined, every: "15m" });
    expect(patchProblem(raw, patch)).toBeUndefined();
    expect(eventKindPatch({ id: "a", type: "start" }, "a", "manual", parse)).toEqual({ event: "manual", type: "event" });
    expect(eventKindPatch(raw, "inicio", "file-open", parse)).toEqual({ event: "file-open", debounce: undefined });
  });

  test("durationText respeta lo escrito y formatea los números", () => {
    expect(durationText("3s", 3000)).toBe("3s");
    expect(durationText(undefined, 900_000)).toBe("15m");
    expect(durationText(undefined, undefined)).toBe("");
  });

  test("yamlObject: vacío = sin valor; lista = error", () => {
    expect(yamlObject("  ", parse, "mal")).toBeUndefined();
    expect(yamlObject("a: 1", parse, "mal")).toEqual({ a: 1 });
    expect(() => yamlObject("- 1", parse, "mal")).toThrow("mal");
  });

  test("Ejecutar busca el evento que llega al nodo", () => {
    const nodes = new Map([
      ["inicio", { id: "inicio", type: "event", event: "manual" }],
      ["paso", { id: "paso", type: "for" }],
      ["fin", { id: "fin", type: "return", name: "x" }],
      ["suelto", { id: "suelto", type: "return", name: "y" }],
    ] as const);
    const graph = {
      nodes: new Map(nodes) as WorkflowGraph["nodes"],
      outgoing: new Map([
        ["inicio", [{ from: "inicio", to: "paso", port: "next" as const }]],
        ["paso", [{ from: "paso", to: "fin", port: "next" as const }]],
      ]),
      data: [],
      variables: {},
    };
    expect(eventReaching(graph, "inicio")).toBe("inicio");
    expect(eventReaching(graph, "fin")).toBe("inicio");
    expect(eventReaching(graph, "suelto")).toBeUndefined();
  });
});
