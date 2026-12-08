import { describe, expect, test } from "bun:test";
import { checkKeyShape } from "../src/lib/key-shape";

describe("checkKeyShape", () => {
  test("rechaza vacío, espacios internos y claves truncadas", () => {
    expect(checkKeyShape("   ", "project").ok).toBe(false);
    expect(checkKeyShape("ak_123 456", "project").ok).toBe(false);
    expect(checkKeyShape("ak_1234", "project").ok).toBe(false);
  });

  test("acepta una project key con el prefijo esperado", () => {
    expect(checkKeyShape("ak_1234567890abcdef", "project")).toEqual({ ok: true });
  });

  test("avisa de una user key enviada como project key", () => {
    const check = checkKeyShape("uak_1234567890abcdef", "project");
    expect(check.ok).toBe(true);
    expect(check.aviso).toMatch(/user API key/);
  });

  test("avisa de un prefijo desconocido pero deja probarla", () => {
    const check = checkKeyShape("sk_1234567890abcdef", "project");
    expect(check.ok).toBe(true);
    expect(check.aviso).toMatch(/ak_/);
  });

  test("recorta espacios alrededor antes de validar", () => {
    expect(checkKeyShape("  ak_1234567890abcdef  ", "project")).toEqual({ ok: true });
  });
});
