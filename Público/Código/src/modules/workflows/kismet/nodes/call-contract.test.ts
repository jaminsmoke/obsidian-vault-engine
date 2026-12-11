import { describe, expect, test } from "bun:test";
import {
  formatInputSpec,
  returnOutputsFromNodes,
  validateCallContract,
  type CallContract,
} from "./call-contract";

const okContract = (): CallContract => ({
  status: "ok",
  workflow: "demo.flujo",
  path: "Público/Lógica/demo.workflow",
  event: "inicio",
  inputs: {
    dias: { type: "number", default: 60 },
    etiqueta: { type: "text", default: "x" },
  },
  outputs: ["repositorios", "final"],
  unnamedReturns: 0,
});

describe("call-contract (P114)", () => {
  test("rechaza claves de with y output no declaradas", () => {
    const issues = validateCallContract(okContract(), ["dias", "extra"], "nope");
    expect(issues.unknownWith).toEqual(["extra"]);
    expect(issues.unknownOutput).toBe("nope");
  });

  test("output vacío y with declarado pasan", () => {
    const issues = validateCallContract(okContract(), ["dias"], undefined);
    expect(issues.unknownWith).toEqual([]);
    expect(issues.unknownOutput).toBeUndefined();
  });

  test("sin contrato ok no bloquea with/output", () => {
    const issues = validateCallContract(
      { ...okContract(), status: "missing" },
      ["fantasma"],
      "x",
    );
    expect(issues.unknownWith).toEqual([]);
    expect(issues.unknownOutput).toBeUndefined();
  });

  test("extrae returns nombrados y cuenta los sin name", () => {
    const result = returnOutputsFromNodes([
      { type: "return", name: "repositorios" },
      { type: "return", name: "  " },
      { type: "return" },
      { type: "tool" },
    ]);
    expect(result.outputs).toEqual(["repositorios"]);
    expect(result.unnamedReturns).toBe(2);
  });

  test("formatInputSpec resume tipo y default", () => {
    expect(formatInputSpec({ type: "number", default: 60, min: 1 })).toContain("number");
    expect(formatInputSpec({ type: "number", default: 60, min: 1 })).toContain("60");
  });
});
