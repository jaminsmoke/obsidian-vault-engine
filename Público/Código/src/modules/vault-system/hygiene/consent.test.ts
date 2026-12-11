import { describe, expect, test } from "bun:test";
import { hygieneAllowed, normalizeHygieneConsent } from "./consent";

describe("consentimiento de higiene (P191)", () => {
  test("sin decisión se pregunta", () => {
    expect(normalizeHygieneConsent(undefined)).toBe("ask");
    expect(normalizeHygieneConsent(null)).toBe("ask");
    expect(normalizeHygieneConsent("otra-cosa")).toBe("ask");
  });

  test("conserva concedido y rechazado", () => {
    expect(normalizeHygieneConsent("granted")).toBe("granted");
    expect(normalizeHygieneConsent("denied")).toBe("denied");
  });

  test("solo escribe con permiso explícito", () => {
    expect(hygieneAllowed("granted")).toBe(true);
    expect(hygieneAllowed("denied")).toBe(false);
    expect(hygieneAllowed("ask")).toBe(false);
    expect(hygieneAllowed(undefined)).toBe(false);
  });
});
