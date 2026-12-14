import type { App, DataAdapter } from "obsidian";
import type { RuleEvalAdapter } from "../evaluation/types";
import { discoverProjectVault } from "../discover";
import { parseProjectVaultProtocol } from "../protocol/format";
import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  subvaultProtocolPath,
} from "../model/paths";
import type { ProjectVaultSnapshot } from "../model/types";

/** Rutas a precargar; con `root`, las de zona van bajo esa carpeta (P273). */
function protocolCandidates(root = ""): string[] {
  // El protocolo y git se quedan siempre en la raíz del vault.
  const paths = [PROJECT_VAULT_PROTOCOL_NAME, ".git", ".git/HEAD", ".git/config"];
  const base = root ? `${root}/` : "";
  for (const zone of ALL_VAULT_ZONES) {
    for (const type of ALL_VAULT_TYPES) {
      paths.push(`${base}${subvaultProtocolPath(zone, type)}`);
    }
  }
  return paths;
}

/** Carpeta real del proyecto según el protocolo; vacía si no hay o no se lee. */
async function projectRootOf(adapter: DataAdapter): Promise<string> {
  try {
    const protocol = parseProjectVaultProtocol(await adapter.read(PROJECT_VAULT_PROTOCOL_NAME));
    return protocol.root ?? "";
  } catch {
    return "";
  }
}

/** Descubre el Project Vault leyendo protocolos (y git) vía adapter del vault. */
export async function discoverProjectVaultFromAppAsync(
  app: App,
): Promise<ProjectVaultSnapshot | null> {
  const adapter = app.vault.adapter;
  const existence = new Map<string, boolean>();
  const bodies = new Map<string, string>();
  // Primero la carpeta del proyecto: define dónde están las subbóvedas (P273).
  const root = await projectRootOf(adapter);

  await Promise.all(
    protocolCandidates(root).map(async (path) => {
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
