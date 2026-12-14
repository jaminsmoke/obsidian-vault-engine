import { describe, expect, test } from "bun:test";
import type { ComposioExecutionResult } from "../client";
import { withLocale } from "../../../../core/i18n";
import {
  executionErrorMessage,
  executionPayload,
  isExecutionFailed,
  isInvalidKeyError,
} from "./execution";

describe("isExecutionFailed", () => {
  test("result_type failed o blocked siempre falla", () => {
    expect(isExecutionFailed({ result_type: "failed" })).toBe(true);
    expect(isExecutionFailed({ result_type: "blocked" })).toBe(true);
  });

  test("acepta el alias resultType", () => {
    expect(isExecutionFailed({ resultType: "failed" })).toBe(true);
    expect(isExecutionFailed({ resultType: "blocked" })).toBe(true);
  });

  test("un error sin result_type completed se considera fallo", () => {
    expect(isExecutionFailed({ error: "sin permiso" })).toBe(true);
  });

  test("completed con error no se trata como fallo", () => {
    expect(isExecutionFailed({ result_type: "completed", error: "aviso" })).toBe(false);
  });

  test("un HTTP 400 o superior dentro de data se considera fallo", () => {
    expect(isExecutionFailed({ data: { status: 400 } })).toBe(true);
    expect(isExecutionFailed({ data: { status: 503 } })).toBe(true);
  });

  test("un status inferior a 400 o no numérico no falla", () => {
    expect(isExecutionFailed({ data: { status: 399 } })).toBe(false);
    expect(isExecutionFailed({ data: { status: "400" } })).toBe(false);
    expect(isExecutionFailed({ data: null })).toBe(false);
  });
});

describe("isInvalidKeyError (P180)", () => {
  test("reconoce las variantes del servidor", () => {
    expect(isInvalidKeyError("Invalid API key")).toBe(true);
    expect(isInvalidKeyError("The API key is invalid")).toBe(true);
    expect(isInvalidKeyError("key invalid or was rotated")).toBe(true);
  });

  test("un fallo de red o de cuenta no se confunde con la clave", () => {
    expect(isInvalidKeyError("fetch failed")).toBe(false);
    expect(isInvalidKeyError("No connected account found")).toBe(false);
  });
});

describe("executionErrorMessage", () => {
  test("prioriza error sobre message y data.message", () => {
    const result: ComposioExecutionResult = {
      error: "error directo",
      message: "mensaje",
      data: { message: "mensaje de data" },
    };
    expect(executionErrorMessage(result)).toBe("error directo");
  });

  test("usa message si no hay error", () => {
    expect(executionErrorMessage({ message: "mensaje" })).toBe("mensaje");
  });

  test("ignora message vacío y usa data.message", () => {
    expect(
      executionErrorMessage({ message: "   ", data: { message: "desde data" } }),
    ).toBe("desde data");
  });

  test("traduce una clave inválida y conserva el detalle (P169)", () => {
    withLocale("es", () => {
      const message = executionErrorMessage({ error: "Invalid API key" });
      expect(message).toContain("no es válida");
      expect(message).toContain("Invalid API key");
    });
    withLocale("en", () => {
      const message = executionErrorMessage({ error: "Invalid API key" });
      expect(message).toContain("invalid");
      expect(message).toContain("Detail: Invalid API key");
    });
  });

  test("traduce la cuenta no conectada (P169)", () => {
    withLocale("es", () => {
      expect(executionErrorMessage({ message: "No connected account found" })).toContain(
        "cuenta conectada",
      );
    });
  });

  test("con locale español usa el texto de respaldo", () => {
    withLocale("es", () => {
      expect(executionErrorMessage({ data: { message: " " } })).toBe(
        "La tool devolvió un error.",
      );
    });
  });
});

describe("executionPayload", () => {
  test("devuelve data cuando existe", () => {
    expect(executionPayload({ data: { id: "a" } })).toEqual({ id: "a" });
  });

  test("si falta data devuelve el sobre completo", () => {
    const legacy = { ok: true } as unknown as { data?: unknown };
    expect(executionPayload(legacy)).toBe(legacy);
  });

  test("data null también cae al sobre completo", () => {
    const result = { data: null, ok: true };
    expect(executionPayload(result)).toBe(result);
  });
});
