import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { readWorkflowGraph } from "../../../document/graph";
import { dataPins } from "../../node-pins";
import { flowOutputs, hasFlowInput } from "../../flow-ports";
import { parseWorkflowNode } from "../../parse";
import { nodeSummary } from "../../summary";
import { eventKinds } from "../event/presentation";

const es = (body: () => void) => () => withLocale("es", body);

describe("nodo Notice (P267)", () => {
  test("lee el mensaje escrito", () => {
    expect(parseWorkflowNode({ type: "notice", id: "aviso", message: "Hecho" })).toMatchObject({
      type: "notice", id: "aviso", message: "Hecho",
    });
  });

  test("sin mensaje queda vacío (llega por el pin)", () => {
    expect(parseWorkflowNode({ type: "notice", id: "aviso" })).toMatchObject({ type: "notice", message: undefined });
  });

  test("entra flujo y sale flujo; pin `message` de texto", () => {
    const node = parseWorkflowNode({ type: "notice", id: "aviso" });
    expect(hasFlowInput(node)).toBe(true);
    expect(flowOutputs(node).map((output) => output.port)).toEqual(["next"]);
    const pins = dataPins(node);
    expect(pins.find((pin) => pin.key === "message")).toMatchObject({ direction: "input", type: { name: "String" } });
    expect(pins.find((pin) => pin.key === "data-next")).toMatchObject({ direction: "output", port: "next" });
  });

  test("el resumen muestra el mensaje o el aviso de vacío", es(() => {
    expect(nodeSummary(parseWorkflowNode({ type: "notice", id: "a", message: "Hecho" }) as never)).toBe("Hecho");
    expect(nodeSummary(parseWorkflowNode({ type: "notice", id: "a" }) as never)).toBe("Sin mensaje");
  }));

  test("el grafo acepta un Notice encadenado al evento", () => {
    // Stub de YAML: el cuerpo del fence llega ya como objeto en esta prueba.
    const parse = (source: string) => Object.fromEntries(source.split("\n").filter(Boolean).map((line) => {
      const at = line.indexOf(": ");
      return [line.slice(0, at), line.slice(at + 2)];
    }));
    const graph = readWorkflowGraph({
      nodes: [
        { id: "c1", type: "text", text: "```composio-workflow\ntype: event\nid: inicio\nevent: manual\n```" },
        { id: "c2", type: "text", text: "```composio-workflow\ntype: notice\nid: aviso\nmessage: Hola\n```" },
      ],
      edges: [{ fromNode: "c1", toNode: "c2" }],
    }, parse);
    expect(graph.nodes.get("aviso")).toMatchObject({ type: "notice", message: "Hola" });
  });
});

describe("evento command (P267)", () => {
  test("existe el subtipo y pide nombre", es(() => {
    expect(eventKinds.command.title).toBe("Comando");
    expect(() => parseWorkflowNode({ type: "event", id: "inicio", event: "command" })).toThrow(/nombre/i);
    expect(() => parseWorkflowNode({ type: "event", id: "inicio", event: "command", name: "Mal Nombre" })).toThrow(/nombre/i);
  }));

  test("guarda el nombre del comando", () => {
    expect(parseWorkflowNode({ type: "event", id: "inicio", event: "command", name: "resumen-diario", workflow: "x" }))
      .toMatchObject({ event: "command", name: "resumen-diario" });
  });
});
