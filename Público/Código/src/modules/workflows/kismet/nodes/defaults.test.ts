import { describe, expect, test } from "bun:test";
import { defaultValue, nodeDefaults, patchForKey, resetPatch } from "./defaults";
import { nodeLibrary } from "./library";
import type { WorkflowNode } from "./types";

const tool: WorkflowNode = {
  id: "t", type: "tool", tool: "GITHUB_LIST", args: {}, paginate: { path: "items", pageSize: 50, maxPages: 3 },
};

describe("defaults de NodeDefinition (P248)", () => {
  test("los tipos declaran sus valores por defecto en forma de editor", () => {
    expect(nodeLibrary.dataview.defaults).toEqual({ limit: 100 });
    expect(nodeLibrary.print.defaults).toEqual({ format: "auto" });
    expect(defaultValue(tool, "paginate.pageSize")).toBe(100);
    expect(defaultValue(tool, "account")).toBeUndefined();
  });

  test("Evento suma los defaults de su subtipo", () => {
    expect(nodeDefaults({ id: "e", type: "event", event: "file-modify", match: "#d", debounce: 9000 }))
      .toMatchObject({ debounce: "3s" });
    expect(nodeDefaults({ id: "e", type: "event", event: "interval", every: 60_000 })).toMatchObject({ every: "15m" });
    expect(nodeDefaults({ id: "e", type: "event", event: "manual" })).toEqual({});
  });

  test("patchForKey reescribe solo el campo anidado y borra con undefined", () => {
    expect(patchForKey(tool, "account", "otra")).toEqual({ account: "otra" });
    expect(patchForKey(tool, "paginate.maxPages", 5)).toEqual({ paginate: { path: "items", pageSize: 50, maxPages: 5 } });
    expect(patchForKey(tool, "paginate.path", undefined)).toEqual({ paginate: { pageSize: 50, maxPages: 3 } });
  });

  test("resetPatch vuelve al defecto o vacía el campo", () => {
    expect(resetPatch(tool, "paginate.pageSize")).toEqual({ paginate: { path: "items", pageSize: 100, maxPages: 3 } });
    expect(resetPatch(tool, "account")).toEqual({ account: undefined });
  });
});
