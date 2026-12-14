import { posix } from "../../core/data/paths/posix";
import type { PathExists, ReadText } from "./git/presence";
import { detectGitPresence } from "./git/presence";
import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  ZONE_FOLDER,
  subvaultFolder,
  subvaultProtocolPath,
} from "./model/paths";
import { parseProjectVaultProtocol, parseSubVaultProtocol } from "./protocol/format";
import { validateContainment } from "./model/containment";
import type {
  ContainmentIssue,
  ProjectVaultSnapshot,
  SubVaultRef,
} from "./model/types";
import { isZoneVisible, privateRemoteLeak, publicPublication, zoneTracking } from "./model/visibility";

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
  const start = posix(options.root ?? "");
  const protocolPath = joinRoot(start, PROJECT_VAULT_PROTOCOL_NAME);
  const raw = options.readText(protocolPath);
  if (raw === undefined) return null;

  let protocol = parseProjectVaultProtocol(raw);
  // La carpeta real del proyecto manda si quien llama no indicó otra (P273).
  const root = start || posix(protocol.root ?? "");
  if (root) {
    protocol = {
      ...protocol,
      zones: {
        private: joinRoot(root, protocol.zones.private),
        public: joinRoot(root, protocol.zones.public),
      },
    };
  }

  // Los nombres de zona son fijos por protocolo (P172).
  const zoneIssues: ContainmentIssue[] = [];
  const expected = {
    private: joinRoot(root, ZONE_FOLDER.private),
    public: joinRoot(root, ZONE_FOLDER.public),
  };
  if (protocol.zones.private !== expected.private || protocol.zones.public !== expected.public) {
    zoneIssues.push({
      code: "zones_fixed",
      path: protocolPath,
    });
    protocol = {
      ...protocol,
      zones: { ...expected },
    };
  }
  const existsAtRoot: PathExists = (relative) => options.exists(joinRoot(root, relative));
  const readAtRoot: ReadText = (relative) => options.readText(joinRoot(root, relative));
  // P276: el repositorio puede vivir en la raíz del vault y no dentro de la
  // carpeta del proyecto (así está tras la mudanza). Se miran los dos sitios.
  const existsGit: PathExists = (relative) =>
    options.exists(relative) || existsAtRoot(relative);
  const readGit: ReadText = (relative) =>
    options.readText(relative) ?? readAtRoot(relative);
  const git = detectGitPresence(existsGit, readGit);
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
  // P276: un remoto alcanza también la zona privada; se avisa siempre.
  const leakIssues: ContainmentIssue[] = privateRemoteLeak(git)
    ? [{ code: "private_remote", path: protocol.zones.private }]
    : [];
  const issues = [...zoneIssues, ...leakIssues, ...validateContainment(protocol, subvaults)];

  return {
    root,
    protocol,
    git,
    publication,
    tracking: {
      private: zoneTracking("private", git),
      public: zoneTracking("public", git),
    },
    subvaults,
    visible,
    issues,
  };
}
