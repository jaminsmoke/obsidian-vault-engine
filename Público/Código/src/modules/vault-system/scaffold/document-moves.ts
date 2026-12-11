export type DocumentMove = { source: string; destination: string; selected: boolean };
export type MoveJournalEntry = { source: string; destination: string; hash: string; pending: boolean };

export type MoveHost = {
  exists: (path: string) => Promise<boolean>;
  hash: (path: string) => Promise<string>;
  prepare: (destination: string) => Promise<void>;
  rename: (source: string, destination: string) => Promise<void>;
  save: (entries: MoveJournalEntry[]) => Promise<void>;
};

/** Un diario pendiente exige revisión manual: nunca adivinar qué archivo mover. */
export async function applyDocumentMoves(moves: readonly DocumentMove[], journal: MoveJournalEntry[], host: MoveHost): Promise<void> {
  if (journal.some((entry) => entry.pending)) throw new Error("pending journal");
  for (const move of moves) {
    if (!(await host.exists(move.source)) || await host.exists(move.destination)) throw new Error(move.source);
  }
  let first = true;
  for (const move of moves) {
    for (const previous of first ? [] : journal) {
      if (!(await host.exists(previous.destination)) || await host.hash(previous.destination) !== previous.hash) throw new Error(previous.destination);
    }
    if (!(await host.exists(move.source)) || await host.exists(move.destination)) throw new Error(move.source);
    await host.prepare(move.destination);
    const entry = { source: move.source, destination: move.destination, hash: await host.hash(move.source), pending: true };
    if (first) journal.splice(0);
    journal.push(entry);
    first = false;
    await host.save(journal);
    if (await host.exists(move.destination)) throw new Error(move.destination);
    await host.rename(move.source, move.destination);
    for (const moved of journal) moved.hash = await host.hash(moved.destination);
    entry.pending = false;
    await host.save(journal);
  }
}

export async function undoDocumentMoves(journal: MoveJournalEntry[], host: MoveHost): Promise<void> {
  if (journal.some((entry) => entry.pending)) throw new Error("pending journal");
  for (const entry of journal) {
    if (await host.exists(entry.source) || !(await host.exists(entry.destination)) || await host.hash(entry.destination) !== entry.hash) throw new Error(entry.destination);
  }
  while (journal.length) {
    const entry = journal[journal.length - 1];
    if (await host.exists(entry.source) || !(await host.exists(entry.destination)) || await host.hash(entry.destination) !== entry.hash) throw new Error(entry.destination);
    entry.pending = true;
    await host.save(journal);
    await host.rename(entry.destination, entry.source);
    journal.pop();
    for (const remaining of journal) remaining.hash = await host.hash(remaining.destination);
    await host.save(journal);
  }
}

/** Extensiones de documentación que el organizador puede mover (P192). */
export const DOCUMENT_EXTENSIONS = [
  "md",
  "txt",
  "pdf",
  "docx",
  "csv",
  "xlsx",
  "png",
  "jpg",
  "jpeg",
  "webp",
] as const;

const DOCUMENT_PATTERN = new RegExp(`\\.(${DOCUMENT_EXTENSIONS.join("|")})$`, "i");

function normalizedPath(path: string): string {
  return path.replace(/\\/g, "/").replace(/^\/+/, "");
}

export interface PlanDocumentMovesOptions {
  /** Recorre subcarpetas y conserva la ruta relativa bajo Documental. */
  includeSubfolders?: boolean;
  /** Zonas y subbóvedas ya organizadas que nunca se escanean. */
  excludeRoots?: readonly string[];
}

/**
 * Planifica documentos existentes. Sin `includeSubfolders`, solo la raíz
 * (comportamiento de P162). Nunca incluye código, ocultos, `node_modules` ni
 * las zonas ya organizadas. En subcarpetas conserva la ruta bajo Documental
 * para no colisionar entre carpetas con el mismo nombre de archivo.
 */
export function planDocumentMoves(
  paths: readonly string[],
  privateDocumental: string,
  options: PlanDocumentMovesOptions = {},
): DocumentMove[] {
  const excluded = (options.excludeRoots ?? [])
    .map(normalizedPath)
    .filter(Boolean);
  return paths
    .map(normalizedPath)
    .filter((path) => {
      const parts = path.split("/");
      if (!path || parts.some((part) => !part || part.startsWith("."))) return false;
      if (parts.includes("node_modules")) return false;
      if (excluded.some((root) => path === root || path.startsWith(`${root}/`))) return false;
      if (!options.includeSubfolders && parts.length !== 1) return false;
      return DOCUMENT_PATTERN.test(path);
    })
    .sort((a, b) => a.localeCompare(b))
    .map((source) => ({ source, destination: `${privateDocumental}/${source}`, selected: true }));
}

/** Las rutas editadas deben permanecer en una subbóveda Documental, sin segmentos ocultos o relativos. */
export function validDocumentDestination(path: string, source: string, roots: readonly string[]): boolean {
  if (!path || path !== path.trim() || path.includes("\\") || path.startsWith("/") || path.endsWith("/")) return false;
  const parts = path.split("/");
  if (parts.some((part) => !part || part.startsWith(".") || /[:*?"<>|]/.test(part)
    || Array.from(part).some((character) => character.charCodeAt(0) < 32))) return false;
  const extension = DOCUMENT_PATTERN.exec(source)?.[0].toLowerCase();
  if (!extension || !path.toLowerCase().endsWith(extension)) return false;
  return roots.some((root) => path.startsWith(`${root}/`));
}

export async function validateDocumentMoves(
  moves: readonly DocumentMove[], roots: readonly string[], exists: (path: string) => Promise<boolean>,
): Promise<string[]> {
  const errors: string[] = [];
  const selected = moves.filter((move) => move.selected);
  const destinations = new Set<string>();
  for (const move of selected) {
    const key = move.destination.toLowerCase();
    if (!validDocumentDestination(move.destination, move.source, roots)) errors.push(move.destination);
    else if (destinations.has(key) || await exists(move.destination)) errors.push(move.destination);
    destinations.add(key);
  }
  return errors;
}
