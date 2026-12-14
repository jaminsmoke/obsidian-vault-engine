import { ZONE_FOLDER } from "../model/paths";

/** Bloque de exclusión para instalaciones nuevas; Git no deja de seguir archivos ya versionados. */
export function privateZoneGitignoreBlock(
  privateFolder: string = ZONE_FOLDER.private,
): string {
  return [
    `# Zona privada del Project Vault (solo local; revisa archivos ya versionados)`,
    privateDirectoryPattern(privateFolder),
    "",
  ].join("\n");
}

/** Prepara una regla literal anclada a la raíz, sin aceptar rutas inseguras. */
function privateDirectoryPattern(folder: string): string {
  if (!folder || folder.startsWith("/") || /[\\\r\n\0]/.test(folder)) {
    throw new Error("Invalid private zone path");
  }
  const segments = folder.split("/");
  if (segments.some((part) => !part || part === "." || part === "..")) {
    throw new Error("Invalid private zone path");
  }
  const escaped = segments.map((part) => part.replace(/[\\*?[\]#! ]/g, "\\$&")).join("/");
  return `/${escaped}/`;
}

/** Conserva el contenido previo y añade una exclusión si no se reconoce una vigente. */
export function mergeProjectVaultGitignore(existing: string, privateFolder: string): { content: string; changed: boolean } {
  const anchored = privateDirectoryPattern(privateFolder);
  const literal = anchored.slice(1, -1);
  // Solo reconocemos reglas explícitas sobre el directorio completo.
  const equivalent = new Set([anchored, `/${literal}`, `${literal}/`]);
  let protectedByRule = false;
  for (const raw of existing.split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (!line || line.startsWith("#")) continue;
    if (equivalent.has(line)) protectedByRule = true;
    else if (line.startsWith("!")) protectedByRule = false;
  }
  if (protectedByRule) return { content: existing, changed: false };
  const eol = existing.includes("\r\n") ? "\r\n" : "\n";
  const separator = existing && !existing.endsWith("\n") ? eol : "";
  return { content: `${existing}${separator}# Zona privada del Project Vault${eol}${anchored}${eol}`, changed: true };
}

/** Contenido mínimo de `.gitignore` para un Project Vault recién creado. */
export function defaultProjectVaultGitignore(): string {
  return [
    "# Generado por Vault Engine (Project Vault)",
    "node_modules/",
    ".DS_Store",
    "Thumbs.db",
    "",
    privateZoneGitignoreBlock(),
  ].join("\n");
}
