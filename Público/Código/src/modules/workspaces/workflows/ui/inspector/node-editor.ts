import { t } from "../../../../../core/i18n";
import type { WorkflowNode } from "../../nodes/types";
import { formActions, formRow } from "./forms/form";
import { renderNodeForm, type NodeFormContext } from "./forms/node";

type Bindings = {
  save: (change: string | Record<string, unknown>, notice?: string) => Promise<void>;
  discard: () => void;
};

function formValues(form: HTMLElement): string {
  const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea");
  return JSON.stringify(Array.from(controls, (control) =>
    "checked" in control && control.type === "checkbox" ? control.checked : control.value));
}

export function createNodeEditor(
  doc: Document, node: WorkflowNode, source: string, context: Omit<NodeFormContext, "save">,
) {
  const panel = doc.createElement("section");
  panel.className = "composio-workflow-node-editor";
  let bindings: Bindings | undefined;
  const form = panel.createDiv();
  const editor = renderNodeForm(form, node, { ...context, save: async (patch, notice) => {
    if (yamlDirty()) throw new Error(t("wf.insp.resolveDraft"));
    if (bindings) await bindings.save(patch, notice);
  } });
  const initialForm = formValues(form);
  const formDirty = () => formValues(form) !== initialForm;

  const advanced = panel.createEl("details", { cls: "composio-workflow-advanced" });
  advanced.createEl("summary", { text: t("wf.editor.config") });
  const yaml = formRow(advanced, t("wf.editor.config")).row.createEl("textarea", { attr: { rows: "7" } });
  yaml.spellcheck = false;
  // Textareas normalize CRLF on assignment.
  yaml.value = source;
  const initialYaml = yaml.value;
  const yamlDirty = () => yaml.value !== initialYaml;
  const dirty = () => formDirty() || yamlDirty();
  const yamlActions = formActions(advanced, (actions) => {
    const restore = actions.createEl("button", { text: t("wf.editor.restore"), attr: { type: "button" } });
    restore.onclick = () => {
      yaml.value = initialYaml;
      updateDraft();
    };
  });
  yamlActions.addSave(t("wf.editor.apply"), async () => {
    if (formDirty()) throw new Error(t("wf.insp.resolveDraft"));
    if (yamlDirty() && bindings) await bindings.save(yaml.value);
  });

  const draft = panel.createDiv({ cls: "composio-workflow-inspector-actions" });
  const message = draft.createSpan({ cls: "composio-workflow-status" });
  const discard = draft.createEl("button", { text: t("wf.insp.discardDraft"), attr: { type: "button" } });
  discard.onclick = () => bindings?.discard();
  let stale = false;
  function updateDraft() {
    draft.hidden = !dirty() && !stale;
    message.textContent = t(stale ? "wf.insp.staleDraft" : "wf.insp.pendingDraft");
  }
  panel.addEventListener("input", updateDraft);
  panel.addEventListener("change", updateDraft);
  panel.addEventListener("click", () => queueMicrotask(updateDraft));
  updateDraft();

  return {
    panel, source, dirty,
    bind(next?: Bindings) { bindings = next; },
    update(running: boolean, currentSource: string, allowYaml: boolean) {
      stale = currentSource !== source;
      advanced.hidden = !allowYaml;
      yaml.disabled = running || stale;
      editor.setRunning(running);
      yamlActions.setRunning(running);
      updateDraft();
    },
  };
}

export type NodeEditor = ReturnType<typeof createNodeEditor>;
