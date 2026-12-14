import { isRecord, optionalText } from "../../../core/data/guards";
import { t } from "../../../core/i18n";
import {
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  VAULT_SYSTEM_FORMAT_VERSION,
  ZONE_FOLDER,
} from "../model/paths";
import { parseOptionalVaultRules } from "./rules";
import type {
  OptionalVaultRules,
  ProjectVaultProtocol,
  PublicAccess,
  SubVaultProtocol,
  VaultType,
  VaultZone,
} from "../model/types";

const VAULT_TYPES = new Set<VaultType>(["documental", "codigo", "logica"]);
const VAULT_ZONES = new Set<VaultZone>(["private", "public"]);
const PUBLIC_ACCESS = new Set<PublicAccess>(["deny", "allow"]);

function requiredText(value: unknown, field: string, file: string): string {
  const text = optionalText(value);
  if (!text) throw new Error(t("vs.missingField", { file, field }));
  return text;
}

function parseVersion(data: Record<string, unknown>, file: string): number {
  const version = data.vaultSystemVersion;
  if (version !== VAULT_SYSTEM_FORMAT_VERSION) {
    throw new Error(t("vs.version", { file, version: String(VAULT_SYSTEM_FORMAT_VERSION) }));
  }
  return version;
}

export function parseProjectVaultProtocol(raw: string): ProjectVaultProtocol {
  let data: unknown;
  try {
    data = JSON.parse(raw) as unknown;
  } catch {
    throw new Error(t("vs.invalidJson", { file: PROJECT_VAULT_PROTOCOL_NAME }));
  }
  if (!isRecord(data)) throw new Error(t("vs.notObject", { file: PROJECT_VAULT_PROTOCOL_NAME }));

  parseVersion(data, PROJECT_VAULT_PROTOCOL_NAME);
  if (data.kind !== "project-vault") {
    throw new Error(t("vs.kind", { file: PROJECT_VAULT_PROTOCOL_NAME, kind: "project-vault" }));
  }

  const zonesRaw = data.zones;
  if (!isRecord(zonesRaw)) {
    throw new Error(t("vs.missingField", { file: PROJECT_VAULT_PROTOCOL_NAME, field: "zones" }));
  }

  const protocol: ProjectVaultProtocol = {
    vaultSystemVersion: VAULT_SYSTEM_FORMAT_VERSION,
    kind: "project-vault",
    id: requiredText(data.id, "id", PROJECT_VAULT_PROTOCOL_NAME),
    title: requiredText(data.title, "title", PROJECT_VAULT_PROTOCOL_NAME),
    zones: {
      private: requiredText(zonesRaw.private, "zones.private", PROJECT_VAULT_PROTOCOL_NAME),
      public: requiredText(zonesRaw.public, "zones.public", PROJECT_VAULT_PROTOCOL_NAME),
    },
  };

  const root = parseProjectRoot(data.root);
  if (root) protocol.root = root;

  const rules = parseOptionalVaultRules(data.rules);
  if (rules) protocol.rules = rules;

  const zoneRulesRaw = data.zoneRules;
  if (isRecord(zoneRulesRaw)) {
    const privateRules = parseOptionalVaultRules(zoneRulesRaw.private);
    const publicRules = parseOptionalVaultRules(zoneRulesRaw.public);
    if (privateRules || publicRules) {
      const zoneRules: NonNullable<ProjectVaultProtocol["zoneRules"]> = {};
      if (privateRules) zoneRules.private = privateRules;
      if (publicRules) zoneRules.public = publicRules;
      protocol.zoneRules = zoneRules;
    }
  }

  return protocol;
}

/**
 * Comprueba una carpeta de proyecto: relativa, sin `..`, sin barras invertidas
 * y sin barra inicial ni final (P273).
 */
export function parseProjectRoot(value: unknown): string | undefined {
  const text = optionalText(value);
  if (!text) return undefined;
  const clean = text.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const valid = clean.length > 0 && clean.length <= 120 && !clean.split("/").some(
    (segment) => !segment || segment === "." || segment === ".." || /[:*?"<>|]/.test(segment),
  );
  if (!valid) throw new Error(t("vs.badRoot", { file: PROJECT_VAULT_PROTOCOL_NAME, value: text }));
  return clean;
}

/** Quita el prefijo `root` de una ruta de zona antes de serializar (P273). */
function stripRoot(root: string, path: string): string {
  const base = `${root}/`;
  return path === root ? "" : path.startsWith(base) ? path.slice(base.length) : path;
}

export function serializeProjectVaultProtocol(protocol: ProjectVaultProtocol): string {
  const root = protocol.root;
  const out = root
    ? {
      ...protocol,
      zones: {
        private: stripRoot(root, protocol.zones.private),
        public: stripRoot(root, protocol.zones.public),
      },
    }
    : protocol;
  return `${JSON.stringify(out, null, 2)}\n`;
}

export function defaultProjectVaultProtocol(id: string, title: string): ProjectVaultProtocol {
  return {
    vaultSystemVersion: VAULT_SYSTEM_FORMAT_VERSION,
    kind: "project-vault",
    id,
    title,
    zones: {
      private: ZONE_FOLDER.private,
      public: ZONE_FOLDER.public,
    },
  };
}

export function parseSubVaultProtocol(raw: string): SubVaultProtocol {
  let data: unknown;
  try {
    data = JSON.parse(raw) as unknown;
  } catch {
    throw new Error(t("vs.invalidJson", { file: SUBVAULT_PROTOCOL_NAME }));
  }
  if (!isRecord(data)) throw new Error(t("vs.notObject", { file: SUBVAULT_PROTOCOL_NAME }));

  parseVersion(data, SUBVAULT_PROTOCOL_NAME);
  if (data.kind !== "subvault") {
    throw new Error(t("vs.kind", { file: SUBVAULT_PROTOCOL_NAME, kind: "subvault" }));
  }

  const type = requiredText(data.type, "type", SUBVAULT_PROTOCOL_NAME);
  if (!VAULT_TYPES.has(type as VaultType)) {
    throw new Error(t("vs.badType", { file: SUBVAULT_PROTOCOL_NAME, type }));
  }

  const zone = requiredText(data.zone, "zone", SUBVAULT_PROTOCOL_NAME);
  if (!VAULT_ZONES.has(zone as VaultZone)) {
    throw new Error(t("vs.badZone", { file: SUBVAULT_PROTOCOL_NAME, zone }));
  }

  const protocol: SubVaultProtocol = {
    vaultSystemVersion: VAULT_SYSTEM_FORMAT_VERSION,
    kind: "subvault",
    type: type as VaultType,
    zone: zone as VaultZone,
    title: requiredText(data.title, "title", SUBVAULT_PROTOCOL_NAME),
  };

  const access = optionalText(data.publicAccess);
  if (access) {
    if (!PUBLIC_ACCESS.has(access as PublicAccess)) {
      throw new Error(t("vs.badPublicAccess", { file: SUBVAULT_PROTOCOL_NAME, value: access }));
    }
    protocol.publicAccess = access as PublicAccess;
  }

  const rules = parseOptionalVaultRules(data.rules);
  if (rules) {
    const cleaned: OptionalVaultRules = { ...rules };
    // publicAccess tipado manda; no duplicar en rules si ya está en el campo.
    if (protocol.publicAccess !== undefined) delete cleaned.publicAccess;
    if (cleaned.title === protocol.title) delete cleaned.title;
    if (Object.keys(cleaned).length > 0) protocol.rules = cleaned;
  }

  return protocol;
}

export function serializeSubVaultProtocol(protocol: SubVaultProtocol): string {
  return `${JSON.stringify(protocol, null, 2)}\n`;
}

export function defaultSubVaultProtocol(
  zone: VaultZone,
  type: VaultType,
  title: string,
): SubVaultProtocol {
  const protocol: SubVaultProtocol = {
    vaultSystemVersion: VAULT_SYSTEM_FORMAT_VERSION,
    kind: "subvault",
    type,
    zone,
    title,
  };
  if (zone === "private" && type === "logica") {
    protocol.publicAccess = "deny";
  }
  return protocol;
}
