import type { ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { ConfirmActionModal } from "../../../../ui/modals";
import { isWriteTool } from "../../../../integrations/others/composio/tools/tool-kind";
import { asText, formOptions, templateKeys } from "../shared/helpers";
import type { FormOption } from "../shared/helpers";
import { loadCachedResult } from "../../load-cache";
import {
  executionErrorMessage,
  isExecutionFailed,
  type ComposioFormField,
} from "../shared/types";
import type { BaseComposioFrame } from "../base/base";
import { runDataviewQuery } from "../../../../integrations/obsidian/dataview";
import { dataviewFormOptions } from "./options";
import { FormFieldError, formFieldValue } from "./values";

export type DynamicFormField = {
  field: ComposioFormField;
  select: HTMLSelectElement;
  status: HTMLElement;
};

export async function renderForm(this: BaseComposioFrame, root: HTMLElement): Promise<void> {
  if (this.config.description) {
    root.createDiv({ text: this.config.description, cls: "composio-block-desc" });
  }

  let tool: ComposioTool;
  try {
    tool = await this.getTool();
  } catch (error) {
    root.createDiv({ text: errorMessage(error), cls: "composio-block-error" });
    return;
  }

  const write = isWriteTool(tool);
  if (write && !this.plugin.settings.allowWriteActions) {
    root.createDiv({
      text: t("block.writeDisabled"),
      cls: "composio-hint",
    });
    return;
  }

  const fields = Array.isArray(this.config.fields) ? this.config.fields : [];
  if (fields.length === 0) {
    root.createDiv({
      text: t("block.formNeedFields"),
      cls: "composio-block-error",
    });
    return;
  }

  const form = root.createDiv({ cls: "composio-block-form" });
  const inputs: Record<
    string,
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  > = {};
  const dynamicFields: DynamicFormField[] = [];

  for (const field of fields) {
    if (!field?.key) continue;
    const wrapper = form.createDiv({ cls: "composio-field" });
    const id = `composio-form-${crypto.randomUUID()}`;
    const label = wrapper.createEl("label", { text: field.label || field.key, attr: { for: id } });
    const type = field.type ?? "text";
    const description = [`${id}-error`];
    let input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

    if (type === "select") {
      const select = wrapper.createEl("select");
      select.createEl("option", { text: "—", value: "" });
      for (const option of field.options ?? []) {
        select.createEl("option", { text: asText(option), value: asText(option) });
      }
      if (field.default !== undefined) select.value = asText(field.default);
      if (field.optionsFrom?.tool || field.optionsFrom?.dataview) {
        const status = wrapper.createSpan({
          text: t("block.loadingOptions"),
          cls: "composio-field-status",
          attr: { id: `${id}-options`, role: "status" },
        });
        description.push(status.id);
        dynamicFields.push({ field, select, status });
      }
      input = select;
    } else if (type === "textarea" || type === "json") {
      const textarea = wrapper.createEl("textarea");
      textarea.rows = 3;
      if (field.placeholder || type === "json") textarea.placeholder = field.placeholder || "JSON";
      if (field.default !== undefined) textarea.value = asText(field.default);
      input = textarea;
    } else if (type === "number") {
      const number = wrapper.createEl("input", { type: "number" });
      if (field.placeholder) number.placeholder = field.placeholder;
      if (field.default !== undefined) number.value = asText(field.default);
      input = number;
    } else if (type === "date") {
      const date = wrapper.createEl("input", { type: "date" });
      if (field.default !== undefined) date.value = asText(field.default);
      input = date;
    } else if (type === "checkbox") {
      const checkbox = wrapper.createEl("input", { type: "checkbox" });
      checkbox.checked = field.default === true;
      input = checkbox;
    } else {
      const text = wrapper.createEl("input", { type: "text" });
      if (field.placeholder) text.placeholder = field.placeholder;
      if (field.default !== undefined) text.value = asText(field.default);
      input = text;
    }
    input.addClass("composio-form-input");
    input.id = id;
    input.required = type !== "checkbox" && field.required === true;
    if (input.required) label.createSpan({ text: " *", attr: { "aria-hidden": "true" } });
    const error = wrapper.createSpan({ cls: "composio-field-error", attr: { id: `${id}-error`, role: "status" } });
    input.setAttribute("aria-describedby", description.join(" "));
    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      error.empty();
    });
    inputs[field.key] = input;
  }

  for (const item of dynamicFields) {
    this.bindDynamicOptions(item, inputs);
    void this.loadDynamicOptions(item, inputs);
  }

  const actions = root.createDiv({ cls: "composio-block-actions" });
  const submit = actions.createEl("button", {
    text: this.config.submit || t("block.submit"),
    cls: "mod-cta",
  });
  const resultEl = this.createResultArea(root);

  submit.onclick = () => {
    void this.runForm(tool, write, fields, inputs, submit, resultEl);
  };
}

export function collectForm(
  this: BaseComposioFrame,
  fields: ComposioFormField[],
  inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const field of fields) {
    const input = inputs[field.key];
    if (!input) continue;
    if (input instanceof HTMLInputElement && input.type === "checkbox") {
      values[field.key] = input.checked;
      continue;
    }
    const value = formFieldValue(input.value, field);
    if (value === undefined) continue;
    values[field.key] = value;
  }
  return values;
}

export function bindDynamicOptions(
  this: BaseComposioFrame,
  item: DynamicFormField,
  inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
): void {
  const source = item.field.optionsFrom;
  if (!source) return;
  for (const key of templateKeys(source.args ?? {})) {
    const dependency = inputs[key];
    if (!dependency) continue;
    dependency.addEventListener("change", () => {
      item.select.value = "";
      void this.loadDynamicOptions(item, inputs, false);
    });
  }
}

export async function formContext(
  this: BaseComposioFrame,
  inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
): Promise<Record<string, unknown>> {
  const fixed = (await this.resolveValue(this.config.args ?? {})) as Record<
    string,
    unknown
  >;
  const values: Record<string, unknown> = {};
  for (const [key, input] of Object.entries(inputs)) {
    if (input instanceof HTMLInputElement && input.type === "checkbox") {
      values[key] = input.checked;
      continue;
    }
    const raw = input.value.trim();
    if (!raw) continue;
    values[key] =
      input instanceof HTMLInputElement && input.type === "number" ? Number(raw) : raw;
  }
  return { ...fixed, ...values };
}

export async function loadDynamicOptions(
  this: BaseComposioFrame,
  item: DynamicFormField,
  inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  preserve = true,
): Promise<void> {
  const source = item.field.optionsFrom;
  if (!source?.tool && !source?.dataview) return;
  const request = ++this.dynamicOptionsRequest;
  item.select.dataset.optionsRequest = String(request);
  const previous = preserve ? item.select.value : "";
  item.select.disabled = true;
  item.status.removeClass("is-error");
  item.status.setText(t("block.loadingOptions"));
  try {
    const options: FormOption[] = [];
    const seen = new Set<string>();
    let loadedPages = 0;

    if (source.dataview) {
      const limit = Math.min(
        Math.max(Math.trunc(Number(source.dataview.limit ?? 50)) || 50, 1),
        200,
      );
      const rows = await runDataviewQuery(
        this.plugin.app,
        this.plugin.settings,
        source.dataview.query,
        { limit, origin: this.ctx.sourcePath },
      );
      if (item.select.dataset.optionsRequest !== String(request)) return;
      for (const option of dataviewFormOptions(rows, source.dataview)) {
        if (seen.has(option.value)) continue;
        seen.add(option.value);
        options.push(option);
      }
      loadedPages = 1;
    } else if (source.tool) {
      const tool = await this.getTool(source.tool);
      if (isWriteTool(tool)) {
        throw new Error(t("block.optionsFromReadOnly"));
      }
      const formTool = await this.getTool();
      const account = source.account ?? (tool.toolkit?.slug && tool.toolkit.slug === formTool.toolkit?.slug
        ? this.config.account
        : undefined);
      const context = await this.formContext(inputs);
      const baseArgs = (await this.resolveValueWithContext(
        source.args ?? {},
        context,
      )) as Record<string, unknown>;
      const pages = Math.min(
        Math.max(Math.trunc(Number(source.pages ?? 1)) || 1, 1),
        20,
      );
      const pageParam = source.pageParam || "page";
      const perPage = Number(baseArgs.per_page);
      const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;

      for (let page = 1; page <= pages; page += 1) {
        const args =
          pages > 1 ? { ...baseArgs, [pageParam]: page } : baseArgs;
        try {
          const loaded = await loadCachedResult(this.plugin, tool, args, {
            ttl,
            account,
            origin: "block",
            notePath: this.ctx.sourcePath,
          });
          const result = loaded.result;
          if (item.select.dataset.optionsRequest !== String(request)) return;
          if (isExecutionFailed(result)) {
            throw new Error(executionErrorMessage(result));
          }
          const batch = formOptions(result.data ?? result, source);
          for (const option of batch) {
            if (seen.has(option.value)) continue;
            seen.add(option.value);
            options.push(option);
          }
          if (batch.length === 0) break;
          loadedPages += 1;
          if (!(perPage > 0) || batch.length < perPage) break;
        } catch (error) {
          if (page > 1) break;
          throw error;
        }
      }
    }

    if (item.select.dataset.optionsRequest !== String(request)) return;
    if (options.length === 0) throw new Error(t("block.noOptions"));
    item.select.empty();
    item.select.createEl("option", { text: "—", value: "" });
    for (const option of options) {
      item.select.createEl("option", { text: option.label, value: option.value });
    }
    item.select.value = options.some((option) => option.value === previous)
      ? previous
      : "";
    item.status.setText(
      loadedPages > 1
        ? t("block.optionsCountPages", { count: options.length, pages: loadedPages })
        : t("block.optionsCount", { count: options.length }),
    );
  } catch (error) {
    if (item.select.dataset.optionsRequest === String(request)) {
      item.status.setText(errorMessage(error));
      item.status.addClass("is-error");
    }
  } finally {
    if (item.select.dataset.optionsRequest === String(request)) {
      item.select.disabled = false;
    }
  }
}

export async function runForm(
  this: BaseComposioFrame,
  tool: ComposioTool,
  write: boolean,
  fields: ComposioFormField[],
  inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  button: HTMLButtonElement,
  resultEl: HTMLElement,
): Promise<void> {
  const scope = this.plugin.client.accountScope;
  let args: Record<string, unknown>;
  try {
    const values = this.collectForm(fields, inputs);
    args = {
      ...((await this.resolveValue(this.config.args ?? {})) as Record<string, unknown>),
      ...values,
    };
  } catch (error) {
    if (error instanceof FormFieldError) {
      const input = inputs[error.key];
      const fieldError = input?.parentElement?.querySelector(".composio-field-error");
      if (fieldError) {
        resultEl.empty();
        input.setAttribute("aria-invalid", "true");
        fieldError.setText(error.message);
        input.focus();
        return;
      }
    }
    resultEl.setText(errorMessage(error));
    resultEl.addClass("composio-block-error");
    return;
  }

  if (write) {
    new ConfirmActionModal(
      this.plugin.app,
      this.config.label || tool.name || tool.slug,
      args,
      () => {
        void this.executeAction(tool, args, this.config, button, resultEl, scope);
      },
      this.config.account,
    ).open();
    return;
  }

  await this.executeAction(tool, args, this.config, button, resultEl, scope);
}
