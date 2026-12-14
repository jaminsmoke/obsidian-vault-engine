import { describe, expect, test } from "bun:test";
import {
  classifyScopeProbeError,
  scopeBadges,
  scopeFromProbeSteps,
} from "./scope-probe";

function httpError(status: number): Error {
  return Object.assign(new Error(`HTTP ${status}`), { status });
}

describe("classifyScopeProbeError (P221)", () => {
  test("solo un 403 es denegación de permiso", () => {
    expect(classifyScopeProbeError(httpError(403))).toBe("denied");
  });

  test("429, 5xx y un fallo sin código (red) no degradan", () => {
    expect(classifyScopeProbeError(httpError(429))).toBe("transient");
    expect(classifyScopeProbeError(httpError(500))).toBe("transient");
    expect(classifyScopeProbeError(httpError(503))).toBe("transient");
    expect(classifyScopeProbeError(new Error("network down"))).toBe("transient");
  });
});

describe("scopeFromProbeSteps (P221)", () => {
  test("200 en sesión y ejecución es execute", () => {
    expect(scopeFromProbeSteps("ok", "ok")).toEqual({ determined: true, scope: "execute" });
  });

  test("403 de sesión es readonly; 403 de ejecución con sesión es session", () => {
    expect(scopeFromProbeSteps("denied", "denied")).toEqual({ determined: true, scope: "readonly" });
    expect(scopeFromProbeSteps("ok", "denied")).toEqual({ determined: true, scope: "session" });
  });

  test("un transitorio en cualquier paso no concluye", () => {
    expect(scopeFromProbeSteps("transient", "ok")).toEqual({ determined: false });
    expect(scopeFromProbeSteps("ok", "transient")).toEqual({ determined: false });
    expect(scopeFromProbeSteps("transient", "transient")).toEqual({ determined: false });
  });
});

describe("scopeBadges (P221)", () => {
  test("muestra el alcance guardado y la sonda inconclusa a la vez", () => {
    expect(scopeBadges("execute", { determined: false })).toEqual([
      { kind: "scope", scope: "execute" },
      { kind: "undetermined" },
    ]);
    expect(scopeBadges(undefined, { determined: false })).toEqual([{ kind: "undetermined" }]);
    expect(scopeBadges("readonly", { determined: true })).toEqual([{ kind: "scope", scope: "readonly" }]);
    expect(scopeBadges(undefined, null)).toEqual([]);
  });
});
