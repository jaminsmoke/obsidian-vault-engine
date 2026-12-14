import { t } from "../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../definition";
import { familyPalette, typePalette } from "../node-palette";
import type { PinType } from "../pin-types";
import type {
  ProviderDefinition, ProviderNodeDefinition, ProviderRunContext, ProviderResponse,
} from "./types";

/** Tope de texto que se guarda de una respuesta (P277). */
export const HTTP_MAX_TEXT = 1_000_000;

/** Métodos que modifican: piden el permiso de escritura. */
const WRITE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE", "PURGE"]);

type Pin = { key: string; label: string; direction: "input" | "output"; type: PinType };

function headerMap(raw: unknown): Record<string, string> | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;
  if (typeof raw === "string") {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error(t("wfe.httpHeaders"));
    }
    return headerMap(parsed);
  }
  if (typeof raw !== "object" || Array.isArray(raw)) throw new Error(t("wfe.httpHeaders"));
  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>)
      .filter(([, value]) => value !== undefined && value !== null)
      .map(([key, value]) => [key, String(value)]),
  );
}

/** Texto de un valor sin caer en `[object Object]`. */
function plain(value: unknown): string {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return `${value}`;
  return JSON.stringify(value) ?? "";
}

function textBody(raw: unknown): string | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw === "string") return raw;
  return JSON.stringify(raw);
}

function readText(text: string): unknown {
  if (!text.trim()) return "";
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/** Nodo **HTTP Request** (P277): pide una URL con el transporte del host. */
const request: ProviderNodeDefinition = {
  op: "request",
  get title() { return t("wf.node.httpRequest.title"); },
  icon: "globe",
  fields: [
    { key: "method", get label() { return t("wf.node.httpRequest.method"); } },
    { key: "url", get label() { return t("wf.node.httpRequest.url"); } },
    { key: "headers", get label() { return t("wf.node.httpRequest.headers"); } },
    { key: "body", get label() { return t("wf.node.httpRequest.body"); } },
  ],
  pins: (): Pin[] => [
    { key: "method", label: t("wf.node.httpRequest.method"), direction: "input", type: { name: "String" } },
    { key: "url", label: t("wf.node.httpRequest.url"), direction: "input", type: { name: "String" } },
    { key: "headers", label: t("wf.node.httpRequest.headers"), direction: "input", type: { name: "Object" } },
    { key: "body", label: t("wf.node.httpRequest.body"), direction: "input", type: { name: "Any" } },
    { key: "status", label: t("wf.node.httpRequest.status"), direction: "output", type: { name: "Number" } },
    {
      key: "responseHeaders", label: t("wf.node.httpRequest.headers"),
      direction: "output", type: { name: "Object" },
    },
    { key: "data", label: t("wf.node.httpRequest.data"), direction: "output", type: { name: "Any" } },
  ],
  run: async (_node, context: ProviderRunContext): Promise<unknown> => {
    const send = context.request;
    if (!send) throw new Error(t("wfe.httpDisabled"));
    const method = plain(context.values.method).trim().toUpperCase() || "GET";
    const url = plain(context.values.url).trim();
    if (!url) throw new Error(t("wfe.httpNoUrl"));
    if (WRITE_METHODS.has(method) && context.allowWrites !== true) {
      throw new Error(t("wfe.httpWriteOff", { method }));
    }
    let response: ProviderResponse;
    try {
      response = await send({
        url,
        method,
        headers: headerMap(context.values.headers),
        body: textBody(context.values.body),
      });
    } catch (error) {
      const reason = error instanceof Error ? error.message : "?";
      throw new Error(t("wfe.httpFailed", { reason }), { cause: error });
    }
    if (response.status >= 400) throw new Error(t("wfe.httpStatus", { status: response.status, url }));
    return { status: response.status, responseHeaders: response.headers, data: readText(response.text) };
  },
};

/** Tarjeta de la paleta: escribe `provider: http` y `op: request`. */
export const httpRequestCard: NodeDefinition = {
  // Mismo glifo y acento que la tarjeta genérica: `glyphAccents` guarda uno por glifo.
  type: "provider", family: "http", icon: "globe", glyph: "notice", accent: typePalette.provider.accent,
  prefix: "http",
  get title() { return t("wf.node.httpRequest.title"); },
  get help() { return t("wf.node.httpRequest.help"); },
  size: { width: 360, height: 200 },
  body: () => ["provider: http", "op: request"],
};

const httpFamily: FamilyDefinition = {
  id: "http",
  get label() { return t("wf.family.http"); },
  ...familyPalette.http,
  nodes: [httpRequestCard],
};

/** Proveedor HTTP (P277): el primero con nodos propios reales. */
export const httpProvider: ProviderDefinition = {
  id: "http",
  get title() { return t("wf.family.http"); },
  family: httpFamily,
  availability: () => ({ available: true }),
  nodes: [request],
};
