import type { ComposioTool, JsonSchemaProperty } from "../api/composio";
import { isWriteTool } from "../modules/documents/frames/helpers";
import type { CatalogEntry } from "./catalog";

/** Bloques que el panel puede insertar, en orden de preferencia genérico. */
const ACTION_TYPES = ["form", "actions", "button"];
const READ_TYPES = ["value", "fields", "list", "table", "chart", "timeline"];

const ETIQUETAS: Record<string, string> = {
  owner: "Propietario",
  repo: "Repositorio",
  org: "Organización",
  name: "Nombre",
  username: "Usuario",
  user_login: "Usuario",
  team_slug: "Equipo",
  issue_number: "Número del issue",
  pull_number: "Número del pull request",
  comment_id: "ID del comentario",
  hook_id: "ID del webhook",
  check_run_id: "ID de la comprobación",
  q: "Consulta",
  per_page: "Resultados por página",
  page: "Página",
  branch: "Rama",
  ref: "Referencia",
  path: "Ruta",
  body: "Contenido",
  title: "Título",
};

function humanize(key: string): string {
  const known = ETIQUETAS[key];
  if (known) return known;
  const text = key.replace(/[_-]+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function quote(value: string): string {
  return JSON.stringify(value);
}

function defaultsOf(tool: ComposioTool): Record<string, unknown> {
  const args: Record<string, unknown> = {};
  const properties = tool.input_parameters?.properties ?? {};
  for (const [key, property] of Object.entries(properties)) {
    if (property && property.default !== undefined) args[key] = property.default;
  }
  return args;
}

function requiredOf(tool: ComposioTool): string[] {
  const required = tool.input_parameters?.required;
  return Array.isArray(required) ? required : [];
}

/** Tipos disponibles para una tool: recomendados primero, nunca incompatibles. */
export function blockOptions(
  entry: CatalogEntry | undefined,
  tool: ComposioTool,
): string[] {
  const allowed = isWriteTool(tool) ? ACTION_TYPES : [...ACTION_TYPES, ...READ_TYPES];
  const banned = new Set(entry?.incompatible);
  if (entry) {
    const ordered = [...new Set([...entry.recomendado, ...entry.compatible])]
      .filter((type) => allowed.includes(type) && !banned.has(type));
    if (ordered.length) return ordered;
  }
  const properties = tool.input_parameters?.properties ?? {};
  const hasArgs = Object.keys(properties).length > 0;
  const order = isWriteTool(tool)
    ? ACTION_TYPES
    : hasArgs
      ? [...ACTION_TYPES, "value", "list"]
      : ["value", "list", ...ACTION_TYPES];
  return order.filter((type) => !banned.has(type) && (type !== "form" || hasArgs));
}

/** Primer bloque de la ficha con ese tipo, tal cual está escrito. */
export function extractBlock(fichaText: string, type: string, slug?: string): string | null {
  const blocks = fichaText.replace(/\r\n/g, "\n")
    .matchAll(/^ {0,3}```composio[ \t]*\n([\s\S]*?)^ {0,3}```[ \t]*$/gm);
  for (const match of blocks) {
    const body = match[1].trim();
    const found = /^type:[ \t]*["']?([a-z-]+)["']?[ \t]*(?:#.*)?$/mi.exec(body);
    if (found?.[1] !== type) continue;
    const toolLines = type === "actions"
      ? /^[ \t]*(?:-[ \t]+)?tool:[ \t]*["']?([\w-]+)["']?[ \t]*(?:#.*)?$/gm
      : /^tool:[ \t]*["']?([\w-]+)["']?[ \t]*(?:#.*)?$/gm;
    if (!slug || [...body.matchAll(toolLines)].some((tool) => tool[1] === slug)) return body;
  }
  return null;
}

function yamlArgs(args: Record<string, unknown>, indent = 2): string {
  const pad = " ".repeat(indent);
  return Object.entries(args)
    .map(([key, value]) => {
      if (typeof value === "number" || typeof value === "boolean") return `${pad}${key}: ${value}`;
      if (value === null || value === undefined) return `${pad}${key}: null`;
      if (typeof value === "string") return `${pad}${key}: ${quote(value)}`;
      return `${pad}${key}: ${JSON.stringify(value)}`;
    })
    .join("\n");
}

/** Bloque mínimo cuando la ficha no trae un ejemplo de ese tipo. */
export function synthesizeBlock(tool: ComposioTool, type: string, entry?: CatalogEntry): string {
  const nombre = entry?.nombre || tool.name || tool.slug;
  const description = (tool.description || nombre).replace(/\s+/g, " ").trim();
  const args = defaultsOf(tool);
  const argsYaml = Object.keys(args).length ? `\nargs:\n${yamlArgs(args)}` : "";
  const head = [
    `type: ${type}`,
    `tool: ${tool.slug}`,
    `label: ${quote(nombre)}`,
    `description: ${quote(description)}`,
  ];

  if (type === "actions") {
    return [
      ...head,
      "buttons:",
      `  - tool: ${tool.slug}`,
      `    label: ${quote(nombre)}`,
      "    result: notice",
      ...(Object.keys(args).length ? ["    args:", yamlArgs(args, 6)] : []),
    ].join("\n");
  }

  if (type === "form") {
    const properties = tool.input_parameters?.properties ?? {};
    const required = requiredOf(tool);
    const keys = required.length ? required : Object.keys(properties).slice(0, 4);
    const fields = keys
      .map((key) => {
        const property: JsonSchemaProperty | undefined = properties[key];
        const lines = [`  - key: ${key}`, `    label: ${quote(humanize(key))}`];
        if (property?.type === "number" || property?.type === "integer") lines.push("    type: number");
        if (property?.type === "boolean") lines.push("    type: checkbox");
        if (property?.type === "object" || property?.type === "array") lines.push("    type: json");
        const fallback = property?.default;
        if (typeof fallback === "number" || typeof fallback === "boolean") {
          lines.push(`    default: ${fallback}`);
        } else if (typeof fallback === "string" && fallback) {
          lines.push(`    default: ${quote(fallback)}`);
        } else if (fallback !== null && typeof fallback === "object") {
          lines.push(`    default: ${JSON.stringify(fallback)}`);
        }
        if (required.includes(key)) lines.push("    required: true");
        return lines.join("\n");
      })
      .join("\n");
    return [
      ...head,
      "submit: Ejecutar",
      "result: notice",
      "fields:",
      fields || "  []",
    ].join("\n");
  }

  if (type === "fields") {
    return [...head, "props:", "  - label: Resultado", "    path: \"\"", "refresh: manual"].join("\n") + argsYaml;
  }

  if (type === "value") {
    return [
      ...head,
      "format: text",
      "refresh: manual",
      "# Ajusta path al campo de la respuesta que quieras mostrar.",
    ].join("\n") + argsYaml;
  }

  if (type === "list" || type === "table") {
    return [
      ...head,
      "# Sin `path` se usa el primer array de la respuesta.",
      type === "table" ? "columns:\n  - label: Resultado\n    path: \"\"" : "",
      "limit: 10",
      "refresh: manual",
    ]
      .filter(Boolean)
      .join("\n") + argsYaml;
  }

  if (type === "chart" || type === "timeline") {
    return [
      ...head,
      "# Sin `path` se usa el primer array; ajusta labelPath/valuePath o datePath.",
      "limit: 10",
      "refresh: manual",
    ].join("\n") + argsYaml;
  }

  return [...head, "submit: Ejecutar", "result: notice"].join("\n") + argsYaml;
}

/** Texto del bloque listo para pegar en la nota. */
export function buildBlockSnippet(
  tool: ComposioTool,
  type: string,
  entry?: CatalogEntry,
  fichaText?: string,
  account?: string,
): string {
  const fromFicha = fichaText ? extractBlock(fichaText, type, tool.slug) : null;
  let body = fromFicha ?? synthesizeBlock(tool, type, entry);
  if (account) {
    const accountLine = `account: ${quote(account)}`;
    body = /^account:/m.test(body) ? body.replace(/^account:.*$/m, () => accountLine) : `${accountLine}\n${body}`;
  }
  return "```composio\n" + body.trim() + "\n```\n";
}
