import { Setting, setIcon, type App, type DataAdapter } from "obsidian";
import { t } from "../../../../core/i18n";
import type { ProjectVaultSnapshot, VaultZone } from "../../model/types";
import { confirmCommitGate, isCommitGateInstalled } from "../commit-gate/commit-gate";
import { defaultLintExec } from "../lint-exec";

/** Etiqueta localizada de la zona (compartida por cabecera, detalles e issues). */
export function zoneDisplayLabel(zone: VaultZone): string {
  return zone === "private" ? t("vs.panel.zonePrivate") : t("vs.panel.zonePublic");
}

/** Etiqueta localizada de la publicación del Project Vault. */
export function publicationDisplayForSnapshot(snapshot: ProjectVaultSnapshot): string {
  switch (snapshot.publication) {
    case "hidden":
      return t("settings.vaults.pubHidden");
    case "local":
      return t("settings.vaults.pubLocal");
    case "cloud":
      return t("settings.vaults.pubCloud");
    default: {
      const _exhaustive: never = snapshot.publication;
      return _exhaustive;
    }
  }
}

export type PanelAdvancedOptions = {
  app: App;
  adapter: DataAdapter;
  path: string;
  json: string;
  onOpenProtocol: (path: string) => void;
  onCopy: (text: string) => void;
  onRediscover: () => void;
  onGateInstalled: () => void;
};

/**
 * Sección «Avanzado» del panel (P219): acciones sobre el protocolo y la puerta de commit.
 * P237: botones con icono y texto, vista previa con estilo y estado real de la puerta
 * (solo se ofrece la acción que aplica).
 */
export function renderPanelAdvanced(contentEl: HTMLElement, options: PanelAdvancedOptions): void {
  const { path, json } = options;

  const bar = contentEl.createDiv({ cls: "ve-vault-actionbar" });
  const action = (icon: string, label: string, run: () => void): void => {
    const button = bar.createEl("button", { cls: "ve-vault-action", type: "button" });
    setIcon(button.createSpan({ cls: "ve-vault-action-icon" }), icon);
    button.createSpan({ text: label });
    button.addEventListener("click", run);
  };
  action("folder-open", t("vs.panel.openProtocol"), () => options.onOpenProtocol(path));
  action("copy", t("vs.panel.copyPath"), () => options.onCopy(path));
  action("braces", t("vs.panel.copyJson"), () => options.onCopy(json));
  action("refresh-cw", t("vs.panel.rediscover"), () => options.onRediscover());

  const preview = contentEl.createEl("details", { cls: "ve-vault-json-preview" });
  const summary = preview.createEl("summary");
  setIcon(summary.createSpan({ cls: "ve-vault-json-preview-chevron" }), "chevron-right");
  summary.createSpan({ text: t("vs.panel.preview") });
  summary.createSpan({ cls: "ve-vault-json-preview-path", text: path });
  preview.createEl("pre", { text: json });

  const fsAdapter = options.adapter as DataAdapter & { getBasePath?: () => string };
  const basePath =
    typeof fsAdapter.getBasePath === "function" ? fsAdapter.getBasePath() : "";
  const gate = new Setting(contentEl)
    .setName(t("vs.panel.commitGateTitle"))
    .setDesc(t("vs.panel.commitGateDesc"));
  gate.settingEl.addClass("ve-vault-commit-gate");
  const state = gate.nameEl.createSpan({ cls: "ve-vault-gate-state" });
  state.setText(t("vs.panel.commitGateStateChecking"));
  const run = (install: boolean): void => {
    void confirmCommitGate(
      options.app,
      install,
      options.adapter,
      defaultLintExec,
      basePath,
      () => options.onGateInstalled(),
    );
  };

  void isCommitGateInstalled(options.adapter).then(
    (installed) => {
      if (!state.isConnected) return;
      state.dataset.state = installed ? "on" : "off";
      state.empty();
      setIcon(state.createSpan({ cls: "ve-vault-gate-state-icon" }), installed ? "shield-check" : "shield-off");
      state.createSpan({
        text: installed ? t("vs.panel.commitGateStateInstalled") : t("vs.panel.commitGateStateMissing"),
      });
      gate.addButton((button) => {
        button
          .setButtonText(installed ? t("vs.panel.commitGateUninstall") : t("vs.panel.commitGateInstall"))
          .onClick(() => run(!installed));
        if (installed) button.setDestructive();
        else button.setCta();
      });
    },
    () => {
      if (state.isConnected) state.setText(t("vs.panel.healthCheckError"));
    },
  );
}
