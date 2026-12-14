import { parseYaml, stringifyYaml, type App } from "obsidian";
import { posix } from "../../../../../core/data/paths/posix";
import { t } from "../../../../../core/i18n";
import {
  ALL_VAULT_TYPES, ALL_VAULT_ZONES, effectivePublicAccessForPath, type ProjectVaultSnapshot,
} from "../../../../vault-system";
import { markSelfWrite } from "../../triggers/self-writes";
import { defaultZoneFolders, subvaultPath, type VaultBrowse } from "./model";

/**
 * Listado vivo del vault de Obsidian más el protocolo, para los nodos de
 * navegación. Las subbóvedas salen del snapshot y de las carpetas que ya
 * coinciden con el protocolo, para no depender de un `vault.json` a medias.
 */
export function vaultBrowseFor(app: App, actorPath: string, snapshot: ProjectVaultSnapshot | null): VaultBrowse {
  const zones = snapshot
    ? { private: snapshot.protocol.zones.private, public: snapshot.protocol.zones.public }
    : defaultZoneFolders();
  const entries = [
    ...app.vault.getAllFolders().map((folder) => ({ path: folder.path, kind: "folder" as const })),
    ...app.vault.getFiles().map((file) => ({ path: file.path, kind: "file" as const })),
  ];
  const declared = new Set((snapshot?.subvaults ?? []).map((sub) => posix(sub.path)));
  const folders = new Set(entries.filter((entry) => entry.kind === "folder").map((entry) => posix(entry.path)));
  for (const zone of ALL_VAULT_ZONES) {
    for (const type of ALL_VAULT_TYPES) {
      const path = subvaultPath(zone, type, zones);
      if (folders.has(path)) declared.add(path);
    }
  }
  return {
    actorPath,
    publicAccess: snapshot ? effectivePublicAccessForPath(snapshot, actorPath) : "deny",
    zones,
    subvaults: [...declared],
    entries,
    read: async (path) => {
      const file = app.vault.getFileByPath(path);
      if (!file) throw new Error(t("wfe.vault.notFile", { path }));
      return app.vault.cachedRead(file);
    },
    parseYaml: (source) => parseYaml(source) as unknown,
    stringifyYaml: (value) => stringifyYaml(value),
    mutate: {
      // P266: cada escritura se marca para que no dispare su propia suscripción.
      create: async (path, content) => {
        markSelfWrite(path);
        await app.vault.create(path, content);
      },
      modify: async (path, content) => {
        const file = app.vault.getFileByPath(path);
        if (!file) throw new Error(t("wfe.vault.notFile", { path }));
        markSelfWrite(path);
        await app.vault.modify(file, content);
      },
      rename: async (path, to) => {
        const file = app.vault.getFileByPath(path);
        if (!file) throw new Error(t("wfe.vault.notFile", { path }));
        markSelfWrite(path);
        markSelfWrite(to);
        await app.vault.rename(file, to);
      },
      trash: async (path) => {
        const file = app.vault.getFileByPath(path);
        if (!file) throw new Error(t("wfe.vault.notFile", { path }));
        markSelfWrite(path);
        await app.fileManager.trashFile(file);
      },
    },
  };
}
