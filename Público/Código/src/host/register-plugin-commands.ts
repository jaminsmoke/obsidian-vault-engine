import { MarkdownView, Notice } from "obsidian";
import { errorMessage } from "../core/runtime/errors";
import { t } from "../core/i18n";
import { FRAME_COMMANDS } from "../modules/documents/insertion/frame-commands";
import { isInsertTarget } from "../modules/documents/insertion/insert-target";
import { promptInsertFrame } from "../modules/documents/insertion/insert-frame-picker";
import { isWorkflowSourceExtension } from "../modules/workspaces/workflows/document/format";
import { promptCustomEvent } from "../modules/workspaces/workflows/ui/custom-event";
import { ConnectModal } from "../ui/modals";
import type ComposioToolsPlugin from "../main";

/** Comandos del host (frames, tools, settings, inspector). */
export function registerPluginCommands(plugin: ComposioToolsPlugin): void {
  plugin.addCommand({
    id: "open-view",
    name: t("cmd.openView"),
    callback: () => {
      plugin.openToolsSettings();
    },
  });

  const canInsertFrame = (): boolean => {
    const view = plugin.app.workspace.getActiveViewOfType(MarkdownView);
    return (
      !!view?.file &&
      isInsertTarget({
        viewType: view.getViewType(),
        fileExtension: view.file.extension,
        mode: view.getMode(),
      })
    );
  };
  const addFrameCommand = (id: string, name: string, type?: string): void => {
    plugin.addCommand({
      id,
      name,
      checkCallback: (checking) => {
        if (!canInsertFrame()) return false;
        if (!checking) void promptInsertFrame(plugin, type);
        return true;
      },
    });
  };
  addFrameCommand("insert-frame", t("cmd.insertFrame"));
  for (const command of FRAME_COMMANDS) {
    addFrameCommand(
      `insert-frame-${command.type}`,
      t("cmd.insertFrameType", { type: t(command.nameKey) }),
      command.type,
    );
  }

  plugin.addCommand({
    id: "trigger-event",
    name: t("cmd.triggerEvent"),
    callback: () => {
      void promptCustomEvent(plugin);
    },
  });

  plugin.addCommand({
    id: "refresh-tools",
    name: t("cmd.refreshTools"),
    callback: () => {
      void plugin.refreshTools(true).catch((error) => {
        new Notice(t("common.composioNotice", { message: errorMessage(error) }));
      });
    },
  });

  plugin.addCommand({
    id: "connect-toolkit",
    name: t("modal.connect.title"),
    callback: () => new ConnectModal(plugin.app, plugin).open(),
  });

  plugin.addCommand({
    id: "open-settings",
    name: t("cmd.openSettings"),
    callback: () => plugin.openSettings(),
  });

  plugin.addCommand({
    id: "open-onboarding",
    name: t("cmd.openOnboarding"),
    callback: () => plugin.openOnboarding(),
  });

  plugin.addCommand({
    id: "review-integrations",
    name: t("integrations.command"),
    callback: () => plugin.promptRecommendedPlugins(true),
  });

  plugin.addCommand({
    id: "open-execution-log",
    name: t("cmd.openExecutionLog"),
    callback: () => plugin.openExecutionLog(),
  });

  plugin.addCommand({
    id: "inspect-workflow",
    name: t("cmd.inspectWorkflow"),
    checkCallback: (checking) => {
      const file = plugin.app.workspace.getActiveFile();
      if (!file || !isWorkflowSourceExtension(file.extension)) return false;
      if (!checking) void plugin.inspectWorkflow(file.path);
      return true;
    },
  });
}
