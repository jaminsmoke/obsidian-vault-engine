import type { ComposioTool } from "../../../../core/composio/client";
import type { WorkflowEdge, WorkflowPort } from "../document/graph";
import { callDestinations, isCallNode } from "../nodes/call-presentation";
import { inputName } from "../nodes/inputs";
import { nodeFamilies, nodeLibrary } from "../nodes/library";
import { nodeSummary } from "../nodes/summary";
import type { EventNode, WorkflowNode } from "../nodes/types";
import { t } from "../../../../core/i18n";

import type { Draft, Point } from "./document";
import { eventHeader } from "./events";
import type { Renderer } from "./native";

type Pin = {
  node: string; key: string; label: string; direction: "input" | "output"; kind: 0 | 1 | 2; row: number;
  port?: WorkflowPort; parameter?: string;
};
type Wire = { key: string; source: Pin; target: Pin; flow?: WorkflowEdge; list?: boolean };
type Selection = { node: string } | { wire: Wire };

export function flowKey(edge: WorkflowEdge) { return edge.from + ":" + edge.port + ":" + edge.to; }
const pinKey = (pin: Pin) => pin.node + ":" + pin.key;

function nodeHeader(node: WorkflowNode, event?: EventNode, tool?: ComposioTool) {
  if (node.type === "event") return eventHeader(node);
  const definition = nodeLibrary[node.type];
  const { title } = definition;
  const label = node.label?.replace(/\s+/g, " ").trim();
  const variableType = node.type === "set" ? event?.vars?.[node.name]?.type : undefined;
  const detail = nodeSummary(node, { tool, variableType });
  const callOutput = node.type === "call"
    ? (node.output ? t("wf.returnDetail", { name: node.output }) : t("wf.summary.allOutputs"))
    : undefined;
  const family = isCallNode(node)
    ? `${nodeFamilies[definition.family].label} · ${callDestinations[node.type].short}`
    : undefined;
  const annotation = [
    family,
    callOutput,
    label && label !== title && !family && title,
    node.type === "tool" && node.paginate && t("wf.summary.paginated"),
  ].filter(Boolean).join(" · ");
  return { title: label || title, detail, annotation, appearance: node.type };
}

function describe(draft: Draft) {
  const pins: Pin[] = [];
  const wires: Wire[] = [];
  const flow = [...draft.graph.outgoing.values()].flat();
  const incoming = new Map(flow.map((edge) => [edge.to, edge.from]));

  function sourceEvent(id: string): EventNode | undefined {
    let parent = incoming.get(id);
    while (parent && incoming.has(parent)) parent = incoming.get(parent);
    const root = parent ? draft.graph.nodes.get(parent) : undefined;
    return root?.type === "event" ? root : undefined;
  }

  function listOutput(id: string): boolean {
    const node = draft.graph.nodes.get(id);
    if (node?.type === "event") return Array.isArray(node.value);
    if (node?.type === "for" || node?.type === "dataview" || (node?.type === "tool" && node.paginate)) return true;
    const upstream = incoming.get(id);
    return Boolean(upstream && (node?.type === "if" || node?.type === "return") && listOutput(upstream));
  }

  function pin(config: Pin) {
    pins.push(config);
    return config;
  }
  for (const [id, { node }] of draft.cards) {
    if (node.type !== "event") pin({ node: id, key: "in", label: t("wf.editor.input"), direction: "input", kind: 0, row: 0 });
    if (node.type === "if") {
      pin({ node: id, key: "true", label: t("wf.editor.yes"), direction: "output", kind: 0, row: 0, port: "true" });
      pin({ node: id, key: "false", label: t("wf.editor.no"), direction: "output", kind: 0, row: 2, port: "false" });
      if (node.op !== "exists") pin({ node: id, key: "threshold", label: t("wf.editor.value"), direction: "input", kind: 2, row: 3 });
    } else if (node.type !== "print") {
      pin({ node: id, key: "next", label: t("wf.editor.output"), direction: "output", kind: 0, row: 0, port: "next" });
    }
    if (node.type === "event") {
      let row = 1;
      for (const [key, input] of Object.entries(node.inputs ?? {})) {
        if (input.type === "number") pin({ node: id, key: "arg-" + key, label: key, direction: "output", kind: 2, row: row++, parameter: key });
      }
    }
  }

  const findPin = (node: string, key: string) => pins.find((candidate) => candidate.node === node && candidate.key === key);
  for (const edge of flow) {
    const source = findPin(edge.from, edge.port);
    const target = findPin(edge.to, "in");
    if (source && target) wires.push({ key: flowKey(edge), source, target, flow: edge });
    if (!listOutput(edge.from)) continue;
    const listKey = "list-" + edge.port;
    const output = findPin(edge.from, listKey) ?? pin({ node: edge.from, key: listKey,
      label: t("wf.editor.list"), direction: "output", kind: 1, row: edge.port === "false" ? 3 : 1 });
    const input = pin({ node: edge.to, key: "list-in", label: t("wf.editor.list"), direction: "input", kind: 1, row: 1 });
    wires.push({ key: flowKey(edge) + ":list", source: output, target: input, flow: edge, list: true });
  }
  for (const [id, { node }] of draft.cards) {
    if (node.type !== "if") continue;
    const parameter = inputName(node.value);
    const target = findPin(id, "threshold");
    if (!parameter || !target) continue;
    const event = sourceEvent(id);
    const source = event ? findPin(event.id, "arg-" + parameter) : undefined;
    if (source) wires.push({ key: source.node + ":parameter:" + id, source, target });
  }
  return { pins, wires, sourceEvent };
}

export function createScene(renderer: Renderer, findTool?: (slug: string) => ComposioTool | undefined) {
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
    sync(draft: Draft) {
      const current = describe(draft);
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
        const event = node.type === "set" ? current.sourceEvent(key) : undefined;
        const tool = node.type === "tool" ? findTool?.(node.tool) : undefined;
        const { title, detail, annotation, appearance } = nodeHeader(node, event, tool);
        const line = detail?.replace(/\s+/g, " ").replace(/ → /g, " > ").trim() ?? "";
        renderer.send("node", nodeId(key), title, line, annotation, appearance, card.position.x, card.position.y);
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
export type Scene = ReturnType<typeof createScene>;
export type { Pin, Selection };
