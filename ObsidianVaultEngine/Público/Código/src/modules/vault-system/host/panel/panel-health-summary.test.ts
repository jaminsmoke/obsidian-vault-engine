import { describe, expect, test } from "bun:test";
import { healthSummary } from "./panel-health-summary";

describe("resumen de Salud (P237)", () => {
  test("cuenta correctas sobre aplicables e ignora las «no aplica»", () => {
    expect(healthSummary([{ ok: true }, { ok: false }, { ok: null }, { ok: true }])).toEqual({
      ok: 2,
      total: 3,
    });
  });

  test("sin comprobaciones aplicables queda 0 de 0", () => {
    expect(healthSummary([{ ok: null }])).toEqual({ ok: 0, total: 0 });
    expect(healthSummary([])).toEqual({ ok: 0, total: 0 });
  });
});
