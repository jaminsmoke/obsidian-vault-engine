import { normalizePath, type App } from "obsidian";
import { ensureFolderTree } from "../../../core/runtime/vault-path";
import {
  planEmptyProjectVault,
  type ScaffoldPlan,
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
): Promise<ScaffoldPlan> {
  const plan = planEmptyProjectVault(options);
  for (const folder of plan.folders) {
    await ensureFolderTree(app.vault, normalizePath(folder));
  }
  for (const file of plan.files) {
    const path = normalizePath(file.path);
    if (app.vault.getAbstractFileByPath(path)) continue;
    const parent = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
    if (parent) await ensureFolderTree(app.vault, parent);
    await app.vault.create(path, file.content);
  }
  return plan;
}
