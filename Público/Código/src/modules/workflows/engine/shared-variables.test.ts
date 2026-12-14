import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../core/i18n";
import {
  isSharedName, parseSharedVariables, readSharedVariables, sharedVariablesPath, sharedVariablesText, writeSharedVariable,
} from "./shared-variables";

function memory(files: Record<string, string> = {}) {
  return {
    files,
    exists: (path: string) => Promise.resolve(path in files),
    read: (path: string) => Promise.resolve(files[path] ?? ""),
    write: (path: string, text: string) => { files[path] = text; return Promise.resolve(); },
  };
}

describe("variables compartidas (P271)", () => {
  test("cada zona tiene su archivo", () => {
    expect(sharedVariablesPath("Privado")).toBe("Privado/Lógica/variables.json");
    expect(sharedVariablesPath("Público")).toBe("Público/Lógica/variables.json");
  });

  test("lee vacío, objeto y rechaza lo que no es JSON", () => {
    expect(parseSharedVariables(undefined)).toEqual({});
    expect(parseSharedVariables("  ")).toEqual({});
    expect(parseSharedVariables('{"a": 1}')).toEqual({ a: 1 });
    setLocaleOverride("es");
    expect(() => parseSharedVariables("[1,2]")).toThrow("variables.json no es válido");
    expect(() => parseSharedVariables("{roto")).toThrow("variables.json no es válido");
    setLocaleOverride(null);
  });

  test("escribe ordenado y no pierde otras variables", async () => {
    const adapter = memory({ "Privado/Lógica/variables.json": '{"z": 2}' });
    await writeSharedVariable(adapter, "Privado", "a", 1);
    expect(adapter.files["Privado/Lógica/variables.json"]).toBe('{\n  "a": 1,\n  "z": 2\n}\n');
  });

  test("sin archivo, la zona no tiene variables", async () => {
    expect(await readSharedVariables(memory(), "Público")).toEqual({});
  });

  test("el nombre tiene que ser válido", async () => {
    setLocaleOverride("es");
    let mensaje = "";
    try {
      await writeSharedVariable(memory(), "Público", "mal nombre", 1);
    } catch (error) {
      mensaje = (error as Error).message;
    }
    expect(mensaje).toContain("no es válido");
    setLocaleOverride(null);
    expect(isSharedName("equipo.repo")).toBe(true);
    expect(isSharedName("mal nombre")).toBe(false);
    expect(sharedVariablesText({ b: 1, a: 2 })).toBe('{\n  "a": 2,\n  "b": 1\n}\n');
  });
});
