import { t, type MessageKey } from "../core/i18n";

/** Claves técnicas del panel Details → etiqueta visible. El `title` conserva la clave. */
const FIELD_LABELS: Record<string, MessageKey> = {
  id: "wf.field.id",
  label: "wf.field.label",
  inputs: "wf.field.inputs",
  event: "wf.field.event",
  name: "wf.field.name",
  match: "wf.field.match",
  workflow: "wf.field.workflow",
  value: "wf.field.value",
  args: "wf.field.args",
  paginate: "wf.field.paginate",
  with: "wf.field.with",
  path: "wf.field.path",
  variable: "wf.field.variable",
  template: "wf.field.template",
  folder: "wf.field.folder",
  open: "wf.field.open",
  format: "wf.field.format",
  columns: "wf.field.columns",
  pageSize: "wf.field.pageSize",
  maxPages: "wf.field.maxPages",
  item: "wf.field.item",
  link: "wf.field.link",
  sort: "wf.field.sort",
  op: "wf.field.op",
  debounce: "wf.field.debounce",
  every: "wf.field.every",
  time: "wf.field.time",
  days: "wf.field.days",
};

export function detailsFieldLabel(title: string): { text: string; title?: string } {
  const key = FIELD_LABELS[title];
  if (!key) return { text: title };
  const text = t(key);
  return text === title ? { text } : { text, title };
}

/** Botones en inglés que pinta SecretComponent de Obsidian en Conexión. */
export function localizeSecretButtonLabel(text: string): string | null {
  if (text === "Change") return t("settings.secretChange");
  if (text === "Add") return t("settings.secretAdd");
  return null;
}

export function localizeSecretControl(root: ParentNode): void {
  for (const button of Array.from(root.querySelectorAll("button"))) {
    const next = localizeSecretButtonLabel(button.textContent?.trim() ?? "");
    if (next) button.textContent = next;
  }
}
