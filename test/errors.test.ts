import { describe, expect, test } from "bun:test";
import { explainComposioError, httpStatus } from "../src/lib/errors";

const withStatus = (status: number): Error =>
  Object.assign(new Error("detalle del servidor"), { status });

describe("httpStatus", () => {
  test("lee el código de un error con status", () => {
    expect(httpStatus(withStatus(401))).toBe(401);
  });

  test("devuelve undefined sin status o con un valor que no es número", () => {
    expect(httpStatus(new Error("sin estado"))).toBeUndefined();
    expect(httpStatus({ status: "401" })).toBeUndefined();
    expect(httpStatus(null)).toBeUndefined();
    expect(httpStatus("texto")).toBeUndefined();
  });
});

describe("explainComposioError", () => {
  test("401 pide una clave nueva", () => {
    expect(explainComposioError(withStatus(401))).toMatch(/nueva/);
  });

  test("403 habla de permisos", () => {
    expect(explainComposioError(withStatus(403))).toMatch(/permiso/);
  });

  test("429 pide esperar", () => {
    expect(explainComposioError(withStatus(429))).toMatch(/espera|limita/i);
  });

  test("5xx lo trata como error temporal", () => {
    expect(explainComposioError(withStatus(503))).toMatch(/temporal/);
  });

  test("un fallo sin código se trata como error de red", () => {
    expect(explainComposioError(new Error("fetch failed"))).toMatch(/conectar/);
  });

  test("otros códigos conservan el detalle", () => {
    expect(explainComposioError(withStatus(418))).toContain("418");
    expect(explainComposioError(withStatus(418))).toContain("detalle del servidor");
  });
});
