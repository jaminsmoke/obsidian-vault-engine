import { describe, expect, test } from "bun:test";
import { withLocale } from "../../i18n";
import { formatScalar } from "./format";

describe("formatScalar", () => {
  test("texto con prefijo y sufijo", () => {
    expect(formatScalar("hola", { prefix: "[", suffix: "]" })).toBe("[hola]");
  });

  test("número respeta decimales y locale", () => {
    expect(formatScalar(1234.567, { format: "number", locale: "en-US" })).toBe(
      "1,234.57",
    );
    expect(
      formatScalar(1234.567, { format: "number", locale: "en-US", decimals: 0 }),
    ).toBe("1,235");
  });

  test("número inválido deja el texto original", () => {
    expect(formatScalar("no es número", { format: "number" })).toBe("no es número");
  });

  test("fecha válida se formatea", () => {
    const value = formatScalar("2026-12-08", { format: "date", locale: "en-US" });
    expect(value).toContain("2026");
    expect(value).not.toBe("2026-12-08");
  });

  test("fecha y hora se formatean juntas", () => {
    const value = formatScalar("2026-12-08T12:00:00Z", {
      format: "datetime",
      locale: "en-US",
    });
    expect(value).toContain("2026");
    expect(value).toMatch(/\d{1,2}:\d{2}/);
  });

  test("fecha inválida deja el texto original", () => {
    expect(formatScalar("sin fecha", { format: "date" })).toBe("sin fecha");
  });

  test("fecha relativa usa now y el locale", () => {
    const target = Date.parse("2026-12-08T12:00:00Z");
    const value = formatScalar("2026-12-08T12:00:00Z", {
      format: "relative",
      locale: "es-ES",
      now: target + 3 * 86400 * 1000,
    });
    expect(value).toBe("hace 3 días");
  });

  test("fecha relativa inválida deja el texto original", () => {
    expect(formatScalar("ayer", { format: "relative" })).toBe("ayer");
  });

  test("booleano se traduce según el locale", () => {
    withLocale("es", () => {
      expect(formatScalar(true, { format: "boolean" })).toBe("Sí");
      expect(formatScalar(false, { format: "boolean" })).toBe("No");
    });
    withLocale("en", () => {
      expect(formatScalar(true, { format: "boolean" })).toBe("Yes");
    });
  });

  test("short recorta a siete caracteres", () => {
    expect(formatScalar("abcdefghij", { format: "short" })).toBe("abcdefg");
  });

  test("line se queda con la primera línea", () => {
    expect(formatScalar("primera\nsegunda", { format: "line" })).toBe("primera");
  });

  test("null y undefined se muestran vacíos", () => {
    expect(formatScalar(null)).toBe("");
    expect(formatScalar(undefined, { prefix: "x" })).toBe("x");
  });
});
