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

export type ScaffoldReport = {
  created: string[];
  existing: string[];
  failed: { path: string; message: string }[];
  missing: string[];
};

export type ScaffoldHost = {
  ensureFolder: (path: string) => Promise<void>;
  exists: (path: string) => Promise<boolean>;
  isFile: (path: string) => Promise<boolean>;
  create: (file: ScaffoldFile) => Promise<void>;
};

/** Aplica el plan sin sobrescribir y verifica todos los archivos, aunque haya fallos. */
export async function applyScaffoldPlan(plan: ScaffoldPlan, host: ScaffoldHost): Promise<ScaffoldReport> {
  const report: ScaffoldReport = { created: [], existing: [], failed: [], missing: [] };
  for (const folder of plan.folders) {
    try {
      await host.ensureFolder(folder);
    } catch (error) {
      report.failed.push({ path: folder, message: error instanceof Error ? error.message : String(error) });
    }
  }
  for (const file of plan.files) {
    try {
      if (await host.exists(file.path)) {
        if (!(await host.isFile(file.path))) throw new Error("Not a file");
        report.existing.push(file.path);
        continue;
      }
      await host.create(file);
      report.created.push(file.path);
    } catch (error) {
      report.failed.push({ path: file.path, message: error instanceof Error ? error.message : String(error) });
    }
  }
  for (const file of plan.files) {
    try {
      if (!(await host.isFile(file.path))) report.missing.push(file.path);
    } catch (error) {
      report.missing.push(file.path);
      report.failed.push({ path: file.path, message: error instanceof Error ? error.message : String(error) });
    }
  }
  return report;
}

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

/** Archivos del plan que faltan en disco (comprobación de estructura). */
export async function missingScaffoldFiles(
  plan: ScaffoldPlan,
  exists: (path: string) => Promise<boolean>,
): Promise<string[]> {
  const missing: string[] = [];
  for (const file of plan.files) {
    if (!(await exists(file.path))) missing.push(file.path);
  }
  return missing;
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
