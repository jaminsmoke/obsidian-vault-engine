import { describe, expect, test } from "bun:test";
import { withLocale } from "../src/i18n";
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
    withLocale("es", () => {
      expect(explainComposioError(withStatus(401))).toMatch(/nueva/);
    });
  });

  test("403 habla de permisos", () => {
    withLocale("es", () => {
      expect(explainComposioError(withStatus(403))).toMatch(/permiso/);
    });
  });

  test("403 nombra el área si el cuerpo la incluye", () => {
    const error = Object.assign(
      new Error("Forbidden: missing Session tool execution for this key"),
      { status: 403 },
    );
    withLocale("es", () => {
      expect(explainComposioError(error)).toContain("Session tool execution");
    });
  });

  test("429 pide esperar", () => {
    withLocale("es", () => {
      expect(explainComposioError(withStatus(429))).toMatch(/espera|limita/i);
    });
  });

  test("5xx lo trata como error temporal", () => {
    withLocale("es", () => {
      expect(explainComposioError(withStatus(503))).toMatch(/temporal/);
    });
  });

  test("un fallo sin código se trata como error de red", () => {
    withLocale("es", () => {
      expect(explainComposioError(new Error("fetch failed"))).toMatch(/conectar/);
    });
  });

  test("400 de toolkit bloqueado nombra el toolkit", () => {
    const error = Object.assign(
      new Error("[Session Restriction] Toolkit 'gmail' is not allowed for this session."),
      { status: 400 },
    );
    withLocale("es", () => {
      expect(explainComposioError(error)).toContain("gmail");
      expect(explainComposioError(error)).toMatch(/Toolkits permitidos/);
    });
  });

  test("400 de tag bloqueado remite a la escritura", () => {
    const error = Object.assign(
      new Error("[Session Restriction] Tool 'X' is blocked for this session (disabled tags: destructiveHint)."),
      { status: 400 },
    );
    withLocale("es", () => {
      expect(explainComposioError(error)).toMatch(/escritura/);
    });
  });

  test("otros códigos conservan el detalle", () => {
    withLocale("es", () => {
      expect(explainComposioError(withStatus(418))).toContain("418");
      expect(explainComposioError(withStatus(418))).toContain("detalle del servidor");
    });
  });

  test("en inglés usa el catálogo en", () => {
    withLocale("en", () => {
      expect(explainComposioError(withStatus(401))).toMatch(/invalid or was rotated/);
      expect(explainComposioError(withStatus(429))).toMatch(/rate-limiting/);
      expect(explainComposioError(new Error("fetch failed"))).toMatch(/Could not reach/);
    });
  });
});
