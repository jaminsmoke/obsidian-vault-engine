import { posix, posixRelative } from "../../../core/data/paths/posix";
import { isPathInside } from "../../../core/data/paths/inside";
import { t } from "../../../core/i18n";

export type DocumentMove = { source: string; destination: string; selected: boolean };

/** Cuántas propuestas están marcadas (contador del modal, P238). */
export function selectedMoveCount(moves: readonly DocumentMove[]): number {
  return moves.filter((move) => move.selected).length;
}

/** Marca o desmarca todas las propuestas («Todo» / «Ninguno», P238). */
export function setMovesSelected(moves: DocumentMove[], selected: boolean): void {
  for (const move of moves) move.selected = selected;
}
export type MoveJournalEntry = {
  source: string;
  destination: string;
  hash: string;
  /** Hash del texto sin destinos de enlace (P193): tolera reescrituras de Obsidian. */
  linkHash?: string;
  pending: boolean;
};

export type MoveHost = {
  exists: (path: string) => Promise<boolean>;
  hash: (path: string) => Promise<string>;
  /** Hash normalizado de Markdown; null/undefined en binarios u host sin soporte. */
  linkHash?: (path: string) => Promise<string | null | undefined>;
  prepare: (destination: string) => Promise<void>;
  rename: (source: string, destination: string) => Promise<void>;
  save: (entries: MoveJournalEntry[]) => Promise<void>;
};

/** Quita los destinos de wikilinks y enlaces Markdown para comparar contenido. */
export function normalizeLinkTargets(text: string): string {
  return text
    .replace(/(!?\[\[)([^\]|]*)(\|[^\]]*)?\]\]/g, (_match, open: string, _target: string, alias?: string) =>
      `${open}${alias ?? ""}]]`)
    .replace(/(!?\[[^\]]*\]\()[^)]*(\))/g, "$1$2");
}

async function sameContent(
  host: MoveHost,
  path: string,
  entry: MoveJournalEntry,
): Promise<boolean> {
  if (await host.hash(path) === entry.hash) return true;
  if (!entry.linkHash || !host.linkHash) return false;
  return (await host.linkHash(path)) === entry.linkHash;
}

/** Un diario pendiente exige revisión manual: nunca adivinar qué archivo mover. */
export async function applyDocumentMoves(moves: readonly DocumentMove[], journal: MoveJournalEntry[], host: MoveHost): Promise<void> {
  if (journal.some((entry) => entry.pending)) throw new Error(t("vs.move.pendingJournal"));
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
    const entry: MoveJournalEntry = {
      source: move.source,
      destination: move.destination,
      hash: await host.hash(move.source),
      linkHash: (await host.linkHash?.(move.source)) ?? undefined,
      pending: true,
    };
    if (first) journal.splice(0);
    journal.push(entry);
    first = false;
    await host.save(journal);
    if (await host.exists(move.destination)) throw new Error(move.destination);
    await host.rename(move.source, move.destination);
    for (const moved of journal) await refreshHashes(host, moved);
    entry.pending = false;
    await host.save(journal);
  }
  // Los enlaces reescritos por Obsidian durante el lote cambian el hash de
  // archivos ya movidos; el último pase deja el contenido real como referencia.
  for (const moved of journal) await refreshHashes(host, moved);
  await host.save(journal);
}

async function refreshHashes(host: MoveHost, entry: MoveJournalEntry): Promise<void> {
  entry.hash = await host.hash(entry.destination);
  const linkHash = await host.linkHash?.(entry.destination);
  if (linkHash) entry.linkHash = linkHash;
}

export type UndoResult = {
  /** Entradas devueltas a su origen. */
  undone: number;
  /** Archivos que ya estaban en su sitio y se retiraron del diario. */
  alreadyHome: string[];
  /** Destinos que no se pudieron deshacer; el diario los conserva. */
  conflicts: string[];
};

/**
 * Deshace el lote de arriba abajo. Si un archivo ya volvió a su origen con el
 * mismo hash, lo retira del diario y sigue; si hay un conflicto real, se detiene
 * y lo deja en el diario para no perder la posibilidad de recuperarlo (P193).
 */
export async function undoDocumentMovesDetailed(
  journal: MoveJournalEntry[],
  host: MoveHost,
): Promise<UndoResult> {
  if (journal.some((entry) => entry.pending)) throw new Error(t("vs.move.pendingJournal"));
  const result: UndoResult = { undone: 0, alreadyHome: [], conflicts: [] };
  while (journal.length) {
    const entry = journal[journal.length - 1];
    const sourceExists = await host.exists(entry.source);
    if (!(await host.exists(entry.destination))) {
      if (sourceExists && await sameContent(host, entry.source, entry)) {
        result.alreadyHome.push(entry.source);
        journal.pop();
        await host.save(journal);
        continue;
      }
      result.conflicts.push(entry.destination);
      break;
    }
    if (sourceExists || !(await sameContent(host, entry.destination, entry))) {
      result.conflicts.push(entry.destination);
      break;
    }
    entry.pending = true;
    await host.save(journal);
    await host.rename(entry.destination, entry.source);
    journal.pop();
    await host.save(journal);
    result.undone += 1;
  }
  return result;
}

export async function undoDocumentMoves(journal: MoveJournalEntry[], host: MoveHost): Promise<void> {
  const result = await undoDocumentMovesDetailed(journal, host);
  if (result.conflicts.length) throw new Error(result.conflicts[0]);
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
    .map(posix)
    .filter(Boolean);
  return paths
    .map(posixRelative)
    .filter((path) => {
      const parts = path.split("/");
      if (!path || parts.some((part) => !part || part.startsWith("."))) return false;
      if (parts.includes("node_modules")) return false;
      if (excluded.some((root) => isPathInside(path, root))) return false;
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
