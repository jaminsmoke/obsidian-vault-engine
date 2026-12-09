import { describe, expect, test } from "bun:test";
import { prettyJson } from "./json";

describe("prettyJson", () => {
  test("formatea objetos con dos espacios", () => {
    expect(prettyJson({ a: 1 })).toBe('{\n  "a": 1\n}');
  });

  test("undefined se convierte en texto", () => {
    expect(prettyJson(undefined)).toBe("undefined");
  });

  test("un objeto circular cae a String", () => {
    const value: Record<string, unknown> = {};
    value.self = value;
    expect(prettyJson(value)).toBe("[object Object]");
  });

  test("un BigInt cae a String", () => {
    expect(prettyJson(BigInt(1))).toBe("1");
  });
});
