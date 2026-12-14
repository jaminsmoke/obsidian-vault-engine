import { posix } from "../../../../../core/data/paths/posix";
import { t } from "../../../../../core/i18n";
import {
  ALL_VAULT_TYPES, ALL_VAULT_ZONES, ZONE_FOLDER, canLogicalActOn, subvaultFolder,
  type PublicAccess, type VaultType, type VaultZone,
} from "../../../../vault-system";

/** Entrada del Project Vault que ve un workflow (rutas relativas a la raíz). */
type VaultEntry = { path: string; kind: "file" | "folder" };

/**
 * Instantánea con la que navegan los nodos de Vault (P261). No es el
 * `ProjectVaultSnapshot` del protocolo: añade el listado de archivos y la
 * zona del workflow que ejecuta, para aplicar `canLogicalActOn`.
 */
export type VaultBrowse = {
  /** Ruta del `.workflow` que ejecuta: de ahí sale la zona del actor. */
  actorPath: string;
  /** Solo importa si el actor es Lógica privada; en público se ignora. */
  publicAccess: PublicAccess;
  zones: { private: string; public: string };
  /** Carpetas de subbóveda que existen (`Público/Lógica`). */
  subvaults: readonly string[];
  entries: readonly VaultEntry[];
  /** Texto del archivo (P262). Lo aporta el vault de Obsidian o el test. */
  read?: (path: string) => Promise<string>;
  /** YAML del fence y del frontmatter. */
  parseYaml?: (source: string) => unknown;
  /** Vuelca un objeto de frontmatter a YAML. */
  stringifyYaml?: (value: unknown) => string;
  /** Permiso propio de escritura del Vault, independiente de Composio (P265). */
  allowWrite?: boolean;
  /** Confirmación de `Delete File` cuando hay interfaz. Sin ella, no se borra. */
  confirm?: (message: string) => Promise<boolean>;
  mutate?: {
    create(path: string, content: string): Promise<void>;
    modify(path: string, content: string): Promise<void>;
    rename(path: string, to: string): Promise<void>;
    trash(path: string): Promise<void>;
  };
};

export function defaultZoneFolders(): VaultBrowse["zones"] {
  return { private: ZONE_FOLDER.private, public: ZONE_FOLDER.public };
}

/** Nombre de carpeta del tipo (`Documental`, `Código`, `Lógica`). */
function subvaultFolderName(type: VaultType): string {
  const sample = subvaultFolder("public", type);
  const slash = sample.indexOf("/");
  return slash < 0 ? sample : sample.slice(slash + 1);
}

export function subvaultPath(zone: VaultZone, type: VaultType, zones: VaultBrowse["zones"]): string {
  return `${zones[zone]}/${subvaultFolderName(type)}`;
}

export function isKnownSubvault(view: VaultBrowse, path: string): boolean {
  const target = posix(path);
  return view.subvaults.some((sub) => posix(sub) === target);
}

/**
 * Ruta dentro del proyecto: sin absolutas, sin `..` y sin segmentos vacíos.
 * La raíz del proyecto es `""` y no pasa por aquí (no es una ruta de archivo).
 */
export function normalizeProjectPath(raw: string): string {
  const text = raw.trim().replace(/\\/g, "/");
  if (!text) throw new Error(t("wfe.vault.emptyPath"));
  if (text.startsWith("/") || text.startsWith("~") || /^[A-Za-z]:/.test(text)) {
    throw new Error(t("wfe.vault.outside", { path: text }));
  }
  if (text.split("/").some((part) => part === "..")) throw new Error(t("wfe.vault.outside", { path: text }));
  const normalized = posix(text);
  if (!normalized || normalized.split("/").includes("..")) throw new Error(t("wfe.vault.outside", { path: text }));
  return normalized;
}

function zoneOfPath(path: string, zones: VaultBrowse["zones"]): VaultZone | undefined {
  const target = posix(path);
  for (const zone of ALL_VAULT_ZONES) {
    const root = zones[zone];
    if (target === root || target.startsWith(`${root}/`)) return zone;
  }
  return undefined;
}

function actorZone(view: VaultBrowse): VaultZone {
  const zone = zoneOfPath(view.actorPath, view.zones);
  if (!zone) throw new Error(t("wfe.vault.actor", { path: view.actorPath }));
  return zone;
}

/** La regla de zona: público solo ve público; privado ve público con `allow`. */
function canSeeZone(view: VaultBrowse, zone: VaultZone): boolean {
  const actor = actorZone(view);
  return canLogicalActOn(
    { zone: actor, type: "logica", publicAccess: actor === "private" ? view.publicAccess : "deny" },
    { zone },
  );
}

/**
 * Fuera de las dos zonas es fuera del proyecto. Una zona que el workflow no
 * puede ver da un error distinto, sin decir si el archivo existe.
 */
export function assertVisible(view: VaultBrowse, path: string): VaultZone {
  const zone = zoneOfPath(path, view.zones);
  if (!zone) throw new Error(t("wfe.vault.outside", { path }));
  if (!canSeeZone(view, zone)) throw new Error(t("wfe.vault.zoneDenied", { zone: view.zones[zone] }));
  return zone;
}

export function visibleZones(view: VaultBrowse): VaultZone[] {
  return ALL_VAULT_ZONES.filter((zone) => canSeeZone(view, zone));
}

const folderSet = (view: VaultBrowse): Set<string> => {
  const folders = new Set<string>();
  for (const sub of view.subvaults) {
    const path = posix(sub);
    if (path) folders.add(path);
  }
  for (const zone of ALL_VAULT_ZONES) folders.add(view.zones[zone]);
  for (const entry of view.entries) {
    const parts = posix(entry.path).split("/").filter(Boolean);
    const parents = entry.kind === "file" ? parts.length - 1 : parts.length;
    for (let size = 1; size <= parents; size++) folders.add(parts.slice(0, size).join("/"));
  }
  return folders;
};

export function folderExists(view: VaultBrowse, path: string): boolean {
  return folderSet(view).has(posix(path));
}

export function fileExists(view: VaultBrowse, path: string): boolean {
  const target = posix(path);
  return view.entries.some((entry) => entry.kind === "file" && posix(entry.path) === target);
}

export function filesUnder(view: VaultBrowse, folder: string, recursive: boolean): string[] {
  const base = posix(folder);
  const found: string[] = [];
  for (const entry of view.entries) {
    if (entry.kind !== "file") continue;
    const path = posix(entry.path);
    if (!path.startsWith(`${base}/`)) continue;
    const rest = path.slice(base.length + 1);
    if (!recursive && rest.includes("/")) continue;
    const zone = zoneOfPath(path, view.zones);
    if (!zone || !canSeeZone(view, zone)) continue;
    found.push(path);
  }
  return found.sort();
}

/** Carpetas hijas inmediatas, solo las que el actor puede ver. */
export function childFolders(view: VaultBrowse, folder: string): string[] {
  const base = posix(folder);
  const depth = base.split("/").length;
  const kids = new Set<string>();
  for (const candidate of folderSet(view)) {
    if (!candidate.startsWith(`${base}/`)) continue;
    const parts = candidate.split("/");
    if (parts.length !== depth + 1) continue;
    const zone = zoneOfPath(candidate, view.zones);
    if (!zone || !canSeeZone(view, zone)) continue;
    kids.add(candidate);
  }
  return [...kids].sort();
}

export function knownSubvaults(view: VaultBrowse, zone: VaultZone): string[] {
  const known = new Set(view.subvaults.map((path) => posix(path)));
  return ALL_VAULT_TYPES.map((type) => subvaultPath(zone, type, view.zones)).filter((path) => known.has(path));
}

export function subvaultOfFile(view: VaultBrowse, path: string): string | undefined {
  const parts = posix(path).split("/");
  if (parts.length < 2) return undefined;
  const candidate = `${parts[0]}/${parts[1]}`;
  return view.subvaults.some((sub) => posix(sub) === candidate) ? candidate : undefined;
}

/** `*.md` contra el nombre; si el patrón lleva `/`, contra la ruta completa. */
export function matchesPattern(path: string, pattern: string): boolean {
  const target = pattern.includes("/") ? path : path.split("/").pop() ?? path;
  let source = "^";
  for (let index = 0; index < pattern.length; index++) {
    const char = pattern[index] ?? "";
    if (char === "*" && pattern[index + 1] === "*") {
      source += ".*";
      index += 1;
      if (pattern[index + 1] === "/") index += 1;
    } else if (char === "*") source += "[^/]*";
    else if (char === "?") source += "[^/]";
    else source += char.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`${source}$`, "i").test(target);
}

export function matchesExtension(path: string, extension: string): boolean {
  const ext = extension.trim().replace(/^\./, "").toLowerCase();
  if (!ext) return true;
  return (path.split("/").pop() ?? path).toLowerCase().endsWith(`.${ext}`);
}

export function resolveZoneName(name: string, zones: VaultBrowse["zones"]): VaultZone | undefined {
  const text = name.trim().toLowerCase();
  for (const zone of ALL_VAULT_ZONES) {
    if (text === zone || text === zones[zone].toLowerCase()) return zone;
  }
  return undefined;
}
