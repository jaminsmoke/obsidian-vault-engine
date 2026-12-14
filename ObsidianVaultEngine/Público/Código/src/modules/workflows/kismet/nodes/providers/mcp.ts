import { t } from "../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../definition";
import { familyPalette, typePalette } from "../node-palette";
import type { PinType } from "../pin-types";
import type {
  ProviderDefinition, ProviderNodeDefinition, ProviderRunContext, ProviderServer,
} from "./types";

type Pin = { key: string; label: string; direction: "input" | "output"; type: PinType };

function plain(value: unknown): string {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return `${value}`;
  return JSON.stringify(value) ?? "";
}

function argsOf(raw: unknown): Record<string, unknown> {
  if (raw === undefined || raw === null || raw === "") return {};
  if (typeof raw === "string") {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error(t("wfe.mcpArgs"));
    }
    return argsOf(parsed);
  }
  if (typeof raw !== "object" || Array.isArray(raw)) throw new Error(t("wfe.mcpArgs"));
  return raw as Record<string, unknown>;
}

/** Cuerpo de la respuesta: JSON normal o un evento `data:` de SSE. */
function payloadOf(text: string): unknown {
  const trimmed = text.trim();
  if (!trimmed) throw new Error(t("wfe.mcpEmpty"));
  if (trimmed.startsWith("{")) return JSON.parse(trimmed);
  const line = trimmed.split("\n").filter((row) => row.startsWith("data:")).pop();
  if (!line) throw new Error(t("wfe.mcpEmpty"));
  return JSON.parse(line.slice(5).trim());
}

/** Nodo **MCP Tool** (P278): llama a una herramienta de un servidor MCP. */
const call: ProviderNodeDefinition = {
  op: "call",
  get title() { return t("wf.node.mcpTool.title"); },
  icon: "server",
  fields: [
    { key: "server", get label() { return t("wf.node.mcpTool.server"); } },
    { key: "tool", get label() { return t("wf.node.mcpTool.tool"); } },
    { key: "arguments", get label() { return t("wf.node.mcpTool.arguments"); } },
  ],
  pins: (): Pin[] => [
    { key: "server", label: t("wf.node.mcpTool.server"), direction: "input", type: { name: "String" } },
    { key: "tool", label: t("wf.node.mcpTool.tool"), direction: "input", type: { name: "String" } },
    { key: "arguments", label: t("wf.node.mcpTool.arguments"), direction: "input", type: { name: "Object" } },
    { key: "data", label: t("wf.node.mcpTool.data"), direction: "output", type: { name: "Any" } },
  ],
  run: async (_node, context: ProviderRunContext): Promise<unknown> => {
    const send = context.request;
    const servers = context.mcpServers?.() ?? [];
    if (!send || !servers.length) throw new Error(t("wfe.mcpDisabled"));
    const name = plain(context.values.server).trim();
    const tool = plain(context.values.tool).trim();
    if (!name) throw new Error(t("wfe.mcpNoServer"));
    if (!tool) throw new Error(t("wfe.mcpNoTool"));
    const server = servers.find((item) => item.name === name);
    if (!server) throw new Error(t("wfe.mcpUnknownServer", { server: name }));
    const response = await send({
      url: server.url,
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        ...(server.token ? { authorization: `Bearer ${server.token}` } : {}),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: tool, arguments: argsOf(context.values.arguments) },
      }),
    });
    if (response.status >= 400) {
      throw new Error(t("wfe.mcpStatus", { status: response.status, server: name }));
    }
    const payload = payloadOf(response.text) as { error?: { message?: string }; result?: unknown };
    if (payload.error) throw new Error(t("wfe.mcpToolError", { message: payload.error.message ?? "?" }));
    return payload.result;
  },
};

/** Tarjeta de la paleta: escribe `provider: mcp` y `op: call`. */
export const mcpToolCard: NodeDefinition = {
  // Mismo glifo y acento que la tarjeta genérica: `glyphAccents` guarda uno por glifo.
  type: "provider", family: "mcp", icon: "server", glyph: "notice", accent: typePalette.provider.accent,
  prefix: "mcp",
  get title() { return t("wf.node.mcpTool.title"); },
  get help() { return t("wf.node.mcpTool.help"); },
  size: { width: 360, height: 200 },
  body: () => ["provider: mcp", "op: call"],
};

const mcpFamily: FamilyDefinition = {
  id: "mcp",
  get label() { return t("wf.family.mcp"); },
  ...familyPalette.mcp,
  nodes: [mcpToolCard],
};

/** Proveedor MCP (P278): servidores configurados en Ajustes, sin secretos en el workflow. */
export const mcpProvider: ProviderDefinition = {
  id: "mcp",
  get title() { return t("wf.family.mcp"); },
  family: mcpFamily,
  availability: () => ({ available: true }),
  nodes: [call],
};

/** Servidores MCP escritos en Ajustes: `nombre=url`, separados por comas (P278). */
export function readMcpServers(servers: string | undefined, tokens: string | undefined):
ProviderServer[] {
  const tokenOf = new Map<string, string>();
  for (const line of (tokens ?? "").split(/[\n,]/)) {
    const at = line.indexOf("=");
    if (at < 1) continue;
    tokenOf.set(line.slice(0, at).trim(), line.slice(at + 1).trim());
  }
  const list: ProviderServer[] = [];
  for (const line of (servers ?? "").split(/[\n,]/)) {
    const at = line.indexOf("=");
    if (at < 1) continue;
    const name = line.slice(0, at).trim();
    const url = line.slice(at + 1).trim();
    if (!name || !url) continue;
    const token = tokenOf.get(name);
    list.push({ name, url, ...(token ? { token } : {}) });
  }
  return list;
}
