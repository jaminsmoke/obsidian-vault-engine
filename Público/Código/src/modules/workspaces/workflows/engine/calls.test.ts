import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { enterCall, maxCallDepth } from "./calls";

const frame = (key: string, name = key) => ({ key, name });

describe("enterCall", () => {
  test("añade el marco a una pila vacía", () => {
    expect(enterCall([], frame("a"))).toEqual([{ key: "a", name: "a" }]);
  });

  test("conserva los marcos anteriores", () => {
    const stack = [frame("a", "A"), frame("b", "B")];
    expect(enterCall(stack, frame("c", "C")).map((item) => item.key)).toEqual([
      "a",
      "b",
      "c",
    ]);
  });

  test("permite justo el máximo de workflows encadenados", () => {
    const stack = [frame("a"), frame("b")];
    expect(enterCall(stack, frame("c"))).toHaveLength(maxCallDepth);
  });

  test("detecta una llamada circular y muestra el camino", () => {
    withLocale("es", () => {
      const stack = [frame("a", "A"), frame("b", "B")];
      expect(() => enterCall(stack, frame("b", "B"))).toThrow(
        "Llamada circular: B → B.",
      );
    });
  });

  test("rechaza una cadena más larga que el máximo", () => {
    withLocale("es", () => {
      const stack = [frame("a", "A"), frame("b", "B"), frame("c", "C")];
      expect(() => enterCall(stack, frame("d", "D"))).toThrow(
        "hasta 3 workflows encadenados",
      );
    });
  });

  test("no muta la pila original", () => {
    const stack = [frame("a")];
    enterCall(stack, frame("b"));
    expect(stack).toHaveLength(1);
  });
});
