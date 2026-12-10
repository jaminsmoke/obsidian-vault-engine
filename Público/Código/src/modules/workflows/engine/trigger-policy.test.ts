import { describe, expect, test } from "bun:test";
import { allowsFileOpen, allowsPageOpen, assertExplicitTemplateRun } from "./trigger-policy";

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
  });
});

describe("file-open policy (P155)", () => {
  test("exige nota y workflow confiables", () => {
    expect(allowsFileOpen(`${trusted}/Nota.md`, target, settings)).toBe(true);
    expect(allowsFileOpen("Descargas/Nota.md", target, settings)).toBe(false);
    expect(allowsFileOpen(`${trusted}/Nota.md`, "Descargas/Flujo.workflow", settings)).toBe(false);
  });
});
