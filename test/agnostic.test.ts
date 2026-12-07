import { describe, expect, test } from "bun:test";
import { resolveCollection, summarizeItem } from "../src/blocks/helpers";

describe("resolveCollection", () => {
  test("acepta un array directo", () => {
    expect(resolveCollection([1, 2, 3])?.items).toEqual([1, 2, 3]);
  });

  test("respeta el path cuando se indica", () => {
    const data = { messages: [{ id: "a" }], other: [1] };
    const picked = resolveCollection(data, "messages");
    expect(picked?.path).toBe("messages");
    expect(picked?.items).toHaveLength(1);
  });

  test("si el path no es un array devuelve null", () => {
    expect(resolveCollection({ total: 0 }, "total")).toBeNull();
  });

  test("encuentra el array envuelto, como el de Gmail", () => {
    const picked = resolveCollection({ messages: [{ id: "a" }], resultSizeEstimate: 1 });
    expect(picked?.items).toHaveLength(1);
    expect(picked?.path).toBe("messages");
  });

  test("baja un nivel si hace falta", () => {
    const picked = resolveCollection({ data: { files: [{ id: 1 }] } });
    expect(picked?.path).toBe("data.files");
  });

  test("no se pierde con objetos anidados sin listas", () => {
    expect(resolveCollection({ a: { b: { c: { d: 1 } } } })).toBeNull();
  });

  test("devuelve null con valores que no son objetos", () => {
    expect(resolveCollection("texto")).toBeNull();
    expect(resolveCollection(null)).toBeNull();
  });
});

describe("summarizeItem", () => {
  test("resume los campos simples de un objeto cualquiera", () => {
    expect(summarizeItem({ id: "18c", subject: "Hola", unread: true })).toBe(
      "id: 18c · subject: Hola · unread: true",
    );
  });

  test("se queda con tres campos como mucho", () => {
    expect(summarizeItem({ a: 1, b: 2, c: 3, d: 4 })).toBe("a: 1 · b: 2 · c: 3");
  });

  test("ignora objetos y arrays anidados", () => {
    expect(summarizeItem({ id: "x", meta: { a: 1 }, tags: ["a"] })).toBe("id: x");
  });

  test("sin campos simples devuelve el JSON", () => {
    expect(summarizeItem({ meta: { a: 1 } })).toContain("\"meta\"");
  });

  test("con escalares los devuelve tal cual", () => {
    expect(summarizeItem("texto")).toBe("texto");
    expect(summarizeItem(7)).toBe("7");
  });
});
