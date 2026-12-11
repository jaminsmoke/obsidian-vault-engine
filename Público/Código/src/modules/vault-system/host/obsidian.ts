import type { App, DataAdapter } from "obsidian";
import type { RuleEvalAdapter } from "../evaluation/types";
import { discoverProjectVault } from "../discover";
import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  subvaultProtocolPath,
} from "../model/paths";
import type { ProjectVaultSnapshot } from "../model/types";

function protocolCandidates(): string[] {
  const paths = [PROJECT_VAULT_PROTOCOL_NAME, ".git", ".git/HEAD", ".git/config"];
  for (const zone of ALL_VAULT_ZONES) {
    for (const type of ALL_VAULT_TYPES) {
      paths.push(subvaultProtocolPath(zone, type));
    }
  }
  return paths;
}

/** Descubre el Project Vault leyendo protocolos (y git) vía adapter del vault. */
export async function discoverProjectVaultFromAppAsync(
  app: App,
): Promise<ProjectVaultSnapshot | null> {
  const adapter = app.vault.adapter;
  const existence = new Map<string, boolean>();
  const bodies = new Map<string, string>();

  await Promise.all(
    protocolCandidates().map(async (path) => {
      let ok = Boolean(app.vault.getAbstractFileByPath(path));
      if (!ok) {
        try {
          ok = await adapter.exists(path);
        } catch {
          ok = false;
        }
      }
      existence.set(path, ok);
      if (!ok) return;
      if (path === ".git") return;
      try {
        bodies.set(path, await adapter.read(path));
      } catch {
        // Directorio u otro no legible como texto.
      }
    }),
  );

  const snapshot = discoverProjectVault({
    exists: (path) => existence.get(path) ?? false,
    readText: (path) => bodies.get(path),
  });

  return snapshot;
}

/**
 * Adapter mínimo para evaluar reglas (P219): delega en el `DataAdapter` del
 * vault y expone el `configDir` real, sin asumir su nombre.
 */
export function ruleEvalAdapterForApp(
  app: App,
): RuleEvalAdapter & { getBasePath?: () => string } {
  const adapter = app.vault.adapter as DataAdapter & { getBasePath?: () => string };
  return {
    list: (path) => adapter.list(path),
    read: (path) => adapter.read(path),
    stat: async (path) => {
      const stat = await adapter.stat(path);
      return stat && stat.type === "file" ? { size: stat.size } : null;
    },
    ...(typeof adapter.getBasePath === "function"
      ? { getBasePath: () => (adapter.getBasePath as () => string)() }
      : {}),
    getConfigDir: () => app.vault.configDir,
  };
}
