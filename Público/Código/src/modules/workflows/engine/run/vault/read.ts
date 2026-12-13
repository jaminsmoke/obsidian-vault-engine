import { isRecord } from "../../../../../core/data/guards";
import { posix } from "../../../../../core/data/paths/posix";
import { t } from "../../../../../core/i18n";
import { isWorkflowPath } from "../../../kismet/document/format";
import { extractWorkflowEntries } from "../../../registry/entries";
import {
  assertVisible, fileExists, filesUnder, folderExists, isKnownSubvault, normalizeProjectPath, resolveZoneName,
  type VaultBrowse,
} from "./model";

async function textOf(view: VaultBrowse, path: string): Promise<string> {
  if (!view.read || !view.parseYaml) throw new Error(t("wfe.vault.unavailable"));
  return view.read(path);
}

/** Frontmatter YAML del archivo. Sin bloque, objeto vacío. Conserva números y booleanos. */
export function frontmatterOf(text: string, parseYaml: (source: string) => unknown): Record<string, unknown> {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match?.[1]) return {};
  try {
    const parsed = parseYaml(match[1]);
    return isRecord(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function workflowIds(view: VaultBrowse, path: string, raw: string): string[] {
  if (!view.parseYaml) throw new Error(t("wfe.vault.unavailable"));
  const ids = new Set<string>();
  for (const entry of extractWorkflowEntries(path, raw, view.parseYaml)) ids.add(entry.workflow);
  return [...ids];
}

/** Archivos `.workflow` bajo `scope`, solo los que la zona deja ver. */
export async function workflowIdsUnder(view: VaultBrowse, scope: string): Promise<string[]> {
  const ids = new Set<string>();
  for (const path of filesUnder(view, scope, true)) {
    if (!isWorkflowPath(path)) continue;
    try {
      for (const id of workflowIds(view, path, await textOf(view, path))) ids.add(id);
    } catch {
      // Un `.workflow` a medio escribir no oculta el resto de la carpeta.
    }
  }
  return [...ids].sort();
}

/** Id declarado en un `.workflow`. Falla si no lo es, si no tiene id o si declara varios. */
export async function workflowIdOfFile(view: VaultBrowse, path: string): Promise<string> {
  const normalized = normalizeProjectPath(path);
  assertVisible(view, normalized);
  if (!fileExists(view, normalized)) throw new Error(t("wfe.vault.notFile", { path: normalized }));
  if (!isWorkflowPath(normalized)) throw new Error(t("wfe.vault.notWorkflow", { path: normalized }));
  const ids = workflowIds(view, normalized, await textOf(view, normalized));
  if (ids.length === 0) throw new Error(t("wfe.vault.workflowId", { path: normalized }));
  if (ids.length > 1) throw new Error(t("wfe.vault.workflowAmbiguous", { path: normalized }));
  return ids[0] ?? "";
}

/**
 * Resuelve un id entre los `.workflow` que el actor puede ver. Uno que solo
 * existe en una zona oculta se trata como inexistente.
 */
export async function workflowIdByName(view: VaultBrowse, id: string): Promise<string> {
  const name = id.trim();
  if (!name) throw new Error(t("wfe.vault.workflowMissing", { id }));
  for (const zone of [view.zones.private, view.zones.public]) {
    if (!folderExists(view, zone)) continue;
    try {
      assertVisible(view, zone);
    } catch {
      continue;
    }
    for (const path of filesUnder(view, zone, true)) {
      if (!isWorkflowPath(path)) continue;
      try {
        if (workflowIds(view, path, await textOf(view, path)).includes(name)) return name;
      } catch {
        // El archivo no se pudo leer: se sigue buscando el id en el resto.
      }
    }
  }
  throw new Error(t("wfe.vault.workflowMissing", { id: name }));
}

/** Carpeta, subbóveda o zona: manda la más concreta que venga conectada. */
export function workflowScope(view: VaultBrowse, args: Record<string, unknown>): string {
  if (typeof args.folder === "string" && args.folder.trim()) {
    const path = normalizeProjectPath(args.folder);
    assertVisible(view, path);
    if (!folderExists(view, path)) throw new Error(t("wfe.vault.notFolder", { path }));
    return path;
  }
  if (typeof args.subvault === "string" && args.subvault.trim()) {
    const path = normalizeProjectPath(args.subvault);
    assertVisible(view, path);
    if (!isKnownSubvault(view, path)) throw new Error(t("wfe.vault.notSubvault", { path }));
    return path;
  }
  if (typeof args.zone === "string" && args.zone.trim()) {
    const path = normalizeProjectPath(args.zone);
    assertVisible(view, path);
    const zone = resolveZoneName(path, view.zones);
    if (!zone) throw new Error(t("wfe.vault.unknownZone", { name: path }));
    return view.zones[zone];
  }
  throw new Error(t("wfe.vault.needScope"));
}

export async function fileText(view: VaultBrowse, path: string): Promise<string> {
  const normalized = normalizeProjectPath(path);
  assertVisible(view, normalized);
  if (!fileExists(view, normalized)) throw new Error(t("wfe.vault.notFile", { path: normalized }));
  return textOf(view, posix(normalized));
}
