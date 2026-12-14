import { describe, expect, test } from "bun:test";
import { createNodeTextFor } from "../library";
import type { ProviderNode } from "../types";
import { httpProvider, httpRequestCard } from "./http";
import { providerNodeFor } from "./registry";

const node: ProviderNode = { id: "http-1", type: "provider", provider: "http", op: "request" };
type Runner = (node: ProviderNode, context: never) => Promise<unknown>;
const run = providerNodeFor("http", "request", [httpProvider])?.run as Runner;

async function rejects(action: () => Promise<unknown>): Promise<Error> {
  try {
    await action();
  } catch (error) {
    return error instanceof Error ? error : new Error("?");
  }
  throw new Error("no falló");
}

function context(values: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  return { values, item: undefined, ...extra } as never;
}

describe("nodo HTTP Request (P277)", () => {
  test("pide la URL y devuelve estado, cabeceras y cuerpo JSON", async () => {
    let asked: Record<string, unknown> | undefined;
    const result = await run(node, context({ method: "get", url: " https://x.test/a " }, {
      request: async (request: Record<string, unknown>) => {
        asked = request;
        return { status: 200, headers: { "content-type": "application/json" }, text: "{\"ok\":true}" };
      },
    }));
    expect(asked).toMatchObject({ url: "https://x.test/a", method: "GET" });
    expect(result).toEqual({
      status: 200, responseHeaders: { "content-type": "application/json" }, data: { ok: true },
    });
  });

  test("un cuerpo que no es JSON queda como texto", async () => {
    const result = await run(node, context({ url: "https://x.test" }, {
      request: async () => ({ status: 200, headers: {}, text: "hola" }),
    }));
    expect(result).toMatchObject({ data: "hola" });
  });

  test("las cabeceras se aceptan como texto JSON y como objeto", async () => {
    let seen: unknown;
    const send = async (request: Record<string, unknown>) => {
      seen = request.headers;
      return { status: 200, headers: {}, text: "" };
    };
    await run(node, context({ url: "https://x.test", headers: "{\"A\":\"b\"}" }, { request: send }));
    expect(seen).toEqual({ A: "b" });
    await run(node, context({ url: "https://x.test", headers: { A: "b" } }, { request: send }));
    expect(seen).toEqual({ A: "b" });
  });

  test("sin permiso en Ajustes avisa y no pide nada", async () => {
    const error = await rejects(() => run(node, context({ url: "https://x.test" })));
    expect(error.message).toContain("HTTP");
  });

  test("sin URL avisa", async () => {
    const error = await rejects(() => run(node, context({}, {
      request: async () => ({ status: 200, headers: {}, text: "" }),
    })));
    expect(error.message).toContain("URL");
  });

  test("POST sin permiso de escritura no sale", async () => {
    const send = async () => {
      throw new Error("no debería salir");
    };
    const error = await rejects(() => run(
      node, context({ url: "https://x.test", method: "post" }, { request: send }),
    ));
    expect(error.message).toContain("POST");
  });

  test("un estado 4xx es un error con el código", async () => {
    const error = await rejects(() => run(node, context({ url: "https://x.test" }, {
      request: async () => ({ status: 404, headers: {}, text: "" }),
    })));
    expect(error.message).toContain("404");
  });

  test("la tarjeta escribe el proveedor y la operación", () => {
    const text = createNodeTextFor(httpRequestCard, "http-1");
    expect(text).toContain("type: provider");
    expect(text).toContain("provider: http");
    expect(text).toContain("op: request");
  });
});
