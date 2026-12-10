import { describe, expect, test } from "bun:test";
import type { ComposioExecutionResult } from "../client";
import { withLocale } from "../../../../core/i18n";
import {
  executionErrorMessage,
  executionPayload,
  isExecutionFailed,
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
