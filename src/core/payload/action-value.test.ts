import { describe, expect, test } from "bun:test";
import { actionResultValue } from "./action-value";

describe("actionResultValue", () => {
  test("sin id devuelve el JSON completo de data", () => {
    const value = actionResultValue({ data: { id: "a", total: 2 } });
    expect(value).toBe('{\n  "id": "a",\n  "total": 2\n}');
  });

  test("si falta data usa el sobre completo", () => {
    const value = actionResultValue({ ok: true } as unknown as { data?: unknown });
    expect(value).toBe('{\n  "ok": true\n}');
  });

  test("con id devuelve el campo como texto", () => {
    const value = actionResultValue({ data: { id: "a", total: 2 } }, "total");
    expect(value).toBe("2");
  });

  test("con id anidado y array devuelve el valor encontrado", () => {
    const data = { items: [{ name: "primero" }, { name: "segundo" }] };
    expect(actionResultValue({ data }, "items[1].name")).toBe("segundo");
  });

  test("si el campo no existe devuelve cadena vacía", () => {
    expect(actionResultValue({ data: { id: "a" } }, "total")).toBe("");
  });

  test("un id vacío se trata como ausente", () => {
    expect(actionResultValue({ data: { id: "a" } }, "")).toBe('{\n  "id": "a"\n}');
  });
});
