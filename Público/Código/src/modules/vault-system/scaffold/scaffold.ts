import { normalizePath, type App } from "obsidian";
import { ensureFolderTree } from "../../../core/runtime/vault-path";
import {
  applyScaffoldPlan,
  planEmptyProjectVault,
  type ScaffoldReport,
  type ScaffoldProjectOptions,
} from "./scaffold-plan";

export type { ScaffoldFile, ScaffoldPlan, ScaffoldProjectOptions } from "./scaffold-plan";
export { planEmptyProjectVault } from "./scaffold-plan";

/**
 * Crea en el vault Obsidian el esqueleto vacío del Project Vault.
 * No sobrescribe protocolos existentes.
 */
export async function scaffoldEmptyProjectVault(
  app: App,
  options: ScaffoldProjectOptions,
): Promise<ScaffoldReport> {
  const vault = app.vault;
  return applyScaffoldPlan(planEmptyProjectVault(options), {
    ensureFolder: (path) => ensureFolderTree(vault, normalizePath(path)),
    exists: (path) => vault.adapter.exists(normalizePath(path)),
    isFile: async (path) => (await vault.adapter.stat(normalizePath(path)))?.type === "file",
    create: async (file) => {
      const path = normalizePath(file.path);
      const parent = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
      if (parent) await ensureFolderTree(vault, parent);
      await vault.create(path, file.content);
    },
  });
}
