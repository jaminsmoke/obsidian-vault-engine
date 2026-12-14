import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { flowOutputs, hasFlowInput, labelForPort, MAX_FLOW_BRANCHES, portForLabel } from "../../flow-ports";
import { dataPins } from "../../node-pins";
import { formatPinType } from "../../pin-types";
import { parseWorkflowNode } from "../../parse";
import { nodeSummary } from "../../summary";
import type { WorkflowNode } from "../../types";
import { DEFAULT_DELAY_MS, delayMs, MAX_DELAY_MS } from "./parse";

const parse = (data: Record<string, unknown>) => parseWorkflowNode({ id: "n", ...data });
const ports = (node: WorkflowNode) => flowOutputs(node).map((output) => `${output.port}@${output.row}`);
const pins = (node: WorkflowNode) => dataPins(node).map((pin) => `${pin.direction}:${pin.key}@${pin.row}:${formatPinType(pin.type)}`);

describe("familia Control: lectura de nodos (P260)", () => {
  test("for sin modo sigue en lote; mode: each es el ForEach explícito con tipo de elemento", () => {
    expect(parse({ type: "for", path: "items" })).toEqual({ id: "n", label: undefined, type: "for", path: "items" });
    expect(parse({ type: "for", mode: "batch" })).toEqual({ id: "n", label: undefined, type: "for", path: undefined });
    expect(parse({ type: "for", mode: "each", element: "Number" })).toMatchObject({ mode: "each", element: { name: "Number" } });
    expect(parse({ type: "for", mode: "each", element: "Any" })).not.toHaveProperty("element");
    withLocale("es", () => {
      expect(() => parse({ type: "for", mode: "while" })).toThrow("modo de recorrido desconocido");
      expect(() => parse({ type: "for", mode: "each", element: "Nada" })).toThrow("tipo de elemento desconocido");
    });
  });

  test("Switch exige de 1 a 16 casos de texto o número, sin repetir", () => {
    expect(parse({ type: "switch", path: "estado", cases: ["a", 2] })).toMatchObject({ path: "estado", cases: ["a", 2] });
    withLocale("es", () => {
      expect(() => parse({ type: "switch", cases: [] })).toThrow(`entre 1 y ${MAX_FLOW_BRANCHES} casos`);
      expect(() => parse({ type: "switch" })).toThrow("casos");
      expect(() => parse({ type: "switch", cases: Array.from({ length: 17 }, (_, index) => index) })).toThrow("casos");
      expect(() => parse({ type: "switch", cases: ["a", "a"] })).toThrow("vacío o repetido: a");
      expect(() => parse({ type: "switch", cases: [1, "1"] })).toThrow("repetido: 1");
      expect(() => parse({ type: "switch", cases: [" "] })).toThrow("vacío o repetido");
      expect(() => parse({ type: "switch", cases: [true] })).toThrow("vacío o repetido");
    });
  });

  test("Sequence (2 a 16 salidas), Delay (ms con tope), Break, Continue y Try", () => {
    expect(parse({ type: "sequence" })).toMatchObject({ count: 2 });
    expect(parse({ type: "sequence", count: 5 })).toMatchObject({ count: 5 });
    expect(parse({ type: "delay" })).toMatchObject({ type: "delay", ms: undefined });
    expect(parse({ type: "delay", ms: MAX_DELAY_MS })).toMatchObject({ ms: MAX_DELAY_MS });
    for (const type of ["break", "continue", "try"]) expect(parse({ type })).toEqual({ id: "n", label: undefined, type } as WorkflowNode);
    expect(DEFAULT_DELAY_MS).toBe(1000);
    expect(delayMs(0, "x")).toBe(0);
    withLocale("es", () => {
      expect(() => parse({ type: "sequence", count: 1 })).toThrow("entre 2 y 16 salidas");
      expect(() => parse({ type: "sequence", count: 2.5 })).toThrow("salidas");
      expect(() => parse({ type: "delay", ms: MAX_DELAY_MS + 1 })).toThrow("entre 0 y 60000");
      expect(() => parse({ type: "delay", ms: 1.5 })).toThrow("número entero");
      expect(() => delayMs("100", "x")).toThrow("número entero");
    });
    withLocale("en", () => {
      expect(() => parse({ type: "delay", ms: -1 })).toThrow();
    });
  });
});

describe("salidas de flujo y etiquetas de las aristas (P260)", () => {
  test("cada nodo declara sus salidas en orden y fila", () => {
    expect(ports(parse({ type: "for" }))).toEqual(["next@0"]);
    expect(ports(parse({ type: "for", mode: "each" }))).toEqual(["body@0", "completed@3"]);
    expect(ports(parse({ type: "if", op: "exists" }))).toEqual(["true@0", "false@2"]);
    expect(ports(parse({ type: "switch", cases: ["a", "b"] }))).toEqual(["case-0@0", "case-1@1", "default@2"]);
    expect(ports(parse({ type: "sequence", count: 3 }))).toEqual(["then-0@0", "then-1@1", "then-2@2"]);
    expect(ports(parse({ type: "try" }))).toEqual(["try@0", "catch@1", "completed@3"]);
    expect(ports(parse({ type: "delay" }))).toEqual(["next@0"]);
    expect(ports(parse({ type: "break" }))).toEqual([]);
    expect(ports(parse({ type: "continue" }))).toEqual([]);
    expect(hasFlowInput(parse({ type: "break" }))).toBe(true);
    expect(hasFlowInput(parse({ type: "event", event: "manual" }))).toBe(false);
  });

  test("las etiquetas de salida se traducen (es/en)", () => {
    const loop = parse({ type: "for", mode: "each" });
    const guard = parse({ type: "try" });
    const steps = parse({ type: "sequence", count: 2 });
    const choice = parse({ type: "switch", cases: ["a"] });
    withLocale("es", () => {
      expect(flowOutputs(loop).map((output) => output.label)).toEqual(["Cuerpo", "Completado"]);
      expect(flowOutputs(guard).map((output) => output.label)).toEqual(["Intentar", "Error", "Completado"]);
      expect(flowOutputs(steps).map((output) => output.label)).toEqual(["Paso 1", "Paso 2"]);
      expect(flowOutputs(choice).map((output) => output.label)).toEqual(["a", "Otro"]);
    });
    withLocale("en", () => {
      expect(flowOutputs(loop).map((output) => output.label)).toEqual(["Body", "Completed"]);
      expect(flowOutputs(guard).map((output) => output.label)).toEqual(["Try", "Error", "Completed"]);
      expect(flowOutputs(steps).map((output) => output.label)).toEqual(["Step 1", "Step 2"]);
      expect(flowOutputs(choice).map((output) => output.label)).toEqual(["a", "Other"]);
    });
  });

  test("la etiqueta de una arista elige el puerto (clave, alias o caso) y se guarda como clave", () => {
    const loop = parse({ type: "for", mode: "each" });
    const choice = parse({ type: "switch", cases: ["abierto", 2] });
    const guard = parse({ type: "try" });
    expect(portForLabel(loop, "Cuerpo")).toBe("body");
    expect(portForLabel(loop, "done")).toBe("completed");
    expect(portForLabel(loop, "next")).toBeUndefined();
    expect(portForLabel(loop, undefined)).toBeUndefined();
    expect(portForLabel(choice, "Abierto")).toBe("case-0");
    expect(portForLabel(choice, "2")).toBe("case-1");
    expect(portForLabel(choice, "case-1")).toBe("case-1");
    expect(portForLabel(choice, "case-2")).toBeUndefined();
    expect(portForLabel(choice, "otro")).toBe("default");
    expect(portForLabel(guard, "error")).toBe("catch");
    expect(portForLabel(guard, "Intentar")).toBe("try");
    expect(portForLabel(parse({ type: "sequence", count: 2 }), "then-1")).toBe("then-1");
    expect(portForLabel(parse({ type: "delay" }), "lo que sea")).toBe("next");
    expect(portForLabel(parse({ type: "if", op: "exists" }), "yes")).toBe("true");
    expect(labelForPort(loop, "body")).toBe("body");
    expect(labelForPort(choice, "case-0")).toBe("case-0");
    expect(labelForPort(parse({ type: "if", op: "exists" }), "false")).toBe("No");
    expect(labelForPort(parse({ type: "delay" }), "next")).toBeUndefined();
  });
});

describe("pines de datos y resúmenes de la familia Control (P260)", () => {
  test("ForEach expone Lista, Elemento (tipado) e Índice; el lote mantiene sus pines", () => {
    expect(pins(parse({ type: "for", mode: "each", element: "String" }))).toEqual([
      "input:list@1:Array<String>", "output:item@1:String", "output:index@2:Number",
    ]);
    expect(pins(parse({ type: "for", mode: "each" }))).toEqual(["input:list@1:Array", "output:item@1:Any", "output:index@2:Number"]);
    expect(pins(parse({ type: "for" }))).toEqual(["input:data-in@1:Any", "output:data-next@1:Any"]);
  });

  test("Switch, Delay, Try, if, Sequence, Break y Continue", () => {
    expect(pins(parse({ type: "switch", cases: ["a"] }))).toContain("input:value@2:String");
    expect(pins(parse({ type: "delay" }))).toContain("input:ms@2:Number");
    expect(pins(parse({ type: "try" }))).toContain("output:error@2:String");
    expect(pins(parse({ type: "if", op: "exists" }))).toContain("input:condition@2:Boolean");
    expect(pins(parse({ type: "sequence" })).filter((pin) => pin.startsWith("output"))).toEqual([]);
    expect(pins(parse({ type: "break" }))).toEqual([]);
    expect(pins(parse({ type: "continue" }))).toEqual([]);
  });

  test("resúmenes en las tarjetas", () => {
    withLocale("es", () => {
      expect(nodeSummary(parse({ type: "switch", path: "estado", cases: ["a", 2] }) as never)).toBe("estado · a | 2");
      expect(nodeSummary(parse({ type: "sequence", count: 3 }) as never)).toBe("3 salidas en orden");
      expect(nodeSummary(parse({ type: "delay", ms: 250 }) as never)).toBe("250 ms");
      expect(nodeSummary(parse({ type: "delay" }) as never)).toBe("1000 ms");
      expect(nodeSummary(parse({ type: "try" }) as never)).toBe("");
    });
    withLocale("en", () => {
      expect(nodeSummary(parse({ type: "sequence", count: 2 }) as never)).toBe("2 outputs in order");
    });
  });
});
