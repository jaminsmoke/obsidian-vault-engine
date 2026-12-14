import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import {
  describePinMismatch,
  nodeProducesList,
} from "./pin-rules";
import { pinType } from "../../nodes/pin-types";

describe("pin-rules (P105)", () => {
  test("call con output produce lista; sin output no", () => {
    expect(
      nodeProducesList({ type: "call", id: "c", workflow: "x", output: "repositorios" }, false),
    ).toBe(true);
    expect(
      nodeProducesList({ type: "call", id: "c", workflow: "x" }, false),
    ).toBe(false);
  });

  test("dataview/for/tool paginado producen lista", () => {
    expect(nodeProducesList({ type: "dataview", id: "d", query: "LIST" }, false)).toBe(true);
    expect(nodeProducesList({ type: "for", id: "f" }, false)).toBe(true);
    expect(
      nodeProducesList({
        type: "tool",
        id: "t",
        tool: "X",
        args: {},
        paginate: { path: "rows", pageSize: 10, maxPages: 1 },
      }, false),
    ).toBe(true);
  });

  test("if/return propagan lista del upstream", () => {
    expect(nodeProducesList({ type: "if", id: "i", op: "exists" }, true)).toBe(true);
    expect(nodeProducesList({ type: "return", id: "r", name: "x" }, true)).toBe(true);
    expect(nodeProducesList({ type: "return", id: "r", name: "x" }, false)).toBe(false);
  });

  test("flujo frente a dato usa la etiqueta de ejecución", () => {
    withLocale("en", () => {
      const message = describePinMismatch({ sourceNode: "a", targetNode: "b", source: "exec", target: pinType("File") });
      expect(message).toContain("execution");
      expect(message).toContain("file");
    });
  });

  test("el rechazo nombra nodos y tipos de puerto", () => {
    withLocale("es", () => {
      const message = describePinMismatch({
        sourceNode: "consulta",
        targetNode: "condicion",
        source: pinType("Array"),
        target: pinType("Number"),
        sourceLabel: "lista",
        targetLabel: "valor",
      });
      expect(message).toContain("consulta");
      expect(message).toContain("condicion");
      expect(message).toContain("lista");
      expect(message).toContain("número");
    });
  });
});
