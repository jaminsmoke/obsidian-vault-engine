import { describe, expect, test } from "bun:test";
import { applyDocumentMoves, undoDocumentMoves, planDocumentMoves, validDocumentDestination, validateDocumentMoves, type MoveHost, type MoveJournalEntry } from "./document-moves";

describe("planDocumentMoves", () => {
  test("propone solo documentos visibles de la raíz en privado", () => {
    expect(planDocumentMoves(["readme.md", "Informe.PDF", "nota.txt", ".secreto.md", "src/app.ts", "index.js", "x.workflow"], "Privado/Documental"))
      .toEqual([
        { source: "Informe.PDF", destination: "Privado/Documental/Informe.PDF", selected: true },
        { source: "nota.txt", destination: "Privado/Documental/nota.txt", selected: true },
        { source: "readme.md", destination: "Privado/Documental/readme.md", selected: true },
      ]);
  });
});

describe("diario de movimientos", () => {
  function fixture() {
    const files = new Map([["a.md", "A"], ["b.md", "B"]]);
    let saved: MoveJournalEntry[] = [];
    const host: MoveHost = {
      exists: async (path) => files.has(path),
      hash: async (path) => { const content = files.get(path); if (content === undefined) throw new Error(path); return content; },
      prepare: async () => {},
      rename: async (source, destination) => {
        const content = files.get(source);
        if (content === undefined || files.has(destination)) throw new Error(source);
        files.delete(source); files.set(destination, content);
      },
      save: async (entries) => { saved = entries.map((entry) => ({ ...entry })); },
    };
    return { files, host, saved: () => saved };
  }
  const moves = planDocumentMoves(["a.md", "b.md"], "Privado/Documental");
  test("guarda el lote y lo deshace sin perder archivos", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    await applyDocumentMoves(moves, journal, f.host);
    expect(f.saved()).toHaveLength(2);
    await undoDocumentMoves(journal, f.host);
    expect([...f.files.entries()].sort()).toEqual([["a.md", "A"], ["b.md", "B"]]);
    expect(f.saved()).toEqual([]);
  });
  test("no deshace si el destino cambió o el origen reapareció", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    await applyDocumentMoves(moves, journal, f.host);
    f.files.set("Privado/Documental/a.md", "modificado");
    expect(await undoDocumentMoves(journal, f.host).then(() => false, () => true)).toBe(true);
    expect(f.files.has("b.md")).toBe(false);
    f.files.set("Privado/Documental/a.md", "A"); f.files.set("a.md", "nuevo");
    expect(await undoDocumentMoves(journal, f.host).then(() => false, () => true)).toBe(true);
    expect(f.files.get("a.md")).toBe("nuevo");
  });
  test("conserva el diario anterior si falla la preparación del nuevo lote", async () => {
    const f = fixture();
    const journal: MoveJournalEntry[] = [{ source: "prev.md", destination: "Privado/Documental/prev.md", hash: "prev", pending: false }];
    f.host.prepare = async () => { throw new Error("fallo de carpeta"); };
    expect(await applyDocumentMoves(moves, journal, f.host).then(() => "", (error: Error) => error.message)).toBe("fallo de carpeta");
    expect(journal[0].source).toBe("prev.md");
  });
  test("registra antes de mover y detiene el deshacer si falla una operación", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    f.host.rename = async () => { throw new Error("fallo"); };
    expect(await applyDocumentMoves(moves, journal, f.host).then(() => "", (error: Error) => error.message)).toBe("fallo");
    expect(f.saved()[0].pending).toBe(true);
    expect(f.files.get("a.md")).toBe("A");
    expect(await undoDocumentMoves(journal, f.host).then(() => "", (error: Error) => error.message)).toBe("pending journal");
  });
});

describe("validDocumentDestination", () => {
  const roots = ["Privado/Documental", "Público/Documental"];
  test("acepta destinos Documental y rechaza escapes, ocultos y cambios de formato", () => {
    expect(validDocumentDestination("Público/Documental/notas/a.md", "a.md", roots)).toBe(true);
    for (const path of ["../a.md", "Privado/Documental/../a.md", "Privado/Documental/.secret/a.md", "Privado/Código/a.md", "Privado/Documental/a.js", "/Privado/Documental/a.md"]) {
      expect(validDocumentDestination(path, "a.md", roots)).toBe(false);
    }
  });
  test("detecta destinos duplicados y ya existentes", async () => {
    const moves = [
      { source: "a.md", destination: "Privado/Documental/a.md", selected: true },
      { source: "b.md", destination: "Privado/Documental/A.md", selected: true },
      { source: "c.md", destination: "Privado/Documental/c.md", selected: true },
    ];
    expect(await validateDocumentMoves(moves, roots, async (path) => path.endsWith("c.md")))
      .toEqual(["Privado/Documental/A.md", "Privado/Documental/c.md"]);
  });
});
