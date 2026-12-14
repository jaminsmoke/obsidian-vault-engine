import { t } from "../../../../../core/i18n";
import type { WorkflowDataEdge, WorkflowEdge, WorkflowPort } from "../../document/graph";
import { callDestinations, isCallNode } from "../../nodes/families/call/presentation";
import { isWorkflowWriteTool } from "../../nodes/families/call/read-tools";
import type { ComposioTool } from "../../../../../integrations/others/composio/client";
import { inputName } from "../../nodes/families/event/inputs";
import { nodeFamilies, nodeLibrary } from "../../nodes/library";
import { DATA_INPUT, dataOutputKey, dataPins } from "../../nodes/node-pins";
import { flowOutputs, hasFlowInput, isForEach } from "../../nodes/flow-ports";
import { pinKind, pinType, type PinSpec } from "../../nodes/pin-types";
import { declaredVariables, variableTypes } from "../../document/variables";
import { dataGlyph, dataGroupLabel, dataOpTitle } from "../../nodes/families/data";
import { dataSpec } from "../../nodes/families/data/ops";
import { vaultGlyph, vaultGroupLabel, vaultOpTitle } from "../../nodes/families/vault";
import { vaultSpec } from "../../nodes/families/vault/ops";
import type { DataNode, EventNode, VaultNode, WorkflowNode } from "../../nodes/types";

import type { Draft, Point } from "./document";
import { eventHeader } from "./events";
import type { Renderer } from "../renderer/renderer";
import { nodeProducesList } from "./pin-rules";

type Pin = {
  node: string; key: string; label: string; direction: "input" | "output";
  /** Número de pin del renderer (`pinKind`): `0` flujo, `1` lista, `2` número… */
  kind: number;
  /** Flujo o tipo de dato del pin (P256). */
  spec: PinSpec;
  row: number;
  port?: WorkflowPort; parameter?: string;
};
type Wire = {
  key: string; source: Pin; target: Pin; flow?: WorkflowEdge; list?: boolean;
  /** Cable de datos explícito guardado en el documento (P256). */
  data?: WorkflowDataEdge;
};
type Selection = { node: string } | { wire: Wire };

function flowKey(edge: WorkflowEdge) { return edge.from + ":" + edge.port + ":" + edge.to; }
function dataKey(edge: WorkflowDataEdge) { return `data:${edge.from}:${edge.fromPin}:${edge.to}:${edge.toPin}`; }
const pinKey = (pin: Pin) => pin.node + ":" + pin.key;

function nodeHeader(node: WorkflowNode) {
  if (node.type === "event") return eventHeader(node);
  if (node.type === "data") return dataHeader(node);
  if (node.type === "vault") return vaultHeader(node);
  const definition = nodeLibrary[node.type];
  // El `for` antiguo (sin `mode: each`) se ve como ForEach en modo lote (P260).
  const title = node.type === "for" && !isForEach(node) ? t("wf.node.for.batchTitle") : definition.title;
  const label = node.label?.replace(/\s+/g, " ").trim();
  const destination = isCallNode(node) ? callDestinations[node.type].short : title;
  // Cabecera = título + subtítulo Familia · Contexto. nodeSummary queda fuera del nodo.
  const annotation = `${nodeFamilies[definition.family].label} · ${destination}`;
  return { title: label || title, detail: "", annotation, appearance: definition.glyph };
}

/** Cabecera de un nodo de Datos (P258): la operación y su grupo. */
function dataHeader(node: DataNode) {
  const label = node.label?.replace(/\s+/g, " ").trim();
  const group = dataGroupLabel(dataSpec(node.op).group);
  return { title: label || dataOpTitle(node.op), detail: "", annotation: `${nodeFamilies.data.label} · ${group}`, appearance: dataGlyph(node) };
}

/** Cabecera de un nodo de Vault (P261): la operación y su grupo. */
function vaultHeader(node: VaultNode) {
  const label = node.label?.replace(/\s+/g, " ").trim();
  const group = vaultGroupLabel(vaultSpec(node.op).group);
  const bypass = node.op === "delete-file" && node.confirm === false ? t("wf.vault.deleteBypass") : "";
  return { title: label || vaultOpTitle(node.op), detail: bypass, annotation: `${nodeFamilies.vault.label} · ${group}`, appearance: vaultGlyph(node) };
}

function describe(draft: Draft, catalog?: readonly Pick<ComposioTool, "slug" | "tags" | "input_parameters" | "output_parameters">[]) {
  const pins: Pin[] = [];
  const wires: Wire[] = [];
  const flow = [...draft.graph.outgoing.values()].flat();
  const incoming = new Map(flow.map((edge) => [edge.to, edge.from]));
  const explicit = new Set(draft.graph.data.map((edge) => `${edge.to}:${edge.toPin}`));
  // Tipos de las variables (documento + `vars` de los eventos) para los pines de Get/Set (P257).
  const variables = variableTypes(declaredVariables(draft.graph));

  function sourceEvent(id: string): EventNode | undefined {
    let parent = incoming.get(id);
    while (parent && incoming.has(parent)) parent = incoming.get(parent);
    const root = parent ? draft.graph.nodes.get(parent) : undefined;
    return root?.type === "event" ? root : undefined;
  }

  function listOutput(id: string): boolean {
    const node = draft.graph.nodes.get(id);
    const upstream = incoming.get(id);
    return nodeProducesList(node, Boolean(upstream && listOutput(upstream)));
  }

  function pin(config: Omit<Pin, "kind">) {
    const full = { ...config, kind: pinKind(config.spec) };
    pins.push(full);
    return full;
  }
  const exec = (id: string, key: string, label: string, direction: Pin["direction"], row: number, port?: WorkflowPort) =>
    pin({ node: id, key, label, direction, spec: "exec", row, ...(port ? { port } : {}) });
  for (const [id, { node }] of draft.cards) {
    if (hasFlowInput(node)) exec(id, "in", t("wf.editor.input"), "input", 0);
    // Salidas de flujo por tipo (P260): `next`, `true`/`false`, `body`/`completed`, casos, pasos…
    for (const output of flowOutputs(node)) exec(id, output.port, output.label, "output", output.row, output.port);
    const upstream = incoming.get(id);
    const tool = node.type === "tool" ? catalog?.find((item) => item.slug === node.tool) : undefined;
    for (const data of dataPins(node, {
      variables, listInput: Boolean(upstream && listOutput(upstream)), listOutput: listOutput(id),
      toolSchema: tool?.input_parameters, toolOutputSchema: tool?.output_parameters,
    })) {
      pin({ node: id, key: data.key, label: data.label, direction: data.direction, spec: data.type, row: data.row,
        ...(data.port ? { port: data.port } : {}) });
    }
    if (node.type === "event") {
      let row = 2;
      for (const [key, input] of Object.entries(node.inputs ?? {})) {
        if (input.type === "number") {
          pin({ node: id, key: "arg-" + key, label: key, direction: "output", spec: pinType("Number"), row: row++, parameter: key });
        }
      }
    }
  }

  // Un nodo puro puede usar la misma clave en una entrada y una salida: se busca por sentido.
  const findPin = (node: string, key: string, direction?: Pin["direction"]) => pins.find((candidate) =>
    candidate.node === node && candidate.key === key && (!direction || candidate.direction === direction));
  for (const edge of flow) {
    const source = findPin(edge.from, edge.port);
    const target = findPin(edge.to, "in");
    if (source && target) wires.push({ key: flowKey(edge), source, target, flow: edge });
    // El dato implícito del flujo solo se dibuja cuando es una lista y no hay cable explícito.
    if (!listOutput(edge.from) || explicit.has(`${edge.to}:${DATA_INPUT}`)) continue;
    const output = findPin(edge.from, dataOutputKey(edge.port));
    const input = findPin(edge.to, DATA_INPUT);
    if (output && input) wires.push({ key: flowKey(edge) + ":list", source: output, target: input, flow: edge, list: true });
  }
  for (const edge of draft.graph.data) {
    const source = findPin(edge.from, edge.fromPin, "output");
    const target = findPin(edge.to, edge.toPin, "input");
    if (source && target) wires.push({ key: dataKey(edge), source, target, data: edge });
  }
  for (const [id, { node }] of draft.cards) {
    if (node.type !== "if" || explicit.has(`${id}:threshold`)) continue;
    const parameter = inputName(node.value);
    const target = findPin(id, "threshold");
    if (!parameter || !target) continue;
    const event = sourceEvent(id);
    const source = event ? findPin(event.id, "arg-" + parameter) : undefined;
    if (source) wires.push({ key: source.node + ":parameter:" + id, source, target });
  }
  const writes = new Set<string>();
  for (const [id, { node }] of draft.cards) {
    if (node.type !== "tool") continue;
    const tool = catalog?.find((item) => item.slug === node.tool);
    if (tool && isWorkflowWriteTool(tool)) writes.add(id);
  }
  return { pins, wires, sourceEvent, writes };
}

export function createScene(renderer: Renderer) {
  const keys = new Map<string, number>();
  let next = 1;
  let nodes = new Map<number, string>();
  let pins = new Map<number, Pin>();
  let wires = new Map<number, Wire>();
  const id = (key: string) => {
    const existing = keys.get(key);
    if (existing !== undefined) return existing;
    const value = next++;
    keys.set(key, value);
    return value;
  };
  const nodeId = (node: string) => id("node:" + node);
  const pinId = (pin: Pin) => id("pin:" + pinKey(pin));
  const linkId = (wire: string) => id("wire:" + wire);

  return {
    sync(draft: Draft, catalog?: readonly Pick<ComposioTool, "slug" | "tags" | "input_parameters" | "output_parameters">[]) {
      const current = describe(draft, catalog);
      const nextNodes = new Map([...draft.cards.keys()].map((key) => [nodeId(key), key]));
      const nextWires = new Map(current.wires.map((wire) => [linkId(wire.key), wire]));
      for (const key of wires.keys()) renderer.send("delete_link", key);
      for (const key of nodes.keys()) renderer.send("delete_node", key);
      nodes = nextNodes;
      wires = nextWires;
      pins = new Map(current.pins.map((pin) => [pinId(pin), pin]));
      renderer.send("clear_graph");
      for (const [key, card] of draft.cards) {
        const { node } = card;
        const { title, detail, annotation, appearance } = nodeHeader(node);
        const warn = current.writes.has(key);
        const note = warn ? t("wf.composio.writes") : detail;
        if (warn) renderer.send("node", nodeId(key), title, note, annotation, appearance, card.position.x, card.position.y, 1);
        else renderer.send("node", nodeId(key), title, note, annotation, appearance, card.position.x, card.position.y);
      }
      for (const [key, pin] of pins) {
        renderer.send("pin", nodeId(pin.node), key, pin.kind, Number(pin.direction === "input"), pin.row, pin.label);
      }
      for (const [key, wire] of wires) {
        renderer.send("link", key, pinId(wire.source), pinId(wire.target), wire.source.kind);
      }
    },
    pins: () => pins,
    wires: () => [...wires.values()],
    select(value?: Selection) {
      if (!value) renderer.send("select", 0, 0);
      else if ("node" in value) renderer.send("select", nodeId(value.node), 0);
      else renderer.send("select", linkId(value.wire.key), 1);
    },
    hovered(): Selection | undefined {
      const node = nodes.get(renderer.get("hovered_node"));
      if (node) return { node };
      const wire = wires.get(renderer.get("hovered_link"));
      return wire ? { wire } : undefined;
    },
    selection(): Selection | undefined {
      const node = nodes.get(renderer.get("selected_node"));
      if (node) return { node };
      const wire = wires.get(renderer.get("selected_link"));
      return wire ? { wire } : undefined;
    },
    positions(): Map<string, Point> {
      return new Map([...nodes].map(([key, node]) => [node, {
        x: Math.round(renderer.get("node_x", key)), y: Math.round(renderer.get("node_y", key)),
      }]));
    },
    reset() {
      for (const key of nodes.keys()) renderer.send("node_state", key, 0, "");
      for (const key of wires.keys()) renderer.send("link_state", key, 0);
    },
    nodeState: (node: string, state: number, status = "") =>
      renderer.send("node_state", nodeId(node), state, status),
    linkState: (edge: WorkflowEdge, state: number) => renderer.send("link_state", linkId(flowKey(edge)), state),
  };
}
export type { Pin, Selection, Wire };
