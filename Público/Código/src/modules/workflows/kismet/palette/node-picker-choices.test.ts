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

  test("Evento se ofrece por subtipo, buscable y ya configurado (P244)", () => {
    const events = buildFamilyTypeChoices("event");
    expect(events.map((c) => c.event)).toEqual([
      "manual", "page-open", "file-open", "file-modify", "interval", "schedule", "custom",
    ]);
    expect(events.every((c) => c.definition?.type === "event")).toBe(true);
    const hits = filterFirstStepChoices(buildFirstStepChoices(), "schedule");
    expect(hits.some((c) => c.event === "schedule")).toBe(true);
    const interval = filterFirstStepChoices(buildFirstStepChoices(), "interval");
    expect(interval.some((c) => c.event === "interval")).toBe(true);
  });
});
