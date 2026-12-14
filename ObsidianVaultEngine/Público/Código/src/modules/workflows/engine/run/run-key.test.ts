import { describe, expect, test } from "bun:test";
import { runKey } from "./run-key";

describe("runKey", () => {
  test("no depende del orden de los parámetros", () => {
    expect(runKey("a.workflow", "inicio", { b: 2, a: 1 })).toBe(runKey("a.workflow", "inicio", { a: 1, b: 2 }));
  });

  test("separa paneles por la nota que aporta el contexto", () => {
    expect(runKey("a.workflow", "inicio", {}, "A.md")).not.toBe(runKey("a.workflow", "inicio", {}, "B.md"));
  });

  test("no confunde rutas y eventos con separadores", () => {
    expect(runKey("a#b", "c")).not.toBe(runKey("a", "b#c"));
  });

  test("ignora los parámetros sin valor", () => {
    expect(runKey("a.workflow", "inicio", { a: undefined })).toBe(runKey("a.workflow", "inicio"));
  });
});
