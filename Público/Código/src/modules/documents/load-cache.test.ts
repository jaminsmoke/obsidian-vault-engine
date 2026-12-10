import { describe, expect, mock, test } from "bun:test";
import type { ComposioExecutionResult, ComposioTool } from "../../integrations/others/composio/client";
import { loadCachedResult } from "./load-cache";

const tool: ComposioTool = {
  slug: "GMAIL_GET",
  name: "GMAIL_GET",
  description: "",
};
const result: ComposioExecutionResult = { data: { id: "a" } };

function fakeHost() {
  const execute = mock(async () => result);
  const getCachedBlock = mock(
    (_key: string, _ttl?: number) => null as { result: ComposioExecutionResult; at: number } | null,
  );
  const setCachedBlock = mock((_key: string, _result: ComposioExecutionResult) => {});
  const host = {
    settings: { blockCacheTtl: 60 },
    client: { execute },
    blockCacheKey: mock(() => "clave"),
    getCachedBlock,
    setCachedBlock,
  };
  return { host, execute, getCachedBlock, setCachedBlock };
}

describe("loadCachedResult", () => {
  test("un acierto de caché no ejecuta ni avisa", async () => {
    const spies = fakeHost();
    spies.getCachedBlock.mockReturnValue({ at: 123, result });
    const beforeRequest = mock(() => {});
    const loaded = await loadCachedResult(spies.host, tool, { q: "x" }, {
      ttl: 30,
      account: "yo",
      origin: "block",
      beforeRequest,
    });

    expect(loaded).toEqual({ result, at: 123, cached: true });
    expect(spies.getCachedBlock).toHaveBeenCalledWith("clave", 30);
    expect(spies.execute).not.toHaveBeenCalled();
    expect(spies.setCachedBlock).not.toHaveBeenCalled();
    expect(beforeRequest).not.toHaveBeenCalled();
  });

  test("un fallo de caché ejecuta, guarda y avisa", async () => {
    const spies = fakeHost();
    const beforeRequest = mock(() => {});
    const loaded = await loadCachedResult(spies.host, tool, { q: "x" }, {
      account: "yo",
      origin: "inline",
      notePath: "Notas/a.md",
      beforeRequest,
    });

    expect(loaded.cached).toBe(false);
    expect(loaded.result).toBe(result);
    expect(loaded.at).toBeGreaterThan(0);
    expect(spies.execute).toHaveBeenCalledWith("GMAIL_GET", { q: "x" }, "yo", {
      origin: "inline",
      notePath: "Notas/a.md",
    });
    expect(spies.setCachedBlock).toHaveBeenCalledWith("clave", result);
    expect(beforeRequest).toHaveBeenCalledTimes(1);
  });

  test("force ignora la caché", async () => {
    const spies = fakeHost();
    spies.getCachedBlock.mockReturnValue({ at: 123, result });
    const loaded = await loadCachedResult(spies.host, tool, {}, {
      force: true,
      origin: "block",
    });
    expect(spies.getCachedBlock).not.toHaveBeenCalled();
    expect(spies.execute).toHaveBeenCalled();
    expect(loaded.cached).toBe(false);
  });

  test("sin ttl explícito usa el de ajustes", async () => {
    const spies = fakeHost();
    await loadCachedResult(spies.host, tool, {}, { origin: "block" });
    expect(spies.getCachedBlock).toHaveBeenCalledWith("clave", 60);
  });

  test("un error de ejecución se propaga sin guardar", async () => {
    const spies = fakeHost();
    spies.execute.mockRejectedValueOnce(new Error("sin red"));
    const failure = await loadCachedResult(spies.host, tool, {}, { origin: "block" }).then(
      () => null,
      (error: unknown) => error,
    );
    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe("sin red");
    expect(spies.setCachedBlock).not.toHaveBeenCalled();
  });
});
