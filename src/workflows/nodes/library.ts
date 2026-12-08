import type { WorkflowNode } from "./types";

export type NodeKind = WorkflowNode["type"];
export type NodeFamily = "event" | "tool" | "logic" | "output";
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
  event: { label: "Evento", color: "6" },
  tool: { label: "Herramienta", color: "5" },
  logic: { label: "Lógica", color: "3" },
  output: { label: "Resultado", color: "4" },
};

export const nodeLibrary: Record<NodeKind, NodeDefinition> = {
  start: {
    type: "start", title: "Inicio manual", family: "event", icon: "zap", prefix: "inicio",
    help: "Dispara el workflow con un botón.", size: { width: 280, height: 190 },
  },
  tool: {
    type: "tool", title: "Herramienta de lectura", family: "tool", icon: "plug", prefix: "herramienta",
    help: "Consulta datos de una aplicación conectada.", size: { width: 350, height: 195 },
  },
  for: {
    type: "for", title: "Por cada elemento", family: "logic", icon: "repeat", prefix: "recorrer",
    help: "Pasa cada elemento de una lista al siguiente nodo.", size: { width: 300, height: 195 },
  },
  if: {
    type: "if", title: "Condición", family: "logic", icon: "git-branch", prefix: "condicion",
    help: "Reparte los datos entre las ramas Sí y No.", size: { width: 300, height: 195 },
  },
  call: {
    type: "call", title: "Llamar workflow", family: "logic", icon: "workflow", prefix: "llamar",
    help: "Ejecuta otro workflow y usa su salida.", size: { width: 340, height: 200 },
  },
  print: {
    type: "print", title: "Mostrar resultado", family: "output", icon: "list-tree", prefix: "resultado",
    help: "Muestra texto, JSON, una lista o una tabla.", size: { width: 420, height: 340 },
  },
  return: {
    type: "return", title: "Devolver resultado", family: "output", icon: "log-out", prefix: "salida",
    help: "Expone los datos con un nombre para reutilizarlos.", size: { width: 310, height: 190 },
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
): string {
  const body = [`type: ${type}`, `id: ${id}`];
  if (type === "call") {
    if (!workflow) throw new Error("Elige un workflow para llamar.");
    body.push(`workflow: ${workflow}`, "with: {}");
  }
  if (type === "tool") {
    if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool.slug)) throw new Error("Elige una herramienta de lectura.");
    body.push(`tool: ${tool.slug}`, `label: ${JSON.stringify(tool.name || tool.slug)}`, "args: {}");
  }
  if (type === "if") body.push("op: exists");
  if (type === "print") body.push("format: auto");
  if (type === "return") body.push(`name: ${id}`);
  return ["```composio-workflow", ...body, "```"].join("\n");
}
