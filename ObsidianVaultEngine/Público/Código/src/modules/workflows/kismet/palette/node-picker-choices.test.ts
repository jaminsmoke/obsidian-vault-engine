import { describe, expect, test } from "bun:test";
import {
  buildFamilyTypeChoices,
  buildFirstStepChoices,
  filterFirstStepChoices,
} from "./node-picker-choices";
import { dataOpList } from "../nodes/families/data/ops";
import { vaultOpList } from "../nodes/families/vault/ops";

describe("node-picker choices (P116)", () => {
  test("el primer paso incluye las cinco familias y todos los tipos", () => {
    const choices = buildFirstStepChoices();
    const families = choices.filter((c) => c.kind === "family").map((c) => c.family);
    const types = choices.filter((c) => c.kind === "type");
    for (const family of ["composio", "dataview", "templater", "control", "event", "output", "variable", "data", "vault"] as const) {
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
    const composio = buildFamilyTypeChoices("composio");
    expect(composio.every((c) => c.family === "composio" && c.kind === "type")).toBe(true);
    expect(composio.map((c) => c.definition?.type)).toEqual(["tool", "account"]);
    expect(buildFamilyTypeChoices("dataview").map((c) => c.definition?.type)).toEqual(["dataview"]);
    expect(buildFamilyTypeChoices("templater").map((c) => c.definition?.type)).toEqual(["templater"]);
  });

  test("Evento se ofrece por subtipo, buscable y ya configurado (P244)", () => {
    const events = buildFamilyTypeChoices("event");
    expect(events.map((c) => c.event)).toEqual([
      "manual", "page-open", "file-open", "file-modify", "interval", "schedule", "custom", "command",
    ]);
    expect(events.every((c) => c.definition?.type === "event")).toBe(true);
    const hits = filterFirstStepChoices(buildFirstStepChoices(), "schedule");
    expect(hits.some((c) => c.event === "schedule")).toBe(true);
    const interval = filterFirstStepChoices(buildFirstStepChoices(), "interval");
    expect(interval.some((c) => c.event === "interval")).toBe(true);
  });

  test("Datos se ofrece por operación, buscable y con su grupo (P258)", () => {
    const data = buildFamilyTypeChoices("data");
    expect(data.map((c) => c.data)).toEqual(dataOpList);
    expect(data.every((c) => c.definition?.type === "data" && c.kind === "type")).toBe(true);
    expect(new Set(data.map((c) => c.title)).size).toBe(data.length);
    const hits = filterFirstStepChoices(buildFirstStepChoices(), "json");
    expect(hits.some((c) => c.data === "parse-json")).toBe(true);
    expect(hits.some((c) => c.data === "to-json")).toBe(true);
  });

  test("Vault se ofrece por operación, después del núcleo de datos (P261)", () => {
    const choices = buildFirstStepChoices();
    const families = choices.filter((choice) => choice.kind === "family").map((choice) => choice.family);
    const output = families.indexOf("output");
    expect(families.indexOf("composio")).toBeGreaterThan(output);
    expect(families.indexOf("dataview")).toBeGreaterThan(families.indexOf("composio"));
    expect(families.indexOf("templater")).toBeGreaterThan(families.indexOf("dataview"));
    const vault = buildFamilyTypeChoices("vault");
    expect(vault.filter((choice) => choice.vault).map((choice) => choice.vault)).toEqual(vaultOpList);
    expect(vault.some((choice) => choice.definition?.type === "call")).toBe(true);
    const hits = filterFirstStepChoices(choices, "file");
    expect(hits.some((choice) => choice.vault === "find-file")).toBe(true);
    expect(hits.some((choice) => choice.vault === "get-files")).toBe(true);
  });
});
