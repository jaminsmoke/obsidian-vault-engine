import { describe, expect, test } from "bun:test";
import { allowsAutomaticTrigger, allowsFileOpen, allowsPageOpen, assertExplicitTemplateRun } from "./trigger-policy";

const trusted = "Público/Lógica/Piloto";
const target = `${trusted}/Flujo.workflow`;
const settings = {
  modoSeguro: true,
  carpetasConfiables: [trusted],
  permitirConfirmFalse: false,
  dominiosImagenPermitidos: [],
};
const opening = { path: `${trusted}/Panel.workpage`, isCurrent: () => true };

describe("page-open policy", () => {
  test("requires a live work page even with safe mode off", () => {
    expect(allowsPageOpen(undefined, target, { ...settings, modoSeguro: false })).toBe(false);
    expect(allowsPageOpen({ ...opening, isCurrent: () => false }, target, settings)).toBe(false);
  });

  test("trusts both the source page and the workflow under safe mode", () => {
    expect(allowsPageOpen(opening, target, settings)).toBe(true);
    expect(allowsPageOpen({ ...opening, path: "Descargas/Panel.workpage" }, target, settings)).toBe(false);
    expect(allowsPageOpen(opening, "Descargas/Flujo.workflow", settings)).toBe(false);
  });

  test("requires an explicit run before invoking Templater", () => {
    expect(() => assertExplicitTemplateRun(opening)).toThrow();
    expect(() => assertExplicitTemplateRun(undefined)).not.toThrow();
    expect(() => assertExplicitTemplateRun(undefined, "file-open")).toThrow();
    expect(() => assertExplicitTemplateRun(undefined, "manual")).not.toThrow();
    for (const kind of ["file-modify", "interval", "schedule"] as const) {
      expect(() => assertExplicitTemplateRun(undefined, kind)).toThrow();
    }
  });
});

describe("file-open policy (P155)", () => {
  test("exige nota y workflow confiables", () => {
    expect(allowsFileOpen(`${trusted}/Nota.md`, target, settings)).toBe(true);
    expect(allowsFileOpen("Descargas/Nota.md", target, settings)).toBe(false);
    expect(allowsFileOpen(`${trusted}/Nota.md`, "Descargas/Flujo.workflow", settings)).toBe(false);
  });
});

describe("disparos automáticos (P244)", () => {
  test("el disparo debe coincidir con el tipo de evento", () => {
    expect(allowsAutomaticTrigger("interval", "manual", undefined, target, settings)).toBe(false);
    expect(allowsAutomaticTrigger("file-modify", "file-open", `${trusted}/Nota.md`, target, settings)).toBe(false);
  });

  test("file-modify exige nota y workflow confiables", () => {
    expect(allowsAutomaticTrigger("file-modify", "file-modify", `${trusted}/Nota.md`, target, settings)).toBe(true);
    expect(allowsAutomaticTrigger("file-modify", "file-modify", "Descargas/Nota.md", target, settings)).toBe(false);
    expect(allowsAutomaticTrigger("file-modify", "file-modify", undefined, target, settings)).toBe(false);
  });

  test("interval y schedule exigen workflow confiable", () => {
    expect(allowsAutomaticTrigger("interval", "interval", undefined, target, settings)).toBe(true);
    expect(allowsAutomaticTrigger("schedule", "schedule", undefined, "Descargas/Flujo.workflow", settings)).toBe(false);
  });
});
