import { t } from "../../../../../core/i18n";
import { vaultPinLabel } from "../../../kismet/nodes/families/vault";
import { vaultSpec, type VaultPinDecl } from "../../../kismet/nodes/families/vault/ops";
import { formatPinType } from "../../../kismet/nodes/pin-types";
import { pinValueMatches } from "../../../kismet/nodes/pin-values";
import type { VaultNode } from "../../../kismet/nodes/types";
import type { PureOutputs } from "../pure";
import {
  assertVisible, childFolders, fileExists, filesUnder, folderExists, isKnownSubvault, knownSubvaults,
  matchesExtension, matchesPattern, normalizeProjectPath, resolveZoneName, subvaultOfFile, subvaultPath,
  visibleZones, type VaultBrowse,
} from "./model";
import { fileText, frontmatterOf, workflowIdByName, workflowIdOfFile, workflowIdsUnder, workflowScope } from "./read";

function literal(decl: VaultPinDecl, value: unknown): unknown {
  if (value === undefined) return decl.fallback;
  if (!pinValueMatches(decl.type, value)) {
    throw new Error(t("wfe.pinValueType", { pin: vaultPinLabel(decl), type: formatPinType(decl.type) }));
  }
  return value;
}

async function readInputs(node: VaultNode, read: (pin: string) => Promise<unknown>): Promise<Record<string, unknown>> {
  const args: Record<string, unknown> = {};
  for (const decl of vaultSpec(node.op).inputs(node)) {
    const wired = await read(decl.key);
    const value = wired !== undefined ? wired : literal(decl, node.values?.[decl.key]);
    if (value === undefined && !decl.optional) throw new Error(t("wfe.vault.missingInput", { pin: vaultPinLabel(decl) }));
    if (value !== undefined && !pinValueMatches(decl.type, value)) {
      throw new Error(t("wfe.pinValueType", { pin: vaultPinLabel(decl), type: formatPinType(decl.type) }));
    }
    args[decl.key] = value;
  }
  return args;
}

function asPath(value: unknown, pin: string): string {
  if (typeof value !== "string") throw new Error(t("wfe.vault.missingInput", { pin }));
  return value;
}

function requireFolder(view: VaultBrowse, path: string): string {
  const normalized = normalizeProjectPath(path);
  assertVisible(view, normalized);
  if (!folderExists(view, normalized)) throw new Error(t("wfe.vault.notFolder", { path: normalized }));
  return normalized;
}

function requireFile(view: VaultBrowse, path: string): string {
  const normalized = normalizeProjectPath(path);
  assertVisible(view, normalized);
  if (!fileExists(view, normalized)) throw new Error(t("wfe.vault.notFile", { path: normalized }));
  return normalized;
}

function requireZone(view: VaultBrowse, value: unknown): string {
  if (typeof value !== "string") throw new Error(t("wfe.vault.missingInput", { pin: t("wf.vault.pin.zone") }));
  const normalized = normalizeProjectPath(value);
  assertVisible(view, normalized);
  const zone = resolveZoneName(normalized, view.zones);
  if (!zone) throw new Error(t("wfe.vault.unknownZone", { name: normalized }));
  return view.zones[zone];
}

function requireSubvault(view: VaultBrowse, value: unknown): string {
  if (typeof value !== "string") throw new Error(t("wfe.vault.missingInput", { pin: t("wf.vault.pin.subvault") }));
  const normalized = normalizeProjectPath(value);
  assertVisible(view, normalized);
  if (!isKnownSubvault(view, normalized)) throw new Error(t("wfe.vault.notSubvault", { path: normalized }));
  return normalized;
}

/**
 * Evalúa un nodo puro de la cascada (P261). Las listas omiten lo que la zona
 * del workflow no puede ver; pedirlo a propósito da un error claro.
 */
export async function evaluateVaultNode(
  node: VaultNode, read: (pin: string) => Promise<unknown>, view: VaultBrowse,
): Promise<PureOutputs> {
  const args = await readInputs(node, read);
  switch (node.op) {
    case "get-project":
      return { project: "" };
    case "get-zones":
      return { zones: visibleZones(view).map((zone) => view.zones[zone]) };
    case "get-zone": {
      const name = node.name ?? "";
      const zone = resolveZoneName(name, view.zones);
      if (!zone) throw new Error(t("wfe.vault.unknownZone", { name }));
      assertVisible(view, view.zones[zone]);
      return { zone: view.zones[zone] };
    }
    case "get-subvaults": {
      const folder = requireZone(view, args.zone);
      const zone = resolveZoneName(folder, view.zones);
      return { subvaults: zone ? knownSubvaults(view, zone) : [] };
    }
    case "get-subvault": {
      const folder = requireZone(view, args.zone);
      const zone = resolveZoneName(folder, view.zones);
      const kind = node.subvault;
      if (!zone || !kind) throw new Error(t("wfe.vault.unknownSubvault", { name: kind ?? "" }));
      const path = subvaultPath(zone, kind, view.zones);
      if (!knownSubvaults(view, zone).includes(path)) throw new Error(t("wfe.vault.notSubvault", { path }));
      return { subvault: path };
    }
    case "get-root-folder":
      return { folder: requireSubvault(view, args.subvault) };
    case "get-files": {
      const folder = requireFolder(view, asPath(args.folder, t("wf.vault.pin.folder")));
      const matched = filesUnder(view, folder, node.recursive === true).filter((path) => {
        if (node.extension && !matchesExtension(path, node.extension)) return false;
        if (node.pattern && !matchesPattern(path, node.pattern)) return false;
        return true;
      });
      return { files: matched };
    }
    case "get-folders":
      return { folders: childFolders(view, requireFolder(view, asPath(args.folder, t("wf.vault.pin.folder")))) };
    case "get-parent-folder": {
      const file = requireFile(view, asPath(args.file, t("wf.vault.pin.file")));
      const slash = file.lastIndexOf("/");
      if (slash <= 0) throw new Error(t("wfe.vault.notFolder", { path: file }));
      return { folder: file.slice(0, slash) };
    }
    case "get-file-subvault": {
      const file = requireFile(view, asPath(args.file, t("wf.vault.pin.file")));
      const sub = subvaultOfFile(view, file);
      if (!sub) throw new Error(t("wfe.vault.notSubvault", { path: file }));
      return { subvault: sub };
    }
    case "get-file-zone": {
      const file = requireFile(view, asPath(args.file, t("wf.vault.pin.file")));
      const slash = file.indexOf("/");
      return { zone: slash < 0 ? file : file.slice(0, slash) };
    }
    case "find-file": {
      const path = requireFile(view, asPath(args.path, t("wf.vault.pin.path")));
      return { file: path };
    }
    case "find-folder": {
      const path = requireFolder(view, asPath(args.path, t("wf.vault.pin.path")));
      return { folder: path };
    }
    case "read-file":
      return { content: await fileText(view, asPath(args.file, t("wf.vault.pin.file"))) };
    case "get-frontmatter": {
      const content = await fileText(view, asPath(args.file, t("wf.vault.pin.file")));
      if (!view.parseYaml) throw new Error(t("wfe.vault.unavailable"));
      const frontmatter = frontmatterOf(content, view.parseYaml);
      const key = typeof args.key === "string" ? args.key : undefined;
      return { value: key ? frontmatter[key] : undefined, frontmatter };
    }
    case "get-workflows":
      return { workflows: await workflowIdsUnder(view, workflowScope(view, args)) };
    case "get-workflow": {
      if (typeof args.file === "string" && args.file.trim()) return { workflow: await workflowIdOfFile(view, args.file) };
      if (typeof args.id === "string" && args.id.trim()) return { workflow: await workflowIdByName(view, args.id) };
      throw new Error(t("wfe.vault.missingInput", { pin: t("wf.vault.pin.file") }));
    }
    case "create-file":
    case "set-file":
    case "append-file":
    case "set-frontmatter":
    case "move-file":
    case "delete-file":
      throw new Error(t("wfe.pureNoFlow", { id: node.id }));
    default: {
      const _exhaustive: never = node.op;
      throw new Error(t("wfe.vault.op", { id: _exhaustive }));
    }
  }
}
