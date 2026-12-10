import { describe, expect, test } from "bun:test";
import {
  buildFamilyTypeChoices,
  buildFirstStepChoices,
  filterFirstStepChoices,
} from "./node-picker-choices";

describe("node-picker choices (P116)", () => {
  test("el primer paso incluye las cinco familias y todos los tipos", () => {
    const choices = buildFirstStepChoices();
    const families = choices.filter((c) => c.kind === "family").map((c) => c.family);
    const types = choices.filter((c) => c.kind === "type");
    for (const family of ["call", "control", "event", "output", "variable"] as const) {
      expect(families).toContain(family);
    }
    expect(types.length).toBeGreaterThanOrEqual(8);
    expect(types.every((c) => c.definition)).toBe(true);
  });

  test("la búsqueda global encuentra un tipo por nombre sin elegir familia", () => {
    const choices = buildFirstStepChoices();
    const hits = filterFirstStepChoices(choices, "dataview");
    expect(hits.some((c) => c.kind === "type" && c.definition?.type === "dataview")).toBe(true);
  });

  test("la búsqueda global encuentra por familia o resumen", () => {
    const choices = buildFirstStepChoices();
    const byFamily = filterFirstStepChoices(choices, "control");
    expect(byFamily.some((c) => c.kind === "type" && c.family === "control")).toBe(true);
  });

  test("el segundo paso solo lista tipos de esa familia", () => {
    const callTypes = buildFamilyTypeChoices("call");
    expect(callTypes.every((c) => c.family === "call" && c.kind === "type")).toBe(true);
    const types = callTypes.map((c) => c.definition?.type);
    for (const type of ["call", "dataview", "templater", "tool"] as const) {
      expect(types).toContain(type);
    }
  });
});
