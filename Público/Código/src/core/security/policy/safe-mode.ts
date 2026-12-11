import { isPathInside } from "../../data/paths/inside";

/** Ajustes que gobiernan el modo seguro de bloques e imágenes. */
export type SafeModeSettings = {
  modoSeguro: boolean;
  carpetasConfiables: string[];
  permitirConfirmFalse: boolean;
  dominiosImagenPermitidos: string[];
};

/** Normaliza una carpeta o ruta de nota (barras, sin `./` inicial). */
export function normalizeVaultPath(path: string): string {
  return path
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/\/+/g, "/")
    .replace(/\/$/, "");
}

/** Lista de carpetas desde el campo de Ajustes (comas o saltos de línea). */
export function parseTrustedFolders(texto: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of texto.split(/[,\n]/)) {
    const folder = normalizeVaultPath(part);
    if (!folder) continue;
    const key = folder.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(folder);
  }
  return out;
}

/** Lista de hosts de imagen permitidos. */
export function parseImageHosts(texto: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of texto.split(/[,\n]/)) {
    const host = part.trim().toLowerCase().replace(/^\*\./, "");
    if (!host || host.includes("/") || host.includes(" ")) continue;
    if (seen.has(host)) continue;
    seen.add(host);
    out.push(host);
  }
  return out;
}

/**
 * True si la nota puede autoejecutar lecturas.
 * Con el modo seguro desactivado todo es confiable (comportamiento actual).
 * La confianza solo sale de Ajustes: nunca del YAML de la nota.
 */
export function isTrustedNotePath(
  sourcePath: string,
  settings: Pick<SafeModeSettings, "modoSeguro" | "carpetasConfiables">,
): boolean {
  if (!settings.modoSeguro) return true;
  const path = normalizeVaultPath(sourcePath);
  if (!path) return false;
  const segments = path.split("/");
  if (segments.some((part) => part === ".." || part === ".")) return false;

  const pathKey = path.toLowerCase();
  for (const raw of settings.carpetasConfiables) {
    const folder = normalizeVaultPath(raw);
    if (!folder) continue;
    const folderKey = folder.toLowerCase();
    if (folderKey.split("/").some((part) => part === ".." || part === ".")) continue;
    if (isPathInside(pathKey, folderKey)) return true;
  }
  return false;
}

/** Host https/http de una URL de imagen, o null si no sirve. */
export function imageHostFromUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed.hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isImageHostAllowed(host: string, allowed: string[]): boolean {
  const needle = host.trim().toLowerCase();
  if (!needle) return false;
  return allowed.some((entry) => {
    const allowedHost = entry.trim().toLowerCase();
    if (!allowedHost) return false;
    return needle === allowedHost || needle.endsWith(`.${allowedHost}`);
  });
}

/**
 * Con modo seguro, una URL externa solo carga si su host está en Ajustes.
 * Con el modo desactivado se comporta como hasta ahora (permitir).
 */
export function canLoadExternalImage(
  url: string,
  settings: Pick<SafeModeSettings, "modoSeguro" | "dominiosImagenPermitidos">,
): boolean {
  if (!settings.modoSeguro) return true;
  const host = imageHostFromUrl(url);
  if (!host) return false;
  return isImageHostAllowed(host, settings.dominiosImagenPermitidos);
}

/**
 * Una acción de escritura pide confirmación salvo `confirm: false` y el
 * ajuste global que lo autoriza explícitamente.
 */
export function shouldConfirmWriteAction(
  confirm: boolean | undefined,
  permitirConfirmFalse: boolean,
): boolean {
  if (confirm === false && permitirConfirmFalse) return false;
  return true;
}
