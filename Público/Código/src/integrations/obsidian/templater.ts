import { asText, getByPath } from "../../core/data";
import { isRecord } from "../../core/data/guards";
import { t } from "../../core/i18n";
import { errorMessage } from "../../core/runtime/errors";
import { hasIntegrationConsent, pluginState, TEMPLATER_PLUGIN_ID } from "./plugins";

/** Permisos mínimos; el opt-in usa el id del plugin. */
export type TemplaterConsent = { integrations: Record<string, boolean> };

export type TemplaterCreateOptions = {
  /** Ruta de la plantilla en el vault. */
  template: string;
  /** Elemento actual; alimenta `{{item.*}}` y `{{data}}`. */
  item: unknown;
  /** Parámetros del workflow; alimentan `{{input.*}}`. */
  vars?: Record<string, unknown>;
  folder?: string;
  name?: string;
  open?: boolean;
};

type TemplaterApi = {
  create_new_note_from_template: (
    template: string,
    folder?: string,
    filename?: string,
    open?: boolean,
  ) => Promise<unknown>;
};

type VaultLike = {
  getFileByPath: (path: string) => { path: string } | null;
  read: (file: { path: string }) => Promise<string>;
};

const placeholder = /\{\{\s*(item(?:\.[^}]+)?|input\.[^}]+|data)\s*\}\}/g;

function json(value: unknown): string {
  if (value === undefined) return "";
  try {
    return JSON.stringify(value, null, 2) ?? "";
  } catch {
    return asText(value);
  }
}

/** Sustituye los marcadores de Composio y, si `escapeTags`, neutraliza `<%` de Templater. */
export function renderTemplaterText(
  text: string,
  item: unknown,
  vars: Record<string, unknown> = {},
  escapeTags = false,
): string {
  const safe = (value: string): string => escapeTags ? value.replace(/<%/g, "&lt;%") : value;
  return text.replace(placeholder, (_match, expression: string) => {
    if (expression === "data") return safe(json(item));
    if (expression === "item") return safe(json(item));
    if (expression.startsWith("item.")) {
      const path = expression.slice("item.".length);
      const value = getByPath(item, path);
      if (value === undefined) throw new Error(t("wfe.templaterItemMissing", { path }));
      return safe(asText(value));
    }
    const name = expression.slice("input.".length);
    if (!(name in vars)) throw new Error(t("wfe.paramNotInStart", { name }));
    return safe(asText(vars[name]));
  });
}

function apiOf(app: unknown): TemplaterApi | null {
  if (typeof app !== "object" || app === null) return null;
  const manager = (app as { plugins?: unknown }).plugins;
  if (!isRecord(manager)) return null;
  const entries = manager.plugins;
  if (!isRecord(entries)) return null;
  const plugin = entries[TEMPLATER_PLUGIN_ID];
  if (!isRecord(plugin)) return null;
  const templater = plugin.templater;
  if (!isRecord(templater)) return null;
  const create = templater.create_new_note_from_template;
  if (typeof create !== "function") return null;
  return {
    create_new_note_from_template: (template, folder, filename, open) => {
      const callable = create as (...args: unknown[]) => unknown;
      const result: unknown = Reflect.apply(callable, templater, [template, folder, filename, open]);
      return Promise.resolve(result);
    },
  };
}

function vaultOf(app: unknown): VaultLike | null {
  if (typeof app !== "object" || app === null) return null;
  const vault = (app as { vault?: unknown }).vault;
  if (!isRecord(vault)) return null;
  if (typeof vault.getFileByPath !== "function" || typeof vault.read !== "function") return null;
  return vault as unknown as VaultLike;
}

/** Crea una nota desde una plantilla de Templater con los datos del nodo. */
export async function createNoteFromTemplate(
  app: unknown,
  settings: TemplaterConsent,
  options: TemplaterCreateOptions,
): Promise<string> {
  if (!hasIntegrationConsent(settings, TEMPLATER_PLUGIN_ID)) {
    throw new Error(t("wfe.templaterNoConsent"));
  }
  if (pluginState(app, TEMPLATER_PLUGIN_ID) !== "enabled") {
    throw new Error(t("wfe.templaterMissing"));
  }
  const api = apiOf(app);
  if (!api) throw new Error(t("wfe.templaterMissing"));
  const vault = vaultOf(app);
  if (!vault) throw new Error(t("wfe.templaterMissing"));

  const file = vault.getFileByPath(options.template);
  if (!file) throw new Error(t("wfe.templaterNoTemplate", { template: options.template }));

  let content: string;
  try {
    content = await vault.read(file);
  } catch (error) {
    throw new Error(t("wfe.templaterCreate", { message: errorMessage(error) }), { cause: error });
  }

  const rendered = renderTemplaterText(content, options.item, options.vars, true);
  const name = options.name === undefined
    ? undefined
    : renderTemplaterText(options.name, options.item, options.vars);
  if (name !== undefined && !name.trim()) throw new Error(t("wfe.templaterEmptyName"));
  const folder = options.folder
    ? renderTemplaterText(options.folder, options.item, options.vars)
    : undefined;

  let created: unknown;
  try {
    created = await api.create_new_note_from_template(
      rendered,
      folder,
      name,
      options.open ?? false,
    );
  } catch (error) {
    throw new Error(t("wfe.templaterCreate", { message: errorMessage(error) }), { cause: error });
  }
  if (!isRecord(created) || typeof created.path !== "string") {
    throw new Error(t("wfe.templaterBadResult"));
  }
  return created.path;
}
