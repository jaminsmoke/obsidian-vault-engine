import { describe, expect, test } from "bun:test";
import { DATA_INPUT, dataOutputKey, dataPins, isPureNode } from "./node-pins";

const keys = (pins: ReturnType<typeof dataPins>) => pins.map((pin) => `${pin.direction}:${pin.key}@${pin.row}:${pin.type.name}`);

describe("pines de datos de cada nodo (P256)", () => {
  test("el evento solo tiene salida; el resto, entrada y salida de dato", () => {
    expect(keys(dataPins({ type: "event", event: "manual", id: "e" }))).toEqual(["output:data-next@1:Any"]);
    expect(keys(dataPins({ type: "tool", id: "t", tool: "X", args: {} }))).toEqual([
      "input:data-in@1:Any", "input:account@2:Account", "output:success@2:Boolean", "output:result@3:Object", "output:data-next@1:Any",
    ]);
  });

  test("print no tiene salida y las listas se tipan como Array", () => {
    expect(keys(dataPins({ type: "print", id: "p", format: "auto", columns: [] }, { listInput: true }))).toEqual(["input:data-in@1:Array"]);
    expect(keys(dataPins({ type: "for", id: "f" }, { listOutput: true }))).toEqual(["input:data-in@1:Any", "output:data-next@1:Array"]);
  });

  test("if separa sus dos salidas y expone el umbral salvo con exists", () => {
    expect(keys(dataPins({ type: "if", id: "i", op: "gt", value: 2 }))).toEqual([
      "input:data-in@1:Any", "output:data-true@1:Any", "output:data-false@3:Any", "input:condition@2:Boolean", "input:threshold@3:Number",
    ]);
    expect(keys(dataPins({ type: "if", id: "i", op: "exists" }))).not.toContain("input:threshold@3:Number");
  });

  test("las salidas de dato se asocian a su puerto de flujo", () => {
    expect(DATA_INPUT).toBe("data-in");
    expect(dataOutputKey("false")).toBe("data-false");
    const [, yes, no] = dataPins({ type: "if", id: "i", op: "exists" });
    expect([yes?.port, no?.port]).toEqual(["true", "false"]);
    expect(isPureNode({ type: "tool", id: "t", tool: "X", args: {} })).toBe(false);
  });
});
