/**
 * Entradas de primer nivel que no impiden ofrecer «Inicializar Project Vault».
 * (ruido típico de Obsidian / git / SO)
 */
const ROOT_NOISE = new Set([
  ".obsidian",
  ".git",
  ".gitignore",
  ".gitattributes",
  ".DS_Store",
  "Thumbs.db",
]);

/**
 * True si la raíz no tiene un Project Vault y solo hay ruido mínimo
 * (carpeta vacía o casi vacía).
 */
export function isEligibleForProjectVaultInit(options: {
  hasProjectProtocol: boolean;
  rootEntryNames: readonly string[];
}): boolean {
  if (options.hasProjectProtocol) return false;
  return options.rootEntryNames.every((name) => {
    const top = name.replace(/\\/g, "/").split("/")[0] ?? name;
    return ROOT_NOISE.has(top);
  });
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
