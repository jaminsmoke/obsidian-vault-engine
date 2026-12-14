import { describe, expect, test } from "bun:test";
import { t } from "../../../core/i18n";
import { applyDocumentMoves, normalizeLinkTargets, undoDocumentMoves, undoDocumentMovesDetailed, planDocumentMoves, selectedMoveCount, setMovesSelected, validDocumentDestination, validateDocumentMoves, type MoveHost, type MoveJournalEntry } from "./move-journal";

describe("planDocumentMoves", () => {
  test("por defecto propone solo documentos visibles de la raíz en privado", () => {
    expect(planDocumentMoves(["readme.md", "Informe.PDF", "nota.txt", ".secreto.md", "src/app.ts", "index.js", "x.workflow"], "Privado/Documental"))
      .toEqual([
        { source: "Informe.PDF", destination: "Privado/Documental/Informe.PDF", selected: true },
        { source: "nota.txt", destination: "Privado/Documental/nota.txt", selected: true },
        { source: "readme.md", destination: "Privado/Documental/readme.md", selected: true },
      ]);
  });

  test("con subcarpetas conserva la ruta y excluye zonas, ocultos y ruido (P192)", () => {
    const moves = planDocumentMoves(
      [
        "docs/guia.md",
        "Notas sueltas/reunion.pdf",
        "docs/img/diagrama.png",
        "docs/presupuesto.docx",
        "docs/datos.csv",
        "src/app.ts",
        "node_modules/pkg/readme.md",
        ".hidden/nota.md",
        "Privado/Documental/ya.md",
        "Público/Documental/otra.md",
        "raiz.txt",
      ],
      "Privado/Documental",
      { includeSubfolders: true, excludeRoots: ["Privado", "Público"] },
    );
    expect(moves.map((move) => move.source)).toEqual([
      "docs/datos.csv",
      "docs/guia.md",
      "docs/img/diagrama.png",
      "docs/presupuesto.docx",
      "Notas sueltas/reunion.pdf",
      "raiz.txt",
    ]);
    expect(moves[1].destination).toBe("Privado/Documental/docs/guia.md");
    expect(moves[4].destination).toBe("Privado/Documental/Notas sueltas/reunion.pdf");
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
    // P193: el deshacer es parcial; b volvió y a queda en el diario por el conflicto.
    expect(f.files.has("b.md")).toBe(true);
    expect(journal.map((entry) => entry.source)).toEqual(["a.md"]);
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
  test("un lote nuevo sustituye el diario anterior si todo va bien", async () => {
    const f = fixture();
    const journal: MoveJournalEntry[] = [{ source: "prev.md", destination: "Privado/Documental/prev.md", hash: "prev", pending: false }];
    await applyDocumentMoves(moves, journal, f.host);
    expect(journal.map((entry) => entry.source)).toEqual(["a.md", "b.md"]);
  });

  test("deshacer parcial retira los que ya volvieron y sigue con el resto (P193)", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    await applyDocumentMoves(moves, journal, f.host);
    f.files.set("a.md", "A");
    f.files.delete("Privado/Documental/a.md");
    const result = await undoDocumentMovesDetailed(journal, f.host);
    expect(result.undone).toBe(1);
    expect(result.alreadyHome).toEqual(["a.md"]);
    expect(result.conflicts).toEqual([]);
    expect(journal).toEqual([]);
  });

  test("un conflicto detiene el deshacer y conserva la entrada", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    await applyDocumentMoves(moves, journal, f.host);
    f.files.set("Privado/Documental/a.md", "modificado");
    const result = await undoDocumentMovesDetailed(journal, f.host);
    expect(result.undone).toBe(1);
    expect(result.conflicts).toEqual(["Privado/Documental/a.md"]);
    expect(journal.map((entry) => entry.source)).toEqual(["a.md"]);
  });

  test("tolera cambios de hash producidos por reescritura de enlaces (P193)", async () => {
    const linkHash = normalizeLinkTargets("Ver [[Privado/Documental/nota|nota vieja]]");
    const files = new Map([["Privado/Documental/a.md", "Ver [[nota-nueva|nota vieja]]"]]);
    const journal: MoveJournalEntry[] = [{
      source: "a.md",
      destination: "Privado/Documental/a.md",
      hash: "hash-anterior",
      linkHash,
      pending: false,
    }];
    const host: MoveHost = {
      exists: async (path) => files.has(path),
      hash: async (path) => { const content = files.get(path); if (content === undefined) throw new Error(path); return content; },
      linkHash: async (path) => { const content = files.get(path); return content === undefined ? undefined : normalizeLinkTargets(content); },
      prepare: async () => {},
      rename: async (source, destination) => { const content = files.get(source); if (content === undefined) throw new Error(source); files.delete(source); files.set(destination, content); },
      save: async () => {},
    };
    const result = await undoDocumentMovesDetailed(journal, host);
    expect(result.conflicts).toEqual([]);
    expect(result.undone).toBe(1);
    expect(files.get("a.md")).toContain("[[nota-nueva|nota vieja]]");
  });

  test("sigue rechazando contenido editado de verdad", async () => {
    const journal: MoveJournalEntry[] = [{
      source: "a.md",
      destination: "Privado/Documental/a.md",
      hash: "hash-anterior",
      linkHash: normalizeLinkTargets("texto original"),
      pending: false,
    }];
    const files = new Map([["Privado/Documental/a.md", "texto editado"]]);
    const host: MoveHost = {
      exists: async (path) => files.has(path),
      hash: async (path) => { const content = files.get(path); if (content === undefined) throw new Error(path); return content; },
      linkHash: async (path) => { const content = files.get(path); return content === undefined ? undefined : normalizeLinkTargets(content); },
      prepare: async () => {},
      rename: async () => { throw new Error("no debería moverse"); },
      save: async () => {},
    };
    const result = await undoDocumentMovesDetailed(journal, host);
    expect(result.conflicts).toEqual(["Privado/Documental/a.md"]);
  });

  test("registra antes de mover y detiene el deshacer si falla una operación", async () => {
    const f = fixture(); const journal: MoveJournalEntry[] = [];
    f.host.rename = async () => { throw new Error("fallo"); };
    expect(await applyDocumentMoves(moves, journal, f.host).then(() => "", (error: Error) => error.message)).toBe("fallo");
    expect(f.saved()[0].pending).toBe(true);
    expect(f.files.get("a.md")).toBe("A");
    expect(await undoDocumentMoves(journal, f.host).then(() => "", (error: Error) => error.message)).toBe(t("vs.move.pendingJournal"));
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
  test("acepta las extensiones ampliadas de documentación", () => {
    for (const source of ["a.docx", "b.csv", "c.png"]) {
      expect(validDocumentDestination(`Privado/Documental/${source}`, source, roots)).toBe(true);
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

describe("selección del modal Organizar documentos (P238)", () => {
  test("cuenta las marcadas y marca o desmarca todas", () => {
    const moves = [
      { source: "a.md", destination: "Privado/Documental/a.md", selected: true },
      { source: "b.md", destination: "Privado/Documental/b.md", selected: false },
    ];
    expect(selectedMoveCount(moves)).toBe(1);
    setMovesSelected(moves, true);
    expect(selectedMoveCount(moves)).toBe(2);
    setMovesSelected(moves, false);
    expect(selectedMoveCount(moves)).toBe(0);
  });
});
