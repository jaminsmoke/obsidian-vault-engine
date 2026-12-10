import { describe, expect, mock, test } from "bun:test";
import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import type { BaseComposioFrame } from "../base/base";
import { loadValue, loadValueInner } from "./value";

const readTool: ComposioTool = {
  slug: "GMAIL_GET",
  name: "GMAIL_GET",
  description: "",
  tags: ["readOnlyHint"],
};
const writeTool: ComposioTool = {
  slug: "GMAIL_SEND",
  name: "GMAIL_SEND",
  description: "",
  tags: ["write"],
};
const result: ComposioExecutionResult = { data: { id: "a" } };

function fakeFrame(tool: ComposioTool = readTool) {
  const valueEl = {
    setText: mock((_text: string) => {}),
    addClass: mock((_cls: string) => {}),
  };
  const statusEl = { setText: mock((_text: string) => {}) };
  const execute = mock(async () => result);
  const getCachedBlock = mock(() => null as { at: number; result: ComposioExecutionResult } | null);
  const setCachedBlock = mock(() => {});
  const renderValue = mock(() => {});
  const renderError = mock(() => {});
  const getTool = mock(async () => tool);
  const inner = mock(async () => {});
  const frame = {
    valueEl,
    statusEl,
    tablePage: 1,
    config: { args: { q: "x" }, account: "yo", ttl: 30 },
    ctx: { sourcePath: "Notas/a.md" },
    getTool,
    resolveValue: mock(async (value: unknown) => value),
    renderValue,
    renderError,
    loadValueInner: inner,
    plugin: {
      settings: { blockCacheTtl: 60 },
      client: { execute },
      blockCacheKey: mock(() => "clave"),
      getCachedBlock,
      setCachedBlock,
    },
  } as unknown as BaseComposioFrame;
  return {
    frame,
    valueEl,
    statusEl,
    execute,
    getCachedBlock,
    setCachedBlock,
    renderValue,
    renderError,
    getTool,
    inner,
  };
}

describe("loadValueInner", () => {
  test("sin valueEl no hace nada", async () => {
    const spies = fakeFrame();
    const frame = { ...spies.frame, valueEl: null } as unknown as BaseComposioFrame;
    await loadValueInner.call(frame, false);
    expect(spies.getTool).not.toHaveBeenCalled();
  });

  test("una tool de escritura se queda en solo lectura", async () => {
    const spies = fakeFrame(writeTool);
    await loadValueInner.call(spies.frame, false);
    expect(spies.valueEl.setText).toHaveBeenCalledWith(t("block.valueReadOnly"));
    expect(spies.valueEl.addClass).toHaveBeenCalledWith("composio-block-error");
    expect(spies.execute).not.toHaveBeenCalled();
  });

  test("un acierto de caché pinta sin ejecutar", async () => {
    const spies = fakeFrame();
    spies.getCachedBlock.mockReturnValue({ at: 123, result });
    await loadValueInner.call(spies.frame, false);
    expect(spies.getCachedBlock).toHaveBeenCalledWith("clave", 30);
    expect(spies.renderValue).toHaveBeenCalledWith(readTool, result, 123);
    expect(spies.execute).not.toHaveBeenCalled();
    expect(spies.statusEl.setText).not.toHaveBeenCalled();
  });

  test("force ignora la caché y guarda el resultado", async () => {
    const spies = fakeFrame();
    spies.getCachedBlock.mockReturnValue({ at: 123, result });
    await loadValueInner.call(spies.frame, true);
    expect(spies.getCachedBlock).not.toHaveBeenCalled();
    expect(spies.statusEl.setText).toHaveBeenCalledWith("Loading…");
    expect(spies.execute).toHaveBeenCalledWith("GMAIL_GET", { q: "x" }, "yo", {
      origin: "block",
      notePath: "Notas/a.md",
    });
    expect(spies.setCachedBlock).toHaveBeenCalledWith("clave", result);
    expect(spies.renderValue).toHaveBeenCalledWith(readTool, result, expect.any(Number));
  });

  test("sin ttl propio usa el de ajustes", async () => {
    const spies = fakeFrame();
    const frame = {
      ...spies.frame,
      config: { args: {} },
    } as unknown as BaseComposioFrame;
    await loadValueInner.call(frame, false);
    expect(spies.getCachedBlock).toHaveBeenCalledWith("clave", 60);
  });

  test("un error de ejecución se pinta como error", async () => {
    const spies = fakeFrame();
    spies.execute.mockRejectedValueOnce(new Error("sin red"));
    await loadValueInner.call(spies.frame, false);
    expect(spies.renderError).toHaveBeenCalledWith("sin red");
    expect(spies.setCachedBlock).not.toHaveBeenCalled();
  });
});

describe("loadValue", () => {
  test("captura el error de la carga", async () => {
    const spies = fakeFrame();
    spies.inner.mockRejectedValueOnce(new Error("tool rota"));
    await loadValue.call(spies.frame, false);
    expect(spies.renderError).toHaveBeenCalledWith("tool rota");
  });
});
