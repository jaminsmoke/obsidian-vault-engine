import { describe, expect, test } from "bun:test";
import { canConnectPins, elementType, pinConversion } from "./pin-compat";
import { pinType, pinTypeNames, type PinTypeName } from "./pin-types";

const conv = (from: PinTypeName, to: PinTypeName) => pinConversion(pinType(from), pinType(to));

describe("matriz de compatibilidad de pines (P256)", () => {
  test("mismo tipo y Any en cualquier sentido", () => {
    for (const name of pinTypeNames) {
      expect(conv(name, name)).toBe("same");
      expect(conv("Any", name)).toBe(name === "Any" ? "same" : "implicit");
      expect(conv(name, "Any")).toBe(name === "Any" ? "same" : "implicit");
    }
  });

  test("subir por la cascada del Vault es implícito y bajar está prohibido", () => {
    const cascade: PinTypeName[] = ["File", "Folder", "Subvault", "Zone", "Project"];
    for (const [low, from] of cascade.entries()) {
      for (const [high, to] of cascade.entries()) {
        if (low < high) expect(conv(from, to)).toBe("implicit");
        if (low > high) expect(conv(from, to)).toBe("forbidden");
      }
    }
  });

  test("todo escalar se convierte a texto; del texto hace falta nodo", () => {
    for (const name of ["Number", "Boolean", "Date", "File", "Zone", "Workflow", "Account"] as const) {
      expect(conv(name, "String")).toBe("implicit");
      expect(conv("String", name)).toBe("explicit");
    }
    expect(conv("Object", "String")).toBe("forbidden");
    expect(conv("Array", "String")).toBe("forbidden");
  });

  test("conversiones explícitas entre número, booleano y fecha", () => {
    expect(conv("Number", "Boolean")).toBe("explicit");
    expect(conv("Boolean", "Number")).toBe("explicit");
    expect(conv("Date", "Number")).toBe("explicit");
    expect(conv("Number", "Date")).toBe("explicit");
    expect(conv("Boolean", "Date")).toBe("forbidden");
  });

  test("objetos y referencias sin relación están prohibidos", () => {
    expect(conv("Object", "Any")).toBe("implicit");
    expect(conv("Number", "Object")).toBe("forbidden");
    expect(conv("Object", "File")).toBe("forbidden");
    expect(conv("Workflow", "Account")).toBe("forbidden");
    expect(conv("File", "Workflow")).toBe("forbidden");
  });

  test("las listas siguen la regla de su elemento", () => {
    const list = (element?: PinTypeName) => pinType("Array", element);
    expect(pinConversion(list("File"), list("Folder"))).toBe("implicit");
    expect(pinConversion(list("Folder"), list("File"))).toBe("forbidden");
    expect(pinConversion(list("File"), list())).toBe("implicit");
    expect(pinConversion(list(), list("File"))).toBe("implicit");
    expect(pinConversion(list("String"), list("Number"))).toBe("forbidden");
    expect(pinConversion(list("File"), list("File"))).toBe("same");
    expect(pinConversion(pinType("File"), list("File"))).toBe("explicit");
    expect(pinConversion(pinType("Any"), list("File"))).toBe("implicit");
    expect(pinConversion(list("File"), pinType("File"))).toBe("forbidden");
    expect(pinConversion(list("File"), pinType("Any"))).toBe("implicit");
  });

  test("solo se conecta directamente lo mismo o lo implícito", () => {
    expect(canConnectPins(pinType("File"), pinType("Zone"))).toBe(true);
    expect(canConnectPins(pinType("String"), pinType("Number"))).toBe(false);
    expect(canConnectPins(pinType("Zone"), pinType("File"))).toBe(false);
    expect(elementType(pinType("Array", "File"))).toEqual({ name: "File" });
    expect(elementType(pinType("Array"))).toEqual({ name: "Any" });
    expect(elementType(pinType("File"))).toEqual({ name: "Any" });
  });
});
