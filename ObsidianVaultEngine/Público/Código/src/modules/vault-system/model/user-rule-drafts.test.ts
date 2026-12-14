import { describe, expect, test } from "bun:test";
import {
  NUMERIC_RULE_LIMITS,
  addOwnOverride,
  limitWithinAncestor,
  parseTightenValue,
  patchOwnRule,
  patchOwnRuleParams,
  removeOwnRule,
} from "./user-rule-drafts";
import type { ScopeUserRule } from "./types";

const rules: ScopeUserRule[] = [
  { id: "lines", kind: "maxLinesPerFile", params: { maxLines: 800 } },
  { id: "lint", kind: "lintClean", params: { script: "lint", maxWarnings: 5 } },
];

const lines = NUMERIC_RULE_LIMITS.maxLinesPerFile!;
const warnings = NUMERIC_RULE_LIMITS.lintClean!;

describe("user-rule-drafts", () => {
  test("patchOwnRule cambia solo la instancia indicada y no muta el borrador", () => {
    const next = patchOwnRule(rules, "lint", { enabled: false, locked: true });
    expect(next[1]).toEqual({ ...rules[1], enabled: false, locked: true });
    expect(next[0]).toBe(rules[0]);
    expect(rules[1].enabled).toBeUndefined();
  });

  test("patchOwnRuleParams fusiona parámetros sin perder los demás", () => {
    const next = patchOwnRuleParams(rules, "lint", { maxWarnings: 2 });
    expect(next[1].params).toEqual({ script: "lint", maxWarnings: 2 });
  });

  test("removeOwnRule y addOwnOverride devuelven copias nuevas", () => {
    expect(removeOwnRule(rules, "lines").map((rule) => rule.id)).toEqual(["lint"]);
    const added = addOwnOverride(rules, { id: "md", kind: "markdownClean", enabled: false });
    expect(added).toHaveLength(3);
    expect(rules).toHaveLength(2);
  });

  test("limitWithinAncestor recorta al rango y nunca afloja lo heredado", () => {
    expect(limitWithinAncestor(lines, 500, 900)).toBe(500);
    expect(limitWithinAncestor(lines, undefined, 0)).toBe(1);
    expect(limitWithinAncestor(warnings, 3, -4)).toBe(0);
    expect(limitWithinAncestor(warnings, undefined, 7.9)).toBe(7);
  });

  test("parseTightenValue exige entero válido, mínimo del tipo y estrechar", () => {
    expect(parseTightenValue("", lines, 500)).toBeUndefined();
    expect(parseTightenValue("0", lines, 500)).toBeUndefined();
    expect(parseTightenValue("500", lines, 500)).toBeUndefined();
    expect(parseTightenValue("499", lines, 500)).toBe(499);
    expect(parseTightenValue("0", warnings, 3)).toBe(0);
    expect(parseTightenValue("12", warnings, undefined)).toBe(12);
  });
});
