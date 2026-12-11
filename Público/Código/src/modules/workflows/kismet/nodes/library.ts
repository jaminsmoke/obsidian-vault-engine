import { t } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import type { EventKind, WorkflowNode } from "./types";
import { canvasColorForFamily } from "./node-palette";

export type NodeKind = WorkflowNode["type"];
export type NodeFamily = "event" | "call" | "control" | "variable" | "output";
export type NodeDefinition = {
  type: NodeKind;
  title: string;
  family: NodeFamily;
  icon: string;
  prefix: string;
  help: string;
  size: { width: number; height: number };
};

export const nodeFamilies: Record<NodeFamily, { label: string; color: string }> = {
  event: { get label() { return t("wf.family.event"); }, get color() { return canvasColorForFamily("event"); } },
  call: { get label() { return t("wf.family.call"); }, get color() { return canvasColorForFamily("call"); } },
  control: { get label() { return t("wf.family.control"); }, get color() { return canvasColorForFamily("control"); } },
  variable: { get label() { return t("wf.family.variable"); }, get color() { return canvasColorForFamily("variable"); } },
  output: { get label() { return t("wf.family.output"); }, get color() { return canvasColorForFamily("output"); } },
};

export const nodeLibrary: Record<NodeKind, NodeDefinition> = {
  event: {
    type: "event", get title() { return t("wf.node.event.title"); }, family: "event", icon: "zap", prefix: "evento",
    get help() { return t("wf.node.event.help"); }, size: { width: 280, height: 190 },
  },
  tool: {
    type: "tool", get title() { return t("wf.node.tool.title"); }, family: "call", icon: "plug", prefix: "herramienta",
    get help() { return t("wf.node.tool.help"); }, size: { width: 350, height: 195 },
  },
  dataview: {
    type: "dataview", get title() { return t("wf.node.dataview.title"); }, family: "call", icon: "database", prefix: "consulta",
    get help() { return t("wf.node.dataview.help"); }, size: { width: 400, height: 210 },
  },
  templater: {
    type: "templater", get title() { return t("wf.node.templater.title"); }, family: "call", icon: "file-plus", prefix: "plantilla",
    get help() { return t("wf.node.templater.help"); }, size: { width: 400, height: 220 },
  },
  for: {
    type: "for", get title() { return t("wf.node.for.title"); }, family: "control", icon: "repeat", prefix: "recorrer",
    get help() { return t("wf.node.for.help"); }, size: { width: 300, height: 195 },
  },
  set: {
    type: "set", get title() { return t("wf.node.set.title"); }, family: "variable", icon: "variable", prefix: "variable",
    get help() { return t("wf.node.set.help"); }, size: { width: 300, height: 190 },
  },
  if: {
    type: "if", get title() { return t("wf.node.if.title"); }, family: "control", icon: "git-branch", prefix: "condicion",
    get help() { return t("wf.node.if.help"); }, size: { width: 300, height: 195 },
  },
  call: {
    type: "call", get title() { return t("wf.node.call.title"); }, family: "call", icon: "workflow", prefix: "llamar",
    get help() { return t("wf.node.call.help"); }, size: { width: 340, height: 200 },
  },
  print: {
    type: "print", get title() { return t("wf.node.print.title"); }, family: "output", icon: "list-tree", prefix: "resultado",
    get help() { return t("wf.node.print.help"); }, size: { width: 420, height: 340 },
  },
  return: {
    type: "return", get title() { return t("wf.node.return.title"); }, family: "output", icon: "log-out", prefix: "salida",
    get help() { return t("wf.node.return.help"); }, size: { width: 310, height: 190 },
  },
};

export function nextNodeId(type: NodeKind, taken: ReadonlySet<string>): string {
  const prefix = nodeLibrary[type].prefix;
  if (!taken.has(prefix)) return prefix;
  let suffix = 2;
  while (taken.has(`${prefix}-${suffix}`)) suffix++;
  return `${prefix}-${suffix}`;
}

export function createNodeText(
  type: NodeKind, id: string, tool?: { slug: string; name: string }, workflow?: string,
  eventKind: EventKind = "manual",
): string {
  const body = [`type: ${type}`, `id: ${id}`];
  if (type === "event") {
    body.push(`event: ${eventKind}`);
    if (eventKind === "custom") body.push(`name: ${id.toLowerCase()}`);
    if (eventKind === "file-open") body.push('match: "Notas/**"');
  }
  if (type === "call") {
    if (!workflow) throw new Error(t("wf.chooseWorkflow"));
    body.push(`workflow: ${workflow}`, "with: {}");
  }
  if (type === "tool") {
    if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool.slug)) throw new Error(t("wf.chooseTool"));
    body.push(`tool: ${tool.slug}`, `label: ${JSON.stringify(tool.name || tool.slug)}`, "args: {}");
  }
  if (type === "if") body.push("op: exists");
  if (type === "set") body.push("name: valor", "value: null");
  if (type === "dataview") body.push("query: LIST");
  if (type === "templater") body.push('template: "Plantillas/Nota.md"');
  if (type === "print") body.push("format: auto");
  if (type === "return") body.push(`name: ${id}`);
  return openWorkflowFence(...body);
}
