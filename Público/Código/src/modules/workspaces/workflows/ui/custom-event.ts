import { Notice } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import type { WorkflowEntry } from "../registry/entries";
import { WorkflowParamsModal } from "./params-modal";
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
  let list;
  try {
    list = await plugin.workflows.listCustomEvents();
  } catch (error) {
    new Notice(errorMessage(error), 8000);
    return;
  }
  const { events, conflicts } = list;
  if (conflicts.length) new Notice(conflicts.join("\n"), 8000);
  if (!events.length) {
    if (!conflicts.length) new Notice(t("wf.customEvent.none"));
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
        new WorkflowParamsModal(plugin.app, {
          title: entry.name ?? entry.workflow,
          action: t("wf.customEvent.launch"),
          inputs,
          submit: (params) => { void launch(plugin, entry, params); },
        }).open();
      } else {
        await launch(plugin, entry, {});
      }
    })().catch((error: unknown) => { new Notice(errorMessage(error), 8000); });
  }).open();
}
