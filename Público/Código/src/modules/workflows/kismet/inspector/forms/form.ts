import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { inspectorFieldLabel } from "../../../../../ui/field-label";

export type SaveNode = (patch: Record<string, unknown>, notice?: string) => Promise<void>;
export type RenderedEditor = { setRunning: (running: boolean) => void };

export function formRow(form: HTMLElement, title: string) {
  const label = inspectorFieldLabel(title);
  const row = form.createEl("label", { cls: "ve-workflow-inspector-row" });
  const name = row.createSpan({ cls: "ve-workflow-inspector-label", text: label.text });
  if (label.title) name.title = label.title;
  return { row, name };
}

export function formCheck(form: HTMLElement, title: string, checked: boolean) {
  const row = form.createEl("label", { cls: "ve-workflow-inspector-row" });
  const input = row.createEl("input", { type: "checkbox" });
  input.checked = checked;
  row.createSpan({ cls: "ve-workflow-inspector-label", text: title });
  return { row, input };
}

export function formActions(form: HTMLElement, buildExtra?: (actions: HTMLElement, status: HTMLElement) => void) {
  const actions = form.createDiv({ cls: "ve-workflow-inspector-actions" });
  const status = form.createDiv({ cls: "ve-workflow-status" });
  const buttons: HTMLButtonElement[] = [];
  let running = false;
  let saving = false;
  const update = () => {
    for (const button of buttons) button.disabled = running || saving;
    if (!saving && running) status.setText(t("wf.insp.waitRun"));
    else if (!saving && status.textContent === t("wf.insp.waitRun")) status.empty();
  };
  buildExtra?.(actions, status);
  return {
    setRunning: (value: boolean) => { running = value; update(); },
    addSave: (label: string, commit: () => Promise<void>, primary = true) => {
      const button = actions.createEl("button", { text: label, cls: primary ? "mod-cta" : undefined });
      buttons.push(button);
      const run = async () => {
        saving = true;
        update();
        status.setText(t("wf.insp.saving"));
        try {
          await commit();
          status.empty();
        } catch (error) {
          status.setText(errorMessage(error));
        } finally {
          saving = false;
          update();
        }
      };
      button.onclick = () => { void run(); };
    },
  };
}
