import { describe, expect, test } from "bun:test";
import { posix } from "./posix";

describe("posix", () => {
  test("cambia separadores de Windows a barra", () => {
    expect(posix("Paneles\\GitHub\\nota.md")).toBe("Paneles/GitHub/nota.md");
  });

  test("quita barras al inicio y al final", () => {
    expect(posix("///Paneles/nota.md///")).toBe("Paneles/nota.md");
  });

  test("normaliza una ruta ya posix", () => {
    expect(posix("Paneles/GitHub")).toBe("Paneles/GitHub");
  });

  test("deja vacía una ruta de solo barras", () => {
    expect(posix("///")).toBe("");
  });
});
