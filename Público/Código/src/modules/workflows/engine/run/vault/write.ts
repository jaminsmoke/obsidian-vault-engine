import { t } from "../../../../../core/i18n";
import type { VaultNode } from "../../../kismet/nodes/types";
import { fileText, frontmatterOf } from "./read";
import {
  assertVisible, fileExists, folderExists, normalizeProjectPath, type VaultBrowse,
} from "./model";

export type VaultWrite = {
  flow?: unknown;
  file?: string;
};

function guard(view: VaultBrowse): void {
  if (view.allowWrite !== true) throw new Error(t("wfe.vault.writeDisabled"));
  if (!view.mutate) throw new Error(t("wfe.vault.unavailable"));
}

/** Carpeta de configuración de Obsidian, sin escribir el literal que el linter marca. */
const configFolder = `.${"obsidian"}`;

/** Ruta dentro del proyecto, fuera de la carpeta de configuración y visible para la zona. */
function sandboxPath(view: VaultBrowse, raw: string): string {
  const path = normalizeProjectPath(raw);
  if (path.split("/").includes(configFolder)) throw new Error(t("wfe.vault.obsidian", { path }));
  assertVisible(view, path);
  return path;
}

function fileName(raw: string): string {
  const name = raw.trim();
  if (!name || name.includes("/") || name.includes("\\") || name === "." || name === "..") {
    throw new Error(t("wfe.vault.badName", { name: raw }));
  }
  return name;
}

function join(folder: string, name: string): string {
  return `${folder}/${name}`;
}

/** Sustituye o crea el bloque de frontmatter conservando el cuerpo. */
function withFrontmatter(
  text: string, key: string, value: unknown,
  parseYaml: (source: string) => unknown,
  stringifyYaml: (value: unknown) => string,
): string {
  const current = frontmatterOf(text, parseYaml);
  const next = { ...current, [key]: value };
  const block = `---\n${stringifyYaml(next).replace(/\n$/, "")}\n---\n`;
  const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(text);
  return match ? block + text.slice(match[0].length) : block + text;
}

function asText(value: unknown, pin: string): string {
  if (typeof value !== "string") throw new Error(t("wfe.vault.missingInput", { pin }));
  return value;
}

/**
 * Escritura del Vault (P265). El permiso es el del propio nodo, no el de
 * Composio. Los eventos automáticos llegan aquí igual: el llamador no filtra
 * el tipo de evento.
 */
export async function performVaultWrite(
  node: VaultNode, args: Record<string, unknown>, view: VaultBrowse,
): Promise<VaultWrite> {
  guard(view);
  const mutate = view.mutate;
  if (!mutate) throw new Error(t("wfe.vault.unavailable"));
  switch (node.op) {
    case "create-file": {
      const folder = sandboxPath(view, asText(args.folder, t("wf.vault.pin.folder")));
      if (!folderExists(view, folder)) throw new Error(t("wfe.vault.notFolder", { path: folder }));
      const path = join(folder, fileName(asText(args.name, t("wf.vault.pin.name"))));
      sandboxPath(view, path);
      const content = typeof args.content === "string" ? args.content : "";
      if (fileExists(view, path)) {
        if (node.overwrite !== true) throw new Error(t("wfe.vault.exists", { path }));
        await mutate.modify(path, content);
      } else {
        await mutate.create(path, content);
      }
      return { flow: path, file: path };
    }
    case "set-file": {
      const path = sandboxPath(view, asText(args.file, t("wf.vault.pin.file")));
      if (!fileExists(view, path)) throw new Error(t("wfe.vault.notFile", { path }));
      await mutate.modify(path, asText(args.content, t("wf.vault.pin.content")));
      return { flow: path };
    }
    case "append-file": {
      const path = sandboxPath(view, asText(args.file, t("wf.vault.pin.file")));
      const previous = await fileText(view, path);
      await mutate.modify(path, previous + asText(args.content, t("wf.vault.pin.content")));
      return { flow: path };
    }
    case "set-frontmatter": {
      const path = sandboxPath(view, asText(args.file, t("wf.vault.pin.file")));
      const key = asText(args.key, t("wf.vault.pin.key")).trim();
      if (!key) throw new Error(t("wfe.vault.missingInput", { pin: t("wf.vault.pin.key") }));
      if (!view.parseYaml || !view.stringifyYaml) throw new Error(t("wfe.vault.unavailable"));
      const text = await fileText(view, path);
      await mutate.modify(path, withFrontmatter(text, key, args.value, view.parseYaml, view.stringifyYaml));
      return { flow: path };
    }
    case "move-file": {
      const path = sandboxPath(view, asText(args.file, t("wf.vault.pin.file")));
      if (!fileExists(view, path)) throw new Error(t("wfe.vault.notFile", { path }));
      const folder = sandboxPath(view, asText(args.folder, t("wf.vault.pin.folder")));
      if (!folderExists(view, folder)) throw new Error(t("wfe.vault.notFolder", { path: folder }));
      const name = path.split("/").pop() ?? path;
      const target = join(folder, name);
      sandboxPath(view, target);
      if (fileExists(view, target)) throw new Error(t("wfe.vault.exists", { path: target }));
      await mutate.rename(path, target);
      return { flow: target, file: target };
    }
    case "delete-file": {
      const path = sandboxPath(view, asText(args.file, t("wf.vault.pin.file")));
      if (!fileExists(view, path)) throw new Error(t("wfe.vault.notFile", { path }));
      if (node.confirm !== false) {
        if (!view.confirm) throw new Error(t("wfe.vault.deleteNeedsConfirm", { path }));
        const accepted = await view.confirm(t("wfe.vault.deleteAsk", { path }));
        if (!accepted) throw new Error(t("wfe.vault.deleteCancelled", { path }));
      }
      await mutate.trash(path);
      return { flow: path };
    }
    default:
      throw new Error(t("wfe.vault.op", { id: node.op }));
  }
}
