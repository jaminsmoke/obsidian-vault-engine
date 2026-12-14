import { describe, expect, test } from "bun:test";
import { openWorkflowFence } from "../../../shared/fence";
import { nodeLibrary } from "../../nodes/library";
import {
  addNode, bindNumber, connectFlow, deleteNode, disconnectFlow, editNode, inspect, move, patchNode, read, serialize,
  setWorkflowId,
  unbindNumber,
} from "./document";
import { history } from "./history";

const parse = Bun.YAML.parse;
const stringify = (config: Record<string, unknown>) => JSON.stringify(config, null, 2);
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110,
  text: openWorkflowFence(stringify(config)),
});

describe("edición directa del documento workflow", () => {
  test("conserva tarjetas explicativas y metadatos al mover y editar el grafo", () => {
    const comment = { id: "cabecera", type: "text", text: "# Ayuda", x: 10, y: 10 };
    const draft = inspect({
      nodes: [comment, card("inicio-card", { type: "start", id: "inicio" })],
      edges: [], metadata: { revision: 3 },
    }, parse);
    const added = addNode(draft, { definition: nodeLibrary.print }, { x: 240, y: 50 });
    const connected = connectFlow(inspect(added.document, parse), "inicio", "next", added.id);
    expect(connected.edges?.[0]).toMatchObject({ fromNode: "inicio-card", toNode: added.id });
    const moved = move(inspect(connected, parse), new Map([["inicio", { x: 13, y: 8 }]]));
    const saved = read(serialize(inspect(moved, parse)), parse);
    expect(saved.document.nodes[0]).toEqual(comment);
    expect(saved.document.metadata).toEqual({ revision: 3 });
    expect(saved.cards.get("inicio")?.position).toEqual({ x: 13, y: 8 });
    const removed = deleteNode(saved, "inicio");
    expect(removed.edges).toEqual([]);
  });

  test("patchNode cambia solo la tarjeta y conserva aristas y metadatos", () => {
    const base = inspect({
      nodes: [
        card("e", { type: "start", id: "inicio" }),
        card("t", { type: "tool", id: "consulta", tool: "EXAMPLE_LIST", account: "cuenta", args: { page: 1 } }),
        card("r", { type: "return", id: "salida", name: "datos" }),
      ],
      metadata: { revision: 7 },
    }, parse);
    const routed = inspect(connectFlow(base, "inicio", "next", "consulta"), parse);
    const full = inspect(connectFlow(routed, "consulta", "next", "salida"), parse);
    const patched = patchNode(full, "consulta", { args: { page: 2 }, account: undefined }, parse, stringify);
    const saved = inspect(patched, parse);
    expect(saved.cards.get("consulta")?.node).toMatchObject({ args: { page: 2 } });
    expect(parse(saved.cards.get("consulta")?.settings ?? "")).not.toHaveProperty("account");
    expect(saved.document.edges).toHaveLength(2);
    expect(saved.document.metadata).toEqual({ revision: 7 });
  });

  test("renombra el id de un nodo sin romper sus aristas y rechaza ids usados (P249)", () => {
    const base = inspect({ nodes: [
      card("e", { type: "event", id: "inicio", event: "manual" }),
      card("t", { type: "tool", id: "consulta", tool: "EXAMPLE_LIST", args: {} }),
    ] }, parse);
    const routed = inspect(connectFlow(base, "inicio", "next", "consulta"), parse);
    const renamed = inspect(patchNode(routed, "consulta", { id: "leer" }, parse, stringify), parse);
    expect(renamed.cards.has("leer")).toBe(true);
    expect(renamed.cards.has("consulta")).toBe(false);
    expect(renamed.graph.outgoing.get("inicio")).toEqual([{ from: "inicio", to: "leer", port: "next" }]);
    expect(() => patchNode(routed, "consulta", { id: "inicio" }, parse, stringify)).toThrow();
    expect(() => patchNode(routed, "consulta", { id: "mal id" }, parse, stringify)).toThrow();
  });

  test("pone el mismo id de workflow en todos los eventos y no toca el resto (P250)", () => {
    const base = inspect({ nodes: [
      card("a", { type: "event", id: "inicio", event: "manual", workflow: "viejo" }),
      card("b", { type: "event", id: "cada", event: "interval", every: "1h" }),
      card("t", { type: "tool", id: "consulta", tool: "EXAMPLE_LIST", args: {} }),
    ] }, parse);
    const saved = inspect(setWorkflowId(base, "nuevo.flujo", parse, stringify), parse);
    expect(saved.cards.get("inicio")?.node).toMatchObject({ workflow: "nuevo.flujo" });
    expect(saved.cards.get("cada")?.node).toMatchObject({ workflow: "nuevo.flujo", every: 3_600_000 });
    expect(saved.cards.get("consulta")?.settings).toBe(base.cards.get("consulta")?.settings);
    const cleared = inspect(setWorkflowId(saved, undefined, parse, stringify), parse);
    expect(parse(cleared.cards.get("inicio")?.settings ?? "")).not.toHaveProperty("workflow");
  });

  test("cambia el destino de una llamada y rechaza otros cambios de tipo", () => {
    const base = inspect({ nodes: [
      card("t", { type: "tool", id: "consulta", label: "Leer", tool: "EXAMPLE_LIST", args: {} }),
      card("d", { type: "dataview", id: "lista", query: "LIST" }),
    ] }, parse);
    const changed = inspect(patchNode(base, "consulta", {
      type: "dataview", query: "LIST", tool: undefined, args: undefined,
    }, parse, stringify), parse);
    expect(changed.cards.get("consulta")?.node).toMatchObject({ type: "dataview", query: "LIST", label: "Leer" });
    expect(changed.cards.get("consulta")?.position).toEqual({ x: 0, y: 0 });
    expect(parse(changed.cards.get("consulta")?.settings ?? "")).not.toHaveProperty("tool");
    expect(() => patchNode(base, "consulta", { type: "if", op: "exists" }, parse, stringify)).toThrow();

    const viaYaml = editNode(base, "consulta", stringify({
      type: "templater", id: "consulta", label: "Leer", template: "Plantillas/Nota.md",
    }), parse);
    expect(inspect(viaYaml, parse).cards.get("consulta")?.node).toMatchObject({ type: "templater" });
  });

  test("el panel Details migra el evento y el historial conserva notas, aristas y coordenadas", () => {
    const node = card("e", { type: "start", id: "inicio", label: "Inicio" });
    const text = "Nota al principio\n\n" + node.text + "\n\nNota al pie";
    const edge = { id: "e-p", fromNode: "e", toNode: "p" };
    const log = history(inspect({
      nodes: [{ ...node, text, x: 23, y: 7 }, card("p", { type: "print", id: "mostrar" })],
      edges: [edge],
    }, parse), parse);
    log.commit(patchNode(log.value, "inicio", { type: "event", event: "manual" }, parse, stringify));
    const settings = { type: "event", event: "manual", id: "inicio", label: "Comprobar" };
    log.commit(editNode(log.value, "inicio", stringify(settings), parse));
    const updated = log.value.document.nodes[0] as typeof node;
    expect(updated.text).toMatch(/^Nota al principio[\s\S]*Nota al pie$/);
    expect(updated).toMatchObject({ x: 23, y: 7 });
    expect(log.value.document.edges).toEqual([edge]);
    log.undo();
    expect(log.value.cards.get("inicio")?.node.label).toBe("Inicio");
    log.undo();
    expect(log.value.document.nodes[0]).toMatchObject({ text });
    log.redo();
    expect(log.value.cards.get("inicio")?.node).toMatchObject({ type: "event", legacyStart: false });
  });

  test("desconecta solo la rama elegida y conserva los nodos y la otra rama", () => {
    const base = inspect({ nodes: [
      card("e", { type: "start", id: "inicio" }),
      card("i", { type: "if", id: "condicion", op: "exists" }),
      card("s", { type: "print", id: "si" }),
      card("n", { type: "print", id: "no" }),
    ] }, parse);
    const routed = inspect(connectFlow(base, "inicio", "next", "condicion"), parse);
    const yes = inspect(connectFlow(routed, "condicion", "true", "si"), parse);
    const full = inspect(connectFlow(yes, "condicion", "false", "no"), parse);
    const log = history(full, parse);
    log.commit(disconnectFlow(log.value, { from: "condicion", to: "si", port: "true" }));
    expect(log.value.graph.outgoing.get("condicion")).toEqual([
      { from: "condicion", to: "no", port: "false" },
    ]);
    expect([...log.value.cards.keys()].sort()).toEqual(["condicion", "inicio", "no", "si"]);
    const saved = read(serialize(log.value), parse);
    expect(saved.document.edges).toHaveLength(2);
    log.undo();
    expect(log.value.graph.outgoing.get("condicion")).toHaveLength(2);
    log.redo();
    expect(log.value.graph.outgoing.get("condicion")).toHaveLength(1);
  });

  test("vincula un número del evento por la ruta de ejecución y lo restaura al desvincularlo", () => {
    const draft = inspect({ nodes: [
      card("e", { type: "event", id: "inicio", event: "manual", inputs: { dias: { type: "number", default: 21 } } }),
      card("c", { type: "if", id: "condicion", op: "older-than-days", value: 30, path: "pushed_at" }),
    ] }, parse);
    expect(() => bindNumber(draft, "inicio", "dias", "condicion", parse, stringify)).toThrow();
    const connected = inspect(connectFlow(draft, "inicio", "next", "condicion"), parse);
    const bound = inspect(bindNumber(connected, "inicio", "dias", "condicion", parse, stringify), parse);
    expect(bound.graph.nodes.get("condicion")).toMatchObject({ value: "{{input.dias}}" });
    const literal = inspect(unbindNumber(bound, "inicio", "dias", "condicion", parse, stringify), parse);
    expect(literal.graph.nodes.get("condicion")).toMatchObject({ value: 21 });
  });
});
