import { describe, expect, test } from "bun:test";
import { forwardSlashes, posix, posixRelative } from "./posix";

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

describe("forwardSlashes", () => {
  test("solo cambia separadores y conserva extremos", () => {
    expect(forwardSlashes("\\a\\b\\")).toBe("/a/b/");
    expect(forwardSlashes("C:\\Users\\x")).toBe("C:/Users/x");
    expect(forwardSlashes("/home/x/")).toBe("/home/x/");
  });
});

describe("posixRelative", () => {
  test("quita barras iniciales y conserva las finales", () => {
    expect(posixRelative("\\\\a\\b\\")).toBe("a/b/");
    expect(posixRelative("//a/b.md")).toBe("a/b.md");
    expect(posixRelative("a/")).toBe("a/");
  });
});
