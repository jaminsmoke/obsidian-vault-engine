import {
  configDirNormOf,
  DEFAULT_CAP,
  dirOf,
  extensionOf,
  isNoiseFolder,
  normalizePosix,
  type EvaluateOptions,
  type RuleEvalAdapter,
  type RuleEvaluation,
  type RuleOffender,
} from "./types";
import { isPathInside } from "../../../core/data/paths/inside";

const LINK_FILE_EXTENSIONS = new Set(["md", "workflow", "workpage", "canvas"]);

/** Mínimo de archivos indexados para resolver enlaces (también en la puerta de commit). */
export const LINK_INDEX_MIN_FILES = 5000;

/** Cede el hilo. En Obsidian usa el window del popout; en tests sin DOM, el timer global. */
function yieldToUi(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined") {
      window.setTimeout(resolve, 0);
      return;
    }
    const timer = setTimeout;
    timer(resolve, 0);
  });
}


/** Índice de archivos de la bóveda (sin ruido) para resolver destinos. */
async function collectVaultFiles(
  adapter: RuleEvalAdapter,
  cap: number,
): Promise<{ files: Set<string>; partial: boolean }> {
  const files = new Set<string>();
  const configDirNorm = configDirNormOf(adapter);
  const queue: string[] = [""];
  let partial = false;
  while (queue.length > 0 && !partial) {
    const folder = queue.shift() as string;
    let listed: { files: string[]; folders: string[] };
    try {
      listed = await adapter.list(folder);
    } catch {
      partial = true;
      break;
    }
    for (const sub of listed.folders) {
      if (!isNoiseFolder(sub, configDirNorm)) queue.push(sub);
    }
    for (const file of listed.files) {
      files.add(file);
      if (files.size >= cap) {
        partial = true;
        break;
      }
    }
  }
  return { files, partial };
}

type LinkIndex = {
  paths: Set<string>;
  byName: Set<string>;
  byStem: Set<string>;
};

/** Índice único por evaluación (P217): resolución por nombre/stem en O(1). */
function buildLinkIndex(allFiles: Set<string>): LinkIndex {
  const byName = new Set<string>();
  const byStem = new Set<string>();
  for (const file of allFiles) {
    const name = file.split("/").pop() as string;
    byName.add(name);
    byStem.add(name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name);
  }
  return { paths: allFiles, byName, byStem };
}

function linkResolves(targetRaw: string, fromFile: string, index: LinkIndex): boolean {
  let target = targetRaw.trim();
  const hash = target.indexOf("#");
  if (hash >= 0) target = target.slice(0, hash);
  const query = target.indexOf("?");
  if (query >= 0) target = target.slice(0, query);
  try {
    target = decodeURIComponent(target);
  } catch {
    // Se deja tal cual si no decodifica.
  }
  if (!target || /^(https?:|mailto:)/i.test(target)) return true;

  const candidates = [
    normalizePosix(target),
    normalizePosix(`${dirOf(fromFile)}/${target}`),
  ].filter(Boolean);
  if (candidates.some((candidate) => index.paths.has(candidate))) return true;

  const base = target.split("/").pop() as string;
  return index.byName.has(base) || index.byStem.has(base);
}

function extractLinkTargets(file: string, content: string): string[] {
  const targets: string[] = [];
  const ext = extensionOf(file);
  if (ext === "md") {
    for (const match of content.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
      if (match[1]) targets.push(match[1]);
    }
    for (const match of content.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      if (match[1]) targets.push(match[1]);
    }
  } else {
    for (const match of content.matchAll(/"(?:path|file|workflow|target)"\s*:\s*"([^"]+)"/g)) {
      if (match[1]) targets.push(match[1]);
    }
  }
  return targets;
}

/** Evalúa enlaces del subárbol contra el índice de la bóveda (P208). Nunca lanza. */
export async function evaluateLinkCheck(
  adapter: RuleEvalAdapter,
  scopePath: string,
  options: EvaluateOptions = {},
): Promise<RuleEvaluation> {
  const cap = options.cap ?? DEFAULT_CAP;
  const { files: allFiles, partial: indexPartial } = await collectVaultFiles(
    adapter,
    Math.max(LINK_INDEX_MIN_FILES, cap + 1000),
  );

  const inScope = (file: string): boolean =>
    !scopePath || isPathInside(file, scopePath);
  const toCheck = [...allFiles]
    .filter((file) => inScope(file) && LINK_FILE_EXTENSIONS.has(extensionOf(file)))
    .sort();

  const index = buildLinkIndex(allFiles);
  const offenders: RuleOffender[] = [];
  const seen = new Set<string>();
  let scanned = 0;
  let partial = indexPartial;

  // Lecturas por lotes cediendo el hilo entre lotes (P217): la UI no se congela.
  const CHUNK = 50;
  for (let start = 0; start < toCheck.length; start += CHUNK) {
    if (scanned >= cap) {
      partial = true;
      break;
    }
    const chunk = toCheck.slice(start, Math.min(toCheck.length, start + CHUNK, start + (cap - scanned)));
    const results = await Promise.all(
      chunk.map(async (file) => {
        try {
          return { file, content: await adapter.read(file) };
        } catch {
          return { file, content: null as string | null };
        }
      }),
    );
    for (const { file, content } of results) {
      if (content === null) {
        partial = true;
        continue;
      }
      if (content.includes("\0")) continue;
      scanned += 1;
      for (const target of extractLinkTargets(file, content)) {
        if (linkResolves(target, file, index)) continue;
        const key = `${file}->${target}`;
        if (seen.has(key)) continue;
        seen.add(key);
        offenders.push({ path: file, lines: 0, target });
      }
    }
    if (start + CHUNK < toCheck.length) {
      await yieldToUi();
    }
  }

  offenders.sort(
    (a, b) => a.path.localeCompare(b.path) || (a.target ?? "").localeCompare(b.target ?? ""),
  );
  return {
    status: offenders.length > 0 ? "fail" : partial ? "unknown" : "ok",
    scanned,
    violationCount: offenders.length,
    offenders: offenders.slice(0, 5),
    partial,
  };
}
