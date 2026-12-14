import { describe, expect, test } from "bun:test";
import { parseInlineConfig } from "./inline-render";

describe("parseInlineConfig", () => {
  test("quita el prefijo y separa por espacios", () => {
    expect(parseInlineConfig("composio: tool=GMAIL_GET path=from")).toEqual({
      tool: "GMAIL_GET",
      path: "from",
    });
  });

  test("acepta el prefijo con espacios y sin él", () => {
    expect(parseInlineConfig("composio:   tool=X")).toEqual({ tool: "X" });
    expect(parseInlineConfig("tool=X")).toEqual({ tool: "X" });
  });

  test("ignora tokens sin clave o con clave vacía", () => {
    expect(parseInlineConfig("composio: tool=X suelto =valor")).toEqual({ tool: "X" });
  });

  test("conserva los = del valor", () => {
    expect(parseInlineConfig("composio: q=a=b c=d")).toEqual({ q: "a=b", c: "d" });
  });

  test("el último valor de una clave gana", () => {
    expect(parseInlineConfig("composio: tool=A tool=B")).toEqual({ tool: "B" });
  });

  test("sin opciones devuelve un objeto vacío", () => {
    expect(parseInlineConfig("composio:")).toEqual({});
    expect(parseInlineConfig("")).toEqual({});
  });
});
