import { Modal, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { resolveWorkflowInput, type WorkflowInputs } from "../engine/inputs";
import type { WorkflowInput } from "../nodes/types";

type Options = {
  title: string;
  action: string;
  inputs: Record<string, WorkflowInput>;
  initial?: Record<string, unknown>;
  submit: (params: WorkflowInputs) => void;
};

type Field = {
  input: HTMLInputElement | HTMLSelectElement;
  feedback: HTMLElement;
  read: () => unknown;
};

export class WorkflowParamsModal extends Modal {
  constructor(app: App, private readonly options: Options) {
    super(app);
  }

  onOpen(): void {
    this.titleEl.setText(this.options.title);
    const form = this.contentEl.createEl("form", { cls: "composio-workflow-params" });
    form.noValidate = true;
    const params: WorkflowInputs = {};
    const fields = Object.entries(this.options.inputs).map(([name, spec]) => ({
      name, spec, ...renderField(form, name, spec, this.options.initial?.[name] ?? spec.default),
    }));
    const footer = form.createDiv({ cls: "modal-button-container" });
    const cancel = footer.createEl("button", { text: t("common.cancel"), attr: { type: "button" } });
    cancel.onclick = () => this.close();
    footer.createEl("button", { text: this.options.action, cls: "mod-cta", attr: { type: "submit" } });
    form.onsubmit = (event) => {
      event.preventDefault();
      let firstError: Field["input"] | undefined;
      for (const { name, spec, input, feedback, read } of fields) {
        try {
          params[name] = resolveWorkflowInput(name, spec, read());
          input.removeAttribute("aria-invalid");
          feedback.empty();
        } catch (error) {
          input.setAttribute("aria-invalid", "true");
          feedback.setText(errorMessage(error));
          firstError ??= input;
        }
      }
      if (firstError) {
        firstError.focus();
        return;
      }
      this.close();
      this.options.submit(params);
    };
    fields[0]?.input.focus();
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

function renderField(parent: HTMLElement, name: string, spec: WorkflowInput, initial: unknown): Field {
  const id = `composio-workflow-param-${crypto.randomUUID()}`;
  const row = parent.createDiv({ cls: "composio-workflow-param-field" });
  row.createEl("label", { text: name, attr: { for: id } });
  const choices = spec.type === "boolean" ? [["true", t("block.yes")], ["false", t("block.no")]]
    : spec.type === "text" ? spec.options?.map((value) => [value, value]) : undefined;
  let input: Field["input"];
  if (choices) {
    const select = row.createEl("select");
    select.createEl("option", { value: "", text: t("wf.params.choose") });
    for (const [value, text] of choices) select.createEl("option", { value, text });
    input = select;
  } else {
    const text = row.createEl("input", { type: spec.type === "number" ? "number" : "text" });
    if (spec.type === "number") {
      text.step = "any";
      if (spec.min !== undefined) text.min = String(spec.min);
      if (spec.max !== undefined) text.max = String(spec.max);
    }
    input = text;
  }
  input.id = id;
  input.value = typeof initial === "string" || typeof initial === "number" || typeof initial === "boolean"
    ? String(initial) : "";
  input.required = spec.default === undefined;
  const describedBy = [`${id}-error`];
  if (spec.type === "number") {
    const { min, max } = spec;
    const hint = min !== undefined && max !== undefined ? t("wf.params.range", { min, max })
      : min !== undefined ? t("wf.params.atLeast", { min })
      : max !== undefined ? t("wf.params.atMost", { max }) : undefined;
    if (hint) {
      const description = row.createDiv({ cls: "composio-hint", text: hint, attr: { id: `${id}-range` } });
      describedBy.push(description.id);
    }
  }
  const feedback = row.createDiv({ cls: "composio-block-error", attr: { id: `${id}-error`, role: "status" } });
  input.setAttribute("aria-describedby", describedBy.join(" "));
  const read = () => {
    if (spec.type === "number" && input.validity.badInput) return Number.NaN;
    const raw = input.value;
    if (raw === "") return undefined;
    if (spec.type === "number") return Number(raw);
    return spec.type === "boolean" ? raw === "true" : raw;
  };
  return { input, feedback, read };
}
