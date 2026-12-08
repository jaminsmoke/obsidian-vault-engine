import { MarkdownView, Notice, setIcon, TFile } from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioTool,
  ComposioToolkitStatus,
  JsonSchemaProperty,
} from "../../api/composio";
import { isWriteTool } from "../../blocks/helpers";
import { executionErrorMessage, isExecutionFailed } from "../../blocks/types";
import { isSupported, isVerified, lookupEntry, type CatalogEntry } from "../../lib/catalog";
import { errorMessage } from "../../lib/errors";
import { prettyJson } from "../../lib/json";
import { blockOptions, buildBlockSnippet } from "../../lib/snippet";
import { ConfirmActionModal } from "../modals";
import type { ComposioView } from "../panel";
import type { FieldInput } from "./helpers";

export function renderDetail(this: ComposioView, root: HTMLElement): void {
  const tool = this.tools.find((item) => item.slug === this.selectedSlug) ?? null;
  if (!tool) {
    this.detailOpen = false;
    this.renderTools(root);
    return;
  }

  this.formValues = {};
  this.lastResult = null;

  const back = root.createEl("button", { cls: "composio-back" });
  const backIcon = back.createSpan({ cls: "composio-back-icon" });
  setIcon(backIcon, "chevron-left");
  back.createSpan({ text: "Herramientas" });
  back.onclick = () => {
    this.detailOpen = false;
    void this.render();
  };

  const detail = root.createDiv({ cls: "composio-detail" });
  const titleRow = detail.createDiv({ cls: "composio-detail-title" });
  titleRow.createEl("h3", { text: tool.name || tool.slug });
  if (isWriteTool(tool)) {
    titleRow.createSpan({ cls: "composio-badge is-yellow", text: "Escritura" });
  }

  const meta = [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · ");
  detail.createDiv({ text: meta, cls: "composio-tool-meta" });
  if (tool.description) {
    detail.createEl("p", { text: tool.description, cls: "composio-detail-desc" });
  }

  this.connectionEl = detail.createDiv({ cls: "composio-connect-banner" });
  this.paintConnectionBanner(tool);
  if (tool.toolkit && !tool.no_auth) {
    void this.ensureToolkits()
      .then(() => this.ensureAccounts())
      .then(() => {
        if (this.detailOpen && this.selectedSlug === tool.slug) {
          this.paintConnectionBanner(tool);
        }
      });
  }

  const schema = tool.input_parameters;
  const properties = schema?.properties ?? {};
  const required = new Set(Array.isArray(schema?.required) ? schema.required : []);
  const entries = Object.entries(properties);

  if (entries.length === 0) {
    detail.createEl("p", {
      text: "Esta herramienta no necesita argumentos.",
      cls: "composio-hint",
    });
  } else {
    const form = detail.createDiv({ cls: "composio-form" });
    for (const [key, property] of entries) {
      this.renderField(form, key, property, required.has(key));
    }
  }

  const actions = detail.createDiv({ cls: "composio-detail-actions" });
  const useNote = actions.createEl("button", { text: "Usar nota actual" });
  useNote.onclick = () => void this.useActiveNote();
  const execute = actions.createEl("button", { text: "Ejecutar", cls: "mod-cta" });
  execute.onclick = () => void this.execute(tool);

  const insertRow = detail.createDiv({ cls: "composio-insert" });
  const entry = lookupEntry(this.catalog, tool);
  const options = blockOptions(entry, tool);
  if (options.length) {
    insertRow.createEl("label", { text: "Insertar bloque", cls: "composio-insert-label" });
    const select = insertRow.createEl("select", {
      cls: "composio-insert-type", attr: { "aria-label": "Tipo de bloque" },
    });
    for (const type of options) {
      select.createEl("option", { text: type, value: type });
    }
    const insert = insertRow.createEl("button", { text: "Insertar" });
    insert.onclick = () => void this.insertBlock(tool, entry, select.value);
    if (!isVerified(entry)) {
      insertRow.createSpan({
        cls: "composio-hint",
        text: isSupported(entry)
          ? "Ejemplo documentado. Revisa los argumentos antes de ejecutarlo."
          : "Revisa los argumentos del bloque antes de ejecutarlo.",
      });
    }
  }

  const resultHead = detail.createDiv({ cls: "composio-result-head" });
  resultHead.createSpan({ cls: "composio-result-label", text: "Resultado" });
  this.resultActionsEl = resultHead.createDiv({ cls: "composio-result-actions" });
  const copy = this.resultActionsEl.createEl("button", {
    cls: "composio-ghost-button",
    text: "Copiar",
  });
  copy.disabled = true;
  copy.onclick = () => void this.copyResult();
  const insert = this.resultActionsEl.createEl("button", {
    cls: "composio-ghost-button",
    text: "Insertar",
  });
  insert.disabled = true;
  insert.onclick = () => this.insertResult();

  this.resultEl = detail.createEl("pre", { cls: "composio-result" });
  this.resultEl.setText("Ejecuta la herramienta para ver aquí la respuesta.");
}

export function renderField(
  this: ComposioView,
  parent: HTMLElement,
  key: string,
  property: JsonSchemaProperty,
  required: boolean,
): void {
  const field = parent.createDiv({ cls: "composio-field" });
  field.createEl("label", { text: key + (required ? " *" : "") });
  if (property.description) {
    field.createDiv({ text: property.description, cls: "composio-field-desc" });
  }

  let input: FieldInput;

  if (Array.isArray(property.enum) && property.enum.length > 0) {
    const select = field.createEl("select");
    select.createEl("option", { text: "—", value: "" });
    for (const value of property.enum) {
      select.createEl("option", { text: String(value), value: String(value) });
    }
    if (typeof property.default === "string") select.value = property.default;
    input = select;
  } else if (property.type === "boolean") {
    const checkbox = field.createEl("input", { type: "checkbox" });
    if (property.default === true) checkbox.checked = true;
    input = checkbox;
  } else if (property.type === "number" || property.type === "integer") {
    const number = field.createEl("input", { type: "number" });
    if (typeof property.default === "number") number.value = String(property.default);
    input = number;
  } else if (property.type === "object" || property.type === "array") {
    const textarea = field.createEl("textarea");
    textarea.rows = 3;
    textarea.placeholder = "JSON";
    if (property.default !== undefined) {
      textarea.value = JSON.stringify(property.default, null, 2);
    }
    input = textarea;
  } else {
    const long = /content|body|text|message|markdown|note|description|prompt/i.test(key);
    const text = long
      ? field.createEl("textarea")
      : field.createEl("input", { type: "text" });
    if (long) (text as HTMLTextAreaElement).rows = 4;
    if (typeof property.default === "string") text.value = property.default;
    input = text;
  }

  this.formValues[key] = input;
}

export function collectArgs(this: ComposioView, tool: ComposioTool): Record<string, unknown> {
  const schema = tool.input_parameters;
  const properties = schema?.properties ?? {};
  const required = new Set(Array.isArray(schema?.required) ? schema.required : []);
  const args: Record<string, unknown> = {};

  for (const [key, property] of Object.entries(properties)) {
    const input = this.formValues[key];
    if (!input) continue;
    let raw: string | boolean;
    if (input instanceof HTMLInputElement && input.type === "checkbox") {
      raw = input.checked;
    } else {
      raw = input.value;
    }

    if (typeof raw === "string" && raw.trim() === "") {
      if (required.has(key)) throw new Error(`Falta el campo obligatorio: ${key}`);
      continue;
    }

    if (property.type === "number" || property.type === "integer") {
      const number = Number(raw);
      if (Number.isNaN(number)) throw new Error(`${key} debe ser un número.`);
      args[key] = number;
    } else if (property.type === "boolean") {
      args[key] = Boolean(raw);
    } else if (property.type === "object" || property.type === "array") {
      try {
        args[key] = JSON.parse(String(raw));
      } catch {
        throw new Error(`${key} no es JSON válido.`);
      }
    } else {
      args[key] = raw;
    }
  }

  return args;
}

export async function useActiveNote(this: ComposioView): Promise<void> {
  const file = this.app.workspace.getActiveFile();
  if (!file) {
    new Notice("Abre una nota antes de usar esta acción.");
    return;
  }
  const text = await this.app.vault.read(file);
  let filled = 0;
  for (const [key, input] of Object.entries(this.formValues)) {
    if (!/content|body|text|message|markdown|note|description|prompt/i.test(key)) continue;
    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
      input.value = text;
      filled += 1;
    }
  }
  new Notice(
    filled > 0
      ? `Nota insertada en ${filled} campo(s).`
      : "Esta herramienta no tiene campos de contenido.",
  );
}

export async function execute(this: ComposioView, tool: ComposioTool): Promise<void> {
  const scope = this.plugin.client.accountScope;
  let args: Record<string, unknown>;
  let account: ComposioConnectedAccount | undefined;
  try {
    args = this.collectArgs(tool);
    account = await this.selectedAccount(tool);
    if (scope !== this.plugin.client.accountScope || this.selectedSlug !== tool.slug) return;
  } catch (error) {
    new Notice(errorMessage(error));
    return;
  }

  const write = isWriteTool(tool);
  if (write && !this.plugin.settings.allowWriteActions) {
    this.setResultError(
      "Las acciones de escritura están desactivadas. Actívalas en Ajustes → Panel y bloques.",
    );
    new Notice("Composio: las acciones de escritura están desactivadas en Ajustes.");
    return;
  }

  const run = async (): Promise<void> => {
    this.setResultText("Ejecutando…");
    try {
      if (scope !== this.plugin.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
      if (write && !this.plugin.settings.allowWriteActions) throw new Error("Las acciones de escritura están desactivadas.");
      const result: ComposioExecutionResult = await this.plugin.client.execute(
        tool.slug,
        args,
        account?.id,
      );
      if (isExecutionFailed(result)) throw new Error(executionErrorMessage(result));
      this.lastResult = result;
      this.setResultText(prettyJson(result));
      this.enableResultActions(true);
      new Notice("Composio: herramienta ejecutada.");
    } catch (error) {
      this.lastResult = null;
      this.enableResultActions(false);
      this.setResultError(errorMessage(error));
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  };

  if (write) {
    new ConfirmActionModal(
      this.app, tool.name || tool.slug, args, () => void run(),
      account && this.accountLabel(account),
    ).open();
  } else {
    await run();
  }
}

export function setResultText(this: ComposioView, text: string): void {
  if (!this.resultEl) return;
  this.resultEl.removeClass("is-error");
  this.resultEl.setText(text);
}

export function setResultError(this: ComposioView, text: string): void {
  if (!this.resultEl) return;
  this.resultEl.addClass("is-error");
  this.resultEl.setText(text);
}

export function enableResultActions(this: ComposioView, enabled: boolean): void {
  if (!this.resultActionsEl) return;
  for (const button of Array.from(this.resultActionsEl.querySelectorAll("button"))) {
    button.disabled = !enabled;
  }
}

export async function copyResult(this: ComposioView): Promise<void> {
  if (this.lastResult === null) return;
  try {
    await navigator.clipboard.writeText(prettyJson(this.lastResult));
    new Notice("Composio: resultado copiado.");
  } catch {
    new Notice("Composio: no se pudo copiar el resultado.");
  }
}

export function insertResult(this: ComposioView): void {
  if (this.lastResult === null) {
    new Notice("Ejecuta una herramienta primero.");
    return;
  }
  const view = this.app.workspace.getActiveViewOfType(MarkdownView);
  if (!view) {
    new Notice("Abre una nota para insertar el resultado.");
    return;
  }
  const text = "```json\n" + prettyJson(this.lastResult) + "\n```\n";
  view.editor.replaceSelection(text);
  new Notice("Composio: resultado insertado en la nota.");
}

export async function insertBlock(
  this: ComposioView,
  tool: ComposioTool,
  entry: CatalogEntry | undefined,
  type: string,
): Promise<void> {
  const workspace = this.app.workspace;
  const view = workspace.getActiveViewOfType(MarkdownView) ?? workspace.getMostRecentLeaf()?.view;
  if (!(view instanceof MarkdownView) || !view.file || view.getMode() !== "source") {
    new Notice("Abre una nota para insertar el bloque.");
    return;
  }
  if (!blockOptions(entry, tool).includes(type)) return;
  const scope = this.plugin.client.accountScope;
  const target = view.file;
  let fichaText: string | undefined;
  try {
    const file = entry && this.app.vault.getAbstractFileByPath(entry.path);
    if (file instanceof TFile) fichaText = await this.app.vault.read(file);
  } catch {
    fichaText = undefined;
  }
  let account: ComposioConnectedAccount | undefined;
  try {
    account = await this.selectedAccount(tool, true);
  } catch (error) {
    new Notice(errorMessage(error));
    return;
  }
  if (view.file !== target || scope !== this.plugin.client.accountScope) {
    new Notice("La nota o la conexión cambió. Vuelve a insertar el bloque.");
    return;
  }
  const snippet = buildBlockSnippet(tool, type, entry, fichaText, account?.id);
  const editor = view.editor;
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  const before = from.ch > 0 ? "\n" : "";
  const after = to.ch < editor.getLine(to.line).length ? "\n" : "";
  editor.transaction({
    changes: [{ from, to, text: before + snippet + after }],
  });
  new Notice(`Composio: bloque ${type} insertado.`);
}

export function paintConnectionBanner(this: ComposioView, tool: ComposioTool): void {
  const banner = this.connectionEl;
  if (!banner) return;
  banner.empty();
  banner.removeClass("is-visible");

  const slug = tool.toolkit?.slug;
  if (!slug || tool.no_auth) return;
  const toolkit = this.toolkits.find((item) => item.slug === slug);
  if (toolkit?.is_no_auth) return;

  const accounts = this.accountsFor(slug);
  const name = toolkit?.name || tool.toolkit?.name || slug;
  banner.addClass("is-visible");

  // Conectada no significa cerrada: Composio admite varias cuentas por app
  // (dos buzones de Gmail, por ejemplo) y el botón debe seguir ofreciéndolo.
  if (accounts.length > 0 || (toolkit && this.isConnected(toolkit))) {
    if (accounts.length > 1) {
      const key = this.accountSelectionKey(slug);
      const picker = banner.createEl("select", {
        attr: { "aria-label": "Cuenta para ejecutar en " + name },
      });
      picker.createEl("option", { value: "", text: "Elige la cuenta" });
      for (const account of accounts) {
        const label = this.accountLabel(account);
        const duplicate = accounts.some((item) => item.id !== account.id && this.accountLabel(item) === label);
        picker.createEl("option", { value: account.id, text: duplicate ? `${label} · ${account.id}` : label });
      }
      picker.value = this.accountSelections.get(key) ?? "";
      picker.onchange = () => this.accountSelections.set(key, picker.value);
    } else {
      const accountText = accounts.length
        ? `Cuenta: ${this.accountLabel(accounts[0])}`
        : this.accountsRequest?.scope === this.plugin.client.accountScope
          ? `${name}: cargando cuenta…`
          : `${name}: no se encontró una cuenta activa para este User ID.`;
      banner.createSpan({
        text: accountText,
        cls: "composio-connect-text",
      });
    }
    if (!toolkit) return;
    const add = banner.createEl("button", { text: "Añadir cuenta" });
    add.setAttribute("title", "Conectar otra cuenta en la misma app");
    add.onclick = () => void this.connectFromDetail(toolkit, banner, tool);
    return;
  }

  if (!toolkit) return;
  banner.createSpan({
    text: `${name} no está conectada.`,
    cls: "composio-connect-text",
  });
  const connect = banner.createEl("button", { text: "Conectar", cls: "mod-cta" });
  connect.onclick = () => {
    void this.connectFromDetail(toolkit, banner, tool);
  };
}

export async function connectFromDetail(
  this: ComposioView,
  toolkit: ComposioToolkitStatus,
  banner: HTMLElement,
  tool: ComposioTool,
): Promise<void> {
  banner.empty();
  banner.createSpan({ text: "Abriendo autorización…", cls: "composio-hint" });
  try {
    const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
    banner.empty();
    banner.createSpan({ text: "Esperando autorización…", cls: "composio-hint" });
    const result = await this.plugin.waitForConnection(accountId);
    if (result === "ACTIVE") {
      await this.plugin.includeToolkit(toolkit.slug);
      await this.plugin.refreshTools(true);
    }
    await this.ensureToolkits(true);
    await this.ensureConnectedToolkits(true);
    await this.ensureAccounts(true);
    if (this.detailOpen && this.selectedSlug === tool.slug) {
      this.paintConnectionBanner(tool);
    }
    if (result === "ACTIVE") {
      new Notice(`Composio: ${toolkit.name || toolkit.slug} conectada.`);
    } else {
      new Notice(`Composio: la conexión terminó en estado ${result}.`);
    }
  } catch (error) {
    if (this.detailOpen && this.selectedSlug === tool.slug) {
      this.paintConnectionBanner(tool);
    }
    new Notice(`Composio: ${errorMessage(error)}`);
  }
}
