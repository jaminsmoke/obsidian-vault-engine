import { describe, expect, test } from "bun:test";
import { parseOptionalVaultRules } from "./rules";
import {
  MAX_LINES_MAX,
  parseScopeUserRules,
  tightenMaxLines,
} from "./user-rules";

describe("parseScopeUserRules", () => {
  test("acepta reglas válidas y descarta ids/kinds inválidos", () => {
    const rules = parseScopeUserRules([
      { id: "lines", kind: "maxLinesPerFile", enabled: true, params: { maxLines: 250.7 } },
      { id: "sin-kind", kind: "otraCosa", params: { maxLines: 10 } },
      { id: "con espacios", kind: "maxLinesPerFile", params: { maxLines: 10 } },
      "no-es-objeto",
    ]);
    expect(rules).toHaveLength(1);
    expect(rules?.[0]?.params?.maxLines).toBe(250);
  });

  test("ante ids repetidos manda la última y clampea el máximo", () => {
    const rules = parseScopeUserRules([
      { id: "lines", kind: "maxLinesPerFile", params: { maxLines: 10 } },
      { id: "lines", kind: "maxLinesPerFile", params: { maxLines: 9_999_999 } },
    ]);
    expect(rules).toHaveLength(1);
    expect(rules?.[0]?.params?.maxLines).toBe(MAX_LINES_MAX);
  });

  test("sin lista válida devuelve undefined", () => {
    expect(parseScopeUserRules(undefined)).toBeUndefined();
    expect(parseScopeUserRules([])).toBeUndefined();
    expect(parseScopeUserRules([{ id: "x", kind: "nope" }])).toBeUndefined();
  });
});

describe("tightenMaxLines", () => {
  test("nunca afloja lo heredado", () => {
    expect(tightenMaxLines(500, 2000)).toBe(500);
    expect(tightenMaxLines(500, 300)).toBe(300);
    expect(tightenMaxLines(undefined, 300)).toBe(300);
    expect(tightenMaxLines(500, 0)).toBe(1);
  });
});

describe("parseOptionalVaultRules con customRules", () => {
  test("conserva las reglas personalizadas junto a título/acceso", () => {
    const parsed = parseOptionalVaultRules({
      title: "Zona",
      customRules: [{ id: "lines", kind: "maxLinesPerFile", params: { maxLines: 42 } }],
    });
    expect(parsed?.title).toBe("Zona");
    expect(parsed?.customRules?.[0]?.params?.maxLines).toBe(42);
  });
});
