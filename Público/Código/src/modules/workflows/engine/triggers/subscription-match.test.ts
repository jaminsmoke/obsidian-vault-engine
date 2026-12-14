import { describe, expect, test } from "bun:test";
import { consumeSelfWrite, forgetSelfWrites, markSelfWrite, SELF_WRITE_WINDOW_MS } from "./self-writes";
import { referenceMatches } from "./subscription-match";

const zones = { private: "Privado", public: "Público" };

describe("referencia de una suscripción (P266)", () => {
  test("file: solo la ruta exacta", () => {
    const reference = { kind: "file" as const, value: "Público/Documental/Inicio.md" };
    expect(referenceMatches(reference, "Público/Documental/Inicio.md")).toBe(true);
    expect(referenceMatches(reference, "Público/Documental/Inicio.md.bak")).toBe(false);
    expect(referenceMatches(reference, "Público/Documental/otra.md")).toBe(false);
  });

  test("folder: la carpeta y lo que cuelga, por segmentos completos", () => {
    const reference = { kind: "folder" as const, value: "Público/Documental" };
    expect(referenceMatches(reference, "Público/Documental/Inicio.md")).toBe(true);
    expect(referenceMatches(reference, "Público/Documental/docs/README.md")).toBe(true);
    expect(referenceMatches(reference, "Público/Documentalx/Inicio.md")).toBe(false);
    expect(referenceMatches(reference, "Público/Código/main.ts")).toBe(false);
  });

  test("zone: la zona configurada, sin importar la caja", () => {
    expect(referenceMatches(
      { kind: "zone", value: "privado" }, "Privado/Documental/Inicio.md", { zones },
    )).toBe(true);
    expect(referenceMatches(
      { kind: "zone", value: "Privado" }, "Público/Documental/Inicio.md", { zones },
    )).toBe(false);
  });

  test("match: carpeta, glob y etiqueta como en file-open", () => {
    expect(referenceMatches({ kind: "match", value: "Privado" }, "Privado/a.md")).toBe(true);
    expect(referenceMatches({ kind: "match", value: "Notas/**" }, "Notas/2026/a.md")).toBe(true);
    expect(referenceMatches(
      { kind: "match", value: "tag:#diario" }, "Privado/a.md", { tags: ["#diario"] },
    )).toBe(true);
    expect(referenceMatches({ kind: "match", value: "tag:#diario" }, "Privado/a.md", { tags: [] })).toBe(false);
  });

  test("una referencia vacía no encaja con nada", () => {
    expect(referenceMatches({ kind: "file", value: "" }, "a.md")).toBe(false);
    expect(referenceMatches({ kind: "folder", value: "  " }, "a.md")).toBe(false);
  });
});

describe("guarda de bucle de escrituras (P266)", () => {
  test("una escritura del workflow se reconoce y se olvida al consumirla", () => {
    forgetSelfWrites();
    markSelfWrite("Notas/a.md", 1_000);
    expect(consumeSelfWrite("Notas/a.md", 1_500)).toBe(true);
    expect(consumeSelfWrite("Notas/a.md", 1_500)).toBe(false);
  });

  test("fuera de la ventana ya no cuenta", () => {
    forgetSelfWrites();
    markSelfWrite("Notas/a.md", 1_000);
    expect(consumeSelfWrite("Notas/a.md", 1_000 + SELF_WRITE_WINDOW_MS + 1)).toBe(false);
  });

  test("una ruta sin marca no se consume", () => {
    forgetSelfWrites();
    expect(consumeSelfWrite("Notas/a.md", 1_000)).toBe(false);
  });
});
