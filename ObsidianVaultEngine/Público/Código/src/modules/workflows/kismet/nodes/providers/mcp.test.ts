import { describe, expect, test } from "bun:test";
import { createNodeTextFor } from "../library";
import type { ProviderNode } from "../types";
import { mcpProvider, mcpToolCard, readMcpServers } from "./mcp";
import { providerNodeFor } from "./registry";

type Runner = (node: ProviderNode, context: never) => Promise<unknown>;
const node: ProviderNode = { id: "mcp-1", type: "provider", provider: "mcp", op: "call" };
const run = providerNodeFor("mcp", "call", [mcpProvider])?.run as Runner;
const servers = [{ name: "demo", url: "https://mcp.test/rpc", token: "secreto" }];

function context(values: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  return { values, item: undefined, request: sendOk, mcpServers: () => servers, ...extra } as never;
}

async function sendOk(request: Sent) {
  seen.push(request);
  return { status: 200, headers: {}, text: "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"ok\":true}}" };
}
type Sent = { url: string; headers: Record<string, string>; body?: string };
let seen: Sent[] = [];

async function rejects(action: () => Promise<unknown>): Promise<Error> {
  try {
    await action();
  } catch (error) {
    return error instanceof Error ? error : new Error("?");
  }
  throw new Error("no falló");
}

describe("nodo MCP Tool (P278)", () => {
  test("llama a la herramienta con los argumentos y el token del servidor", async () => {
    seen = [];
    const result = await run(node, context({
      server: "demo", tool: "listar", arguments: "{\"page\":2}",
    }));
    expect(result).toEqual({ ok: true });
    const request = seen[0];
    expect(request.url).toBe("https://mcp.test/rpc");
    expect(request.headers.authorization).toBe("Bearer secreto");
    const body = JSON.parse(request.body ?? "") as {
      method: string; params: { name: string; arguments: unknown };
    };
    expect(body.method).toBe("tools/call");
    expect(body.params).toEqual({ name: "listar", arguments: { page: 2 } });
  });

  test("lee una respuesta por eventos (SSE)", async () => {
    const send = async () => ({
      status: 200,
      headers: {},
      text: "event: message\ndata: {\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"ok\":true}}\n\n",
    });
    const result = await run(node, context({ server: "demo", tool: "listar" }, { request: send }));
    expect(result).toEqual({ ok: true });
  });

  test("sin servidores configurados avisa", async () => {
    const error = await rejects(() => run(node, context(
      { server: "demo", tool: "listar" }, { mcpServers: () => [] },
    )));
    expect(error.message).toContain("MCP");
  });

  test("un servidor que no está en Ajustes avisa", async () => {
    const error = await rejects(() => run(node, context({ server: "otro", tool: "listar" })));
    expect(error.message).toContain("otro");
  });

  test("sin herramienta avisa", async () => {
    const error = await rejects(() => run(node, context({ server: "demo" })));
    expect(error.message).toMatch(/tool|herramienta/i);
  });

  test("un error del servidor se muestra con su mensaje", async () => {
    const send = async () => ({
      status: 200, headers: {}, text: "{\"jsonrpc\":\"2.0\",\"error\":{\"message\":\"sin permiso\"}}",
    });
    const error = await rejects(() => run(
      node, context({ server: "demo", tool: "listar" }, { request: send }),
    ));
    expect(error.message).toContain("sin permiso");
  });

  test("los servidores se leen de Ajustes y el token va aparte", () => {
    expect(readMcpServers("demo=https://a.test/rpc, otro=https://b.test", "demo=abc"))
      .toEqual([
        { name: "demo", url: "https://a.test/rpc", token: "abc" },
        { name: "otro", url: "https://b.test" },
      ]);
    expect(readMcpServers("", "")).toEqual([]);
  });

  test("la tarjeta escribe el proveedor y la operación", () => {
    const text = createNodeTextFor(mcpToolCard, "mcp-1");
    expect(text).toContain("provider: mcp");
    expect(text).toContain("op: call");
  });
});
