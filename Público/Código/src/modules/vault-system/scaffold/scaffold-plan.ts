import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  TYPE_FOLDER,
  subvaultFolder,
  subvaultProtocolPath,
} from "../model/paths";
import { defaultProjectVaultGitignore } from "./gitignore-template";
import {
  defaultProjectVaultProtocol,
  defaultSubVaultProtocol,
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "../protocol/format";
export type ScaffoldFile = {
  path: string;
  content: string;
};

export type ScaffoldPlan = {
  folders: string[];
  files: ScaffoldFile[];
};

export type ScaffoldProjectOptions = {
  id: string;
  title: string;
  /** Raíz relativa dentro del vault Obsidian ("" = raíz abierta). */
  root?: string;
};

function joinRoot(root: string, relative: string): string {
  const base = root.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const rel = relative.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  if (!base) return rel;
  if (!rel) return base;
  return `${base}/${rel}`;
}

/** Plan de esqueleto vacío: carpetas + protocolos mínimos (sin contenido). */
export function planEmptyProjectVault(options: ScaffoldProjectOptions): ScaffoldPlan {
  const root = options.root?.trim() ?? "";
  const folders: string[] = [];
  const files: ScaffoldFile[] = [];

  files.push({
    path: joinRoot(root, PROJECT_VAULT_PROTOCOL_NAME),
    content: serializeProjectVaultProtocol(
      defaultProjectVaultProtocol(options.id, options.title),
    ),
  });

  files.push({
    path: joinRoot(root, ".gitignore"),
    content: defaultProjectVaultGitignore(),
  });

  for (const zone of ALL_VAULT_ZONES) {
    for (const type of ALL_VAULT_TYPES) {
      const folder = joinRoot(root, subvaultFolder(zone, type));
      folders.push(folder);
      files.push({
        path: joinRoot(root, subvaultProtocolPath(zone, type)),
        content: serializeSubVaultProtocol(
          defaultSubVaultProtocol(zone, type, TYPE_FOLDER[type]),
        ),
      });
    }
  }

  return { folders, files };
}
