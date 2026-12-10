import { describe, expect, mock, test } from "bun:test";
import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import type { BaseComposioFrame } from "../base/base";
import {
  loadFieldsInner,
  loadList,
  loadListInner,
  loadPagedCollection,
} from "./collection";

const readTool: ComposioTool = {
  slug: "GMAIL_LIST",
  name: "GMAIL_LIST",
  description: "",
  tags: ["readOnlyHint"],
};
const writeTool: ComposioTool = {
  slug: "GMAIL_SEND",
  name: "GMAIL_SEND",
  description: "",
  tags: ["write"],
};
const result = (data: unknown): ComposioExecutionResult => ({ data });

function configOf(frame: BaseComposioFrame, extra: Record<string, unknown>) {
  const current = (frame as unknown as { config: Record<string, unknown> }).config;
  return { config: { ...current, ...extra } };
}

function fakeFrame(tool: ComposioTool = readTool, type = "list") {
  const valueEl = {
    setText: mock((_text: string) => {}),
    addClass: mock((_cls: string) => {}),
  };
  const statusEl = { setText: mock((_text: string) => {}) };
  const execute = mock(async () => result([{ id: "a" }]));
  const getCachedBlock = mock(() => null as { at: number; result: ComposioExecutionResult } | null);
  const setCachedBlock = mock(() => {});
  const renderCollection = mock(() => {});
  const renderFields = mock(() => {});
  const renderError = mock(() => {});
  const getTool = mock(async () => tool);
  const paged = mock(async () => {});
  const fieldsInner = mock(async () => {});
  const listInner = mock(async () => {});
  const frame = {
    valueEl,
    statusEl,
    tablePage: 5,
    config: { type, args: { per_page: 1 }, account: "yo", ttl: 30, pages: 1 },
    ctx: { sourcePath: "Notas/a.md" },
    getTool,
    resolveValue: mock(async (value: unknown) => value),
    renderCollection,
    renderFields,
    renderError,
    loadPagedCollection: paged,
    loadFieldsInner: fieldsInner,
    loadListInner: listInner,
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
    renderCollection,
    renderFields,
    renderError,
    getTool,
    paged,
    fieldsInner,
    listInner,
  };
}

describe("loadListInner", () => {
  test("sin valueEl no hace nada", async () => {
    const spies = fakeFrame();
    const frame = { ...spies.frame, valueEl: null } as unknown as BaseComposioFrame;
    await loadListInner.call(frame, false);
    expect(spies.getTool).not.toHaveBeenCalled();
  });

  test("force vuelve a la primera página", async () => {
    const spies = fakeFrame();
    await loadListInner.call(spies.frame, true);
    expect((spies.frame as unknown as { tablePage: number }).tablePage).toBe(1);
  });

  test("una tool de escritura explica el tipo", async () => {
    const spies = fakeFrame(writeTool, "table");
    await loadListInner.call(spies.frame, false);
    expect(spies.valueEl.setText).toHaveBeenCalledWith(
      t("block.collectionReadOnly", { kind: "table" }),
    );
    expect(spies.execute).not.toHaveBeenCalled();
  });

  test("un acierto de caché pinta sin ejecutar", async () => {
    const spies = fakeFrame();
    const cached = result([{ id: "b" }]);
    spies.getCachedBlock.mockReturnValue({ at: 99, result: cached });
    await loadListInner.call(spies.frame, false);
    expect(spies.renderCollection).toHaveBeenCalledWith(readTool, cached, 99);
    expect(spies.execute).not.toHaveBeenCalled();
  });

  test("ejecuta y guarda en caché", async () => {
    const spies = fakeFrame();
    const data = result([{ id: "a" }]);
    spies.execute.mockResolvedValueOnce(data);
    await loadListInner.call(spies.frame, false);
    expect(spies.execute).toHaveBeenCalledWith("GMAIL_LIST", { per_page: 1 }, "yo", {
      origin: "block",
      notePath: "Notas/a.md",
    });
    expect(spies.setCachedBlock).toHaveBeenCalledWith("clave", data);
    expect(spies.renderCollection).toHaveBeenCalledWith(readTool, data, expect.any(Number));
  });

  test("un error se pinta como error", async () => {
    const spies = fakeFrame();
    spies.execute.mockRejectedValueOnce(new Error("sin red"));
    await loadListInner.call(spies.frame, false);
    expect(spies.renderError).toHaveBeenCalledWith("sin red");
  });

  test("con varias páginas delega en la carga paginada", async () => {
    const spies = fakeFrame();
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 2 }),
    } as unknown as BaseComposioFrame;
    await loadListInner.call(frame, false);
    expect(spies.paged).toHaveBeenCalledWith(readTool, { per_page: 1 }, 30, false);
    expect(spies.execute).not.toHaveBeenCalled();
  });
});

describe("loadPagedCollection", () => {
  test("combina páginas y para cuando una viene vacía", async () => {
    const spies = fakeFrame();
    const page = (id: string) => result([{ id }]);
    spies.execute
      .mockResolvedValueOnce(page("1"))
      .mockResolvedValueOnce(page("2"))
      .mockResolvedValueOnce(result([]));
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 5, pageParam: "page" }),
    } as unknown as BaseComposioFrame;
    await loadPagedCollection.call(frame, readTool, { per_page: 1 }, 30, false);
    expect(spies.execute).toHaveBeenCalledTimes(3);
    expect(spies.renderCollection).toHaveBeenCalledWith(
      readTool,
      page("1"),
      expect.any(Number),
      [{ id: "1" }, { id: "2" }],
      2,
    );
  });

  test("corta al no llenar el tamaño de página", async () => {
    const spies = fakeFrame();
    spies.execute.mockResolvedValue(result([{ id: "a" }]));
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 4 }),
    } as unknown as BaseComposioFrame;
    await loadPagedCollection.call(frame, readTool, { per_page: 2 }, 30, false);
    expect(spies.execute).toHaveBeenCalledTimes(1);
  });

  test("usa la caché por página si existe", async () => {
    const spies = fakeFrame();
    const cached = result([{ id: "c" }]);
    spies.getCachedBlock.mockReturnValue({ at: 7, result: cached });
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 2 }),
    } as unknown as BaseComposioFrame;
    await loadPagedCollection.call(frame, readTool, { per_page: 1 }, 30, false);
    expect(spies.execute).not.toHaveBeenCalled();
    expect(spies.renderCollection).toHaveBeenCalledWith(
      readTool,
      cached,
      7,
      [{ id: "c" }, { id: "c" }],
      2,
    );
  });

  test("un fallo en la primera página se pinta como colección", async () => {
    const spies = fakeFrame();
    const failed: ComposioExecutionResult = { result_type: "failed", error: "no" };
    spies.execute.mockResolvedValueOnce(failed);
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 2 }),
    } as unknown as BaseComposioFrame;
    await loadPagedCollection.call(frame, readTool, {}, 30, false);
    expect(spies.renderCollection).toHaveBeenCalledWith(readTool, failed, expect.any(Number));
  });

  test("si la primera página no trae lista, falla", async () => {
    const spies = fakeFrame();
    spies.execute.mockResolvedValueOnce(result({ total: 0 }));
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 2 }),
    } as unknown as BaseComposioFrame;
    let failure: unknown = null;
    try {
      await loadPagedCollection.call(frame, readTool, {}, 30, false);
    } catch (error) {
      failure = error;
    }
    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toContain(t("block.listNeedPathShort"));
  });

  test("una página vacía se pinta como colección vacía", async () => {
    const spies = fakeFrame();
    spies.execute.mockResolvedValue(result([]));
    const frame = {
      ...spies.frame,
      ...configOf(spies.frame, { pages: 1 }),
    } as unknown as BaseComposioFrame;
    await loadPagedCollection.call(frame, readTool, {}, 30, false);
    expect(spies.renderCollection).toHaveBeenCalledWith(
      readTool,
      result([]),
      expect.any(Number),
      [],
      0,
    );
  });
});

describe("loadList", () => {
  test("captura el error de la carga", async () => {
    const spies = fakeFrame();
    spies.listInner.mockRejectedValueOnce(new Error("tool rota"));
    await loadList.call(spies.frame, false);
    expect(spies.renderError).toHaveBeenCalledWith("tool rota");
  });
});

describe("loadFieldsInner", () => {
  test("una tool de escritura se queda en solo lectura", async () => {
    const spies = fakeFrame(writeTool, "fields");
    await loadFieldsInner.call(spies.frame, false);
    expect(spies.valueEl.setText).toHaveBeenCalledWith(t("block.fieldsReadOnly"));
  });

  test("pinta desde caché o ejecuta y guarda", async () => {
    const hit = fakeFrame(readTool, "fields");
    const cached = result({ id: "x" });
    hit.getCachedBlock.mockReturnValue({ at: 3, result: cached });
    await loadFieldsInner.call(hit.frame, false);
    expect(hit.renderFields).toHaveBeenCalledWith(readTool, cached, 3);

    const miss = fakeFrame(readTool, "fields");
    await loadFieldsInner.call(miss.frame, false);
    expect(miss.execute).toHaveBeenCalled();
    expect(miss.setCachedBlock).toHaveBeenCalledWith("clave", result([{ id: "a" }]));
  });
});
