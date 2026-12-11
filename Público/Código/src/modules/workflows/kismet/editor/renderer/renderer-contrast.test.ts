import { describe, expect, test } from "bun:test";
import { en } from "../../../../../core/i18n/en";
import { es } from "../../../../../core/i18n/es";
import {
  compositeOver,
  contrastRatio,
  headerSubtitleAlpha,
  headerSubtitleRgb,
} from "./renderer-contrast";

const PASTEL: [number, number, number] = [0.93, 0.88, 0.96];
const DARK_HEADER: [number, number, number] = [0.32, 0.24, 0.42];
const OLD_WHITE: [number, number, number] = [240 / 255, 240 / 255, 240 / 255];

describe("subtítulo de cabecera (P224)", () => {
  test("en tema claro el texto oscuro cumple AA sobre pastel; el blanco anterior no", () => {
    const next = compositeOver(headerSubtitleRgb(true), headerSubtitleAlpha(true), PASTEL);
    const previous = compositeOver(OLD_WHITE, 0.78, PASTEL);
    expect(contrastRatio(next, PASTEL)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(previous, PASTEL)).toBeLessThan(4.5);
  });

  test("en tema oscuro el subtítulo sigue siendo claro sobre la cabecera", () => {
    const ink = compositeOver(headerSubtitleRgb(false), headerSubtitleAlpha(false), DARK_HEADER);
    expect(contrastRatio(ink, DARK_HEADER)).toBeGreaterThanOrEqual(4.5);
    expect(headerSubtitleRgb(false)[0]).toBeGreaterThan(0.9);
  });
});

describe("claves del editor (P224)", () => {
  test("wf.editor.webgl pasa a Canvas 2D y desaparece webglUsingCanvas", () => {
    expect("wf.editor.webgl" in en).toBe(false);
    expect("wf.editor.webglUsingCanvas" in en).toBe(false);
    expect("wf.editor.webglUsingCanvas" in es).toBe(false);
    expect(en["wf.editor.canvasFailed"]).toMatch(/Canvas 2D/);
    expect(es["wf.editor.canvasFailed"]).toMatch(/Canvas 2D/);
    expect(en["wf.editor.canvas"]).toBe("Workflow graph");
  });
});
