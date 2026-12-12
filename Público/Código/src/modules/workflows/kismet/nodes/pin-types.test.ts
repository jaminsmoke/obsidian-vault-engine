import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { pinPalette } from "./node-palette";
import {
  formatPinType, isPinTypeName, parsePinType, pinColor, pinKind, pinSpecOfKind, pinType, pinTypeLabel, pinTypeNames, samePinType,
} from "./pin-types";

describe("tipos de pin (P256)", () => {
  test("hay 14 tipos de dato y cada uno tiene color propio", () => {
    expect(pinTypeNames).toHaveLength(14);
    const colors = pinTypeNames.map((name) => pinPalette[name]);
    expect(new Set(colors).size).toBe(14);
    for (const name of pinTypeNames) expect(pinColor(pinType(name))).toBe(pinPalette[name]);
    expect(pinColor("exec")).toBeUndefined();
  });

  test("los números de pin conservan flujo, lista y número y son reversibles", () => {
    expect(pinKind("exec")).toBe(0);
    expect(pinKind(pinType("Array"))).toBe(1);
    expect(pinKind(pinType("Number"))).toBe(2);
    expect(pinSpecOfKind(0)).toBe("exec");
    const kinds = new Set<number>();
    for (const name of pinTypeNames) {
      const kind = pinKind(pinType(name));
      kinds.add(kind);
      expect(pinSpecOfKind(kind)).toEqual({ name });
    }
    expect(kinds.size).toBe(14);
    expect(pinSpecOfKind(99)).toEqual({ name: "Any" });
  });

  test("lee y escribe tipos con elemento de lista", () => {
    expect(parsePinType("File")).toEqual({ name: "File" });
    expect(parsePinType(" Array<File> ")).toEqual({ name: "Array", element: "File" });
    expect(parsePinType("Array")).toEqual({ name: "Array" });
    expect(parsePinType("Array<Array>")).toBeUndefined();
    expect(parsePinType("Array<Nope>")).toBeUndefined();
    expect(parsePinType("string")).toBeUndefined();
    expect(parsePinType(3)).toBeUndefined();
    expect(formatPinType(pinType("Array", "Zone"))).toBe("Array<Zone>");
    expect(formatPinType(pinType("Zone", "File"))).toBe("Zone");
    expect(isPinTypeName("Subvault")).toBe(true);
    expect(isPinTypeName("Exec")).toBe(false);
  });

  test("Array sin elemento equivale a Array<Any>", () => {
    expect(samePinType(pinType("Array"), pinType("Array", "Any"))).toBe(true);
    expect(samePinType(pinType("Array", "File"), pinType("Array"))).toBe(false);
  });

  test("las etiquetas se traducen en es y en", () => {
    withLocale("es", () => {
      expect(pinTypeLabel("exec")).toBe("ejecución");
      expect(pinTypeLabel(pinType("File"))).toBe("archivo");
      expect(pinTypeLabel(pinType("Array", "File"))).toBe("lista de archivo");
    });
    withLocale("en", () => {
      expect(pinTypeLabel(pinType("Folder"))).toBe("folder");
      expect(pinTypeLabel(pinType("Array", "Zone"))).toBe("list of zone");
      expect(pinTypeLabel(pinType("Array"))).toBe("list");
    });
  });
});
