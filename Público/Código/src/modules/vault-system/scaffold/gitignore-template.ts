import { ZONE_FOLDER } from "../model/paths";

/**
 * Bloque canónico: la zona privada nunca se publica al remoto.
 * Sin excepciones de `vault.json` (P135).
 */
export function privateZoneGitignoreBlock(
  privateFolder: string = ZONE_FOLDER.private,
): string {
  return [
    `# Zona privada del Project Vault (solo local; no se publica)`,
    `${privateFolder}/**`,
    "",
  ].join("\n");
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
