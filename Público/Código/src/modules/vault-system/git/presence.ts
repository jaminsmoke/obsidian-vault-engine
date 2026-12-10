import type { GitPresence } from "../model/types";

export type PathExists = (relativePath: string) => boolean;
export type ReadText = (relativePath: string) => string | undefined;

const REMOTE_SECTION = /\[remote\s+"/i;

/**
 * Detecta si la raíz del Project Vault tiene git y si hay remoto configurado.
 * `exists` / `readText` son relativos a la raíz (inyectables para tests y Obsidian).
 */
export function detectGitPresence(exists: PathExists, readText?: ReadText): GitPresence {
  const hasGitDir = exists(".git") || exists(".git/HEAD");
  if (!hasGitDir) return "none";

  const config = readText?.(".git/config");
  if (config && REMOTE_SECTION.test(config)) return "remote";
  return "local";
}
