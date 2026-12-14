import { PROJECT_VAULT_IGNORE_FILTERS } from "../hygiene/hygiene";
import { GITIGNORE_FILE, PROJECT_VAULT_PROTOCOL_NAME } from "../model/paths";
import { posix } from "../../../core/data/paths/posix";
import { isPathInside } from "../../../core/data/paths/inside";

/** Entradas técnicas que no cuentan como contenido (la carpeta de config se excluye vía `configDir`). */
const ROOT_NOISE = new Set([
  ".git",
  GITIGNORE_FILE,
  ".gitattributes",
  PROJECT_VAULT_PROTOCOL_NAME,
  ".DS_Store",
  "Thumbs.db",
  ...PROJECT_VAULT_IGNORE_FILTERS,
]);

export type ProjectVaultInitState = "empty" | "with-content" | "initialized";

/** Clasifica la raíz sin tocar su contenido. */
export function projectVaultInitState(options: {
  hasProjectProtocol: boolean;
  rootEntryNames: readonly string[];
  configDir?: string;
}): ProjectVaultInitState {
  if (options.hasProjectProtocol) return "initialized";
  return options.rootEntryNames.every((name) => isInitNoise(name, options.configDir))
    ? "empty" : "with-content";
}

/** Conserva la API booleana para los consumidores existentes. */
export function isEligibleForProjectVaultInit(options: {
  hasProjectProtocol: boolean;
  rootEntryNames: readonly string[];
  configDir?: string;
}): boolean {
  return projectVaultInitState(options) !== "initialized";
}

function isInitNoise(path: string, configDir = ""): boolean {
  const parts = posix(path).split("/");
  const configRoot = posix(configDir).split("/")[0];
  return parts.some((part) => ROOT_NOISE.has(part)) || (configRoot !== "" && parts[0] === configRoot);
}

/** Cuenta archivos físicos fuera de las zonas, excluyendo ruido en cualquier nivel. */
export async function countOutsideZoneFiles(
  list: (path: string) => Promise<{ files: string[]; folders: string[] }>,
  zones: readonly string[],
  configDir?: string,
): Promise<number> {
  const excluded = zones.map(posix);
  const outside = (path: string) => {
    const normalized = posix(path);
    return !isInitNoise(normalized, configDir)
      && !excluded.some((zone) => isPathInside(normalized, zone));
  };
  let count = 0;
  const pending = [""];
  while (pending.length) {
    const listing = await list(pending.pop() ?? "");
    count += listing.files.filter(outside).length;
    pending.push(...listing.folders.filter(outside));
  }
  return count;
}

/** Slug estable para `project-vault.json` id a partir del nombre del vault. */
export function projectVaultIdFromName(name: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "project-vault";
}
