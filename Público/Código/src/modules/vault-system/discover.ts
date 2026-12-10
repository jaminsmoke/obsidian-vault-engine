import { posix } from "../../core/data/paths/posix";
import type { PathExists, ReadText } from "./git/presence";
import { detectGitPresence } from "./git/presence";
import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  subvaultFolder,
  subvaultProtocolPath,
} from "./model/paths";
import { parseProjectVaultProtocol, parseSubVaultProtocol } from "./protocol/format";
import { validateContainment } from "./model/containment";
import type { ProjectVaultSnapshot, SubVaultRef } from "./model/types";
import { isZoneVisible, publicPublication } from "./model/visibility";

export type DiscoverOptions = {
  /** Raíz del Project Vault (ruta vault Obsidian; "" = raíz). */
  root?: string;
  exists: PathExists;
  readText: ReadText;
};

function joinRoot(root: string, relative: string): string {
  const base = posix(root);
  const rel = posix(relative);
  if (!base) return rel;
  if (!rel) return base;
  return posix(`${base}/${rel}`);
}

/**
 * Descubre el Project Vault: protocolo raíz, subbóvedas tipadas, git y visibilidad.
 * No crea archivos; solo lee.
 */
export function discoverProjectVault(options: DiscoverOptions): ProjectVaultSnapshot | null {
  const root = posix(options.root ?? "");
  const protocolPath = joinRoot(root, PROJECT_VAULT_PROTOCOL_NAME);
  const raw = options.readText(protocolPath);
  if (raw === undefined) return null;

  const protocol = parseProjectVaultProtocol(raw);
  const existsAtRoot: PathExists = (relative) => options.exists(joinRoot(root, relative));
  const readAtRoot: ReadText = (relative) => options.readText(joinRoot(root, relative));
  const git = detectGitPresence(existsAtRoot, readAtRoot);
  const publication = publicPublication(git);

  const subvaults: SubVaultRef[] = [];
  for (const zone of ALL_VAULT_ZONES) {
    for (const type of ALL_VAULT_TYPES) {
      const folder = joinRoot(root, subvaultFolder(zone, type));
      const protoPath = joinRoot(root, subvaultProtocolPath(zone, type));
      const body = options.readText(protoPath);
      if (body === undefined) continue;
      subvaults.push({
        path: folder,
        protocol: parseSubVaultProtocol(body),
      });
    }
  }

  const visible = subvaults.filter((sub) => isZoneVisible(sub.protocol.zone, git));
  const issues = validateContainment(protocol, subvaults);

  return {
    root,
    protocol,
    git,
    publication,
    subvaults,
    visible,
    issues,
  };
}
