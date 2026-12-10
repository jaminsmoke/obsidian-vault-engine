import { expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { describeNodeState } from "./state";
import type { WorkflowNode } from "./types";

const tool = { id: "t", type: "tool", tool: "EXAMPLE", args: {} } as WorkflowNode;
const condition = { id: "c", type: "if", op: "exists" } as WorkflowNode;

test("describeNodeState resume cada estado de ejecución", () => {
  withLocale("es", () => {
    expect(describeNodeState(tool, undefined)).toBe("Por ejecutar");
    expect(describeNodeState(tool, { status: "running" })).toBe("Ejecutando…");
    expect(describeNodeState(tool, { status: "skipped" })).toBe("Sin datos en esta rama");
    expect(describeNodeState(tool, { status: "error", message: "sin permiso" })).toBe("sin permiso");
    expect(describeNodeState(tool, { status: "done" })).toBe("Completado");
    expect(describeNodeState(tool, { status: "done", count: 3 })).toBe("3 elementos");
    expect(describeNodeState(condition, { status: "done", count: 2 })).toBe("2 cumplen la condición");
  });
});
