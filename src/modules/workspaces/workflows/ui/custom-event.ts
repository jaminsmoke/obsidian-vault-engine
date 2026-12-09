import { Modal, Notice, Setting } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import { canUseWorkspaces } from "../../packages/lifecycle/create";
import { listCustomEvents, type WorkflowEntry } from "../canvas/locator";
import type { WorkflowInput } from "../nodes/types";
import { WorkflowPicker } from "./picker";

async function launch(
  plugin: ComposioToolsPlugin,
  entry: WorkflowEntry,
  params: Record<string, unknown>,
): Promise<void> {
  try {
    const name = entry.name ?? entry.workflow;
    const snapshot = await plugin.triggerEvent(name, params);
    if (snapshot.status === "error") {
      new Notice(t("wf.customEvent.failed", {
        name,
        message: snapshot.message ?? "",
      }), 8000);
      return;
    }
    new Notice(t("wf.customEvent.done", { name }));
  } catch (error) {
    new Notice(errorMessage(error), 8000);
  }
}

/** Picker de eventos custom; si el evento tiene inputs, abre el formulario. */
export async function promptCustomEvent(plugin: ComposioToolsPlugin): Promise<void> {
  let events: WorkflowEntry[];
  try {
    events = await listCustomEvents(
      plugin.app.vault,
      canUseWorkspaces(plugin.settings),
    );
  } catch (error) {
    new Notice(errorMessage(error), 8000);
    return;
  }
  if (!events.length) {
    new Notice(t("wf.customEvent.none"));
    return;
  }
  new WorkflowPicker(plugin.app, t("wf.customEvent.pick"), events.map((entry) => ({
    value: entry,
    title: entry.name ?? entry.workflow,
    detail: `${entry.workflow} · ${entry.path}`,
    icon: "play",
  })), (entry) => {
    void (async () => {
      const inputs = await plugin.workflows.eventInputs(entry.path, entry.event);
      if (inputs && Object.keys(inputs).length > 0) {
        new CustomEventParamsModal(plugin, entry, inputs).open();
      } else {
        await launch(plugin, entry, {});
      }
    })();
  }).open();
}

type Field = { spec: WorkflowInput; read: () => string | boolean };

class CustomEventParamsModal extends Modal {
  constructor(
    private readonly plugin: ComposioToolsPlugin,
    private readonly entry: WorkflowEntry,
    private readonly inputs: Record<string, WorkflowInput>,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    const { contentEl } = this;
    this.titleEl.setText(this.entry.name ?? this.entry.workflow);
    contentEl.createEl("p", {
      text: t("wf.customEvent.defaults"),
      cls: "composio-hint",
    });
    const fields = new Map<string, Field>();
    for (const [name, spec] of Object.entries(this.inputs)) {
      const setting = new Setting(contentEl).setName(name);
      if (spec.type === "boolean") {
        setting.addToggle((toggle) => {
          toggle.setValue(spec.default === true);
          fields.set(name, { spec, read: () => toggle.getValue() });
        });
      } else if (spec.type === "number") {
        setting.addText((text) => {
          text.inputEl.type = "number";
          if (spec.min !== undefined) text.inputEl.min = String(spec.min);
          if (spec.max !== undefined) text.inputEl.max = String(spec.max);
          if (spec.default !== undefined) text.setValue(String(spec.default));
          fields.set(name, { spec, read: () => text.inputEl.value });
        });
      } else if (spec.options?.length) {
        setting.addDropdown((dropdown) => {
          for (const option of spec.options ?? []) dropdown.addOption(option, option);
          if (spec.default !== undefined) dropdown.setValue(spec.default);
          fields.set(name, { spec, read: () => dropdown.getValue() });
        });
      } else {
        setting.addText((text) => {
          if (spec.default !== undefined) text.setValue(spec.default);
          fields.set(name, { spec, read: () => text.inputEl.value });
        });
      }
    }

    const footer = contentEl.createDiv({ cls: "modal-button-container" });
    const cancel = footer.createEl("button", { text: t("common.cancel") });
    cancel.onclick = () => this.close();
    const run = footer.createEl("button", {
      text: t("wf.customEvent.launch"),
      cls: "mod-cta",
    });
    run.onclick = () => {
      const params: Record<string, unknown> = {};
      for (const [name, field] of fields) {
        const raw = field.read();
        if (field.spec.type === "boolean") {
          params[name] = raw;
          continue;
        }
        const text = String(raw).trim();
        if (!text) {
          if (field.spec.default !== undefined) params[name] = field.spec.default;
          continue;
        }
        params[name] = field.spec.type === "number" ? Number(text) : text;
      }
      this.close();
      void launch(this.plugin, this.entry, params);
    };
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
