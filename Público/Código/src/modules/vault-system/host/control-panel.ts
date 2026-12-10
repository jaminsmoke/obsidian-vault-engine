import { Modal, Notice, Setting } from "obsidian";
import { t } from "../../../core/i18n";
import { syncProjectVaultIcons } from "../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../main";
import { PROJECT_VAULT_PROTOCOL_NAME, SUBVAULT_PROTOCOL_NAME } from "../model/paths";
import {
  allowsPublicAccessRule,
  optionalLayersForTarget,
  protocolFactsFor,
  resolveOptionalRules,
} from "../protocol/rules";
import {
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "../protocol/format";
import { findSubvault } from "../model/tree";
import { issuesForTarget } from "../model/issues";
import type { PublicAccess, VaultZone } from "../model/types";
import { discoverProjectVaultFromAppAsync } from "./obsidian";
import { refreshProjectVaultExplorer } from "./explorer-refresh";
import { applyProjectVaultHygiene } from "./hygiene";

export type ControlPanelTarget =
  | { kind: "project" }
  | { kind: "zone"; zone: VaultZone; path: string }
  | { kind: "subvault"; path: string };

let activePanel: VaultControlPanelModal | null = null;

/** Abre el panel de control del nodo Project / Zone / Subvault, sin apilar copias. */
export function openVaultControlPanel(
  plugin: VaultEnginePlugin,
  target: ControlPanelTarget,
): void {
  if (!plugin.projectVault) {
    new Notice(t("vs.panel.noSnapshot"));
    return;
  }
  if (activePanel) {
    const previous = activePanel;
    activePanel = null;
    previous.close();
  }
  const modal: VaultControlPanelModal = new VaultControlPanelModal(plugin, target, () => {
    if (activePanel === modal) activePanel = null;
  });
  activePanel = modal;
  modal.open();
}

class VaultControlPanelModal extends Modal {
  private draftTitle = "";
  private draftPublicAccess: PublicAccess | undefined;
  private saving = false;

  constructor(
    private readonly plugin: VaultEnginePlugin,
    private readonly target: ControlPanelTarget,
    private readonly onClosed?: () => void,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) {
      this.close();
      return;
    }

    const layers = optionalLayersForTarget(
      snapshot,
      this.target.kind === "subvault"
        ? { kind: "subvault", path: this.target.path }
        : this.target.kind === "zone"
          ? { kind: "zone", zone: this.target.zone }
          : { kind: "project" },
    );
    const resolved = resolveOptionalRules(layers);
    this.draftTitle = resolved.title.value ?? "";
    this.draftPublicAccess = resolved.publicAccess.value;

    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
    this.onClosed?.();
  }

  private scopeLabel(): string {
    switch (this.target.kind) {
      case "project":
        return t("vs.panel.scope.project");
      case "zone":
        return t("vs.panel.scope.zone");
      case "subvault":
        return t("vs.panel.scope.subvault");
      default: {
        const _exhaustive: never = this.target;
        return _exhaustive;
      }
    }
  }

  private protocolTarget() {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return { kind: "project" as const, id: "" };
    if (this.target.kind === "project") {
      return { kind: "project" as const, id: snapshot.protocol.id };
    }
    if (this.target.kind === "zone") {
      return { kind: "zone" as const, zone: this.target.zone };
    }
    const sub = findSubvault(this.target.path, snapshot);
    return {
      kind: "subvault" as const,
      type: sub?.protocol.type ?? "documental",
      zone: sub?.protocol.zone ?? "private",
    };
  }

  private canEditTitle(): boolean {
    return this.target.kind === "project" || this.target.kind === "subvault";
  }

  private canEditPublicAccess(): boolean {
    if (this.target.kind !== "subvault") return false;
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return false;
    const sub = findSubvault(this.target.path, snapshot);
    if (!sub) return false;
    return allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type);
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    this.titleEl.setText(`${t("vs.panel.title")} · ${this.scopeLabel()}`);

    contentEl.createEl("p", {
      text: t("vs.panel.intro"),
      cls: "ve-modal-hint",
    });

    const current = this.plugin.projectVault;
    const issues = current ? issuesForTarget(current, this.target) : [];
    if (issues.length > 0) {
      contentEl.createEl("h3", { text: t("vs.panel.issues") });
      const issueList = contentEl.createEl("ul", { cls: "ve-vault-issues" });
      for (const issue of issues) {
        issueList.createEl("li", { text: issue.message, cls: "ve-vault-issue" });
      }
    }

    contentEl.createEl("h3", { text: t("vs.panel.protocol") });
    const protocolList = contentEl.createEl("ul", {
      cls: "ve-vault-protocol-list",
    });
    for (const fact of protocolFactsFor(this.protocolTarget())) {
      protocolList.createEl("li", { text: t(fact.messageKey) });
    }

    contentEl.createEl("h3", { text: t("vs.panel.rules") });

    let hasEditable = false;
    if (this.canEditTitle()) {
      hasEditable = true;
      new Setting(contentEl)
        .setName(t("vs.panel.titleField"))
        .setDesc(t("vs.panel.titleFieldDesc"))
        .addText((text) =>
          text.setValue(this.draftTitle).onChange((value) => {
            this.draftTitle = value;
          }),
        );
    }

    if (this.canEditPublicAccess()) {
      hasEditable = true;
      new Setting(contentEl)
        .setName(t("vs.panel.publicAccess"))
        .setDesc(t("vs.panel.publicAccessDesc"))
        .addDropdown((dropdown) =>
          dropdown
            .addOption("deny", t("vs.panel.publicAccessDeny"))
            .addOption("allow", t("vs.panel.publicAccessAllow"))
            .setValue(this.draftPublicAccess ?? "deny")
            .onChange((value) => {
              this.draftPublicAccess = value === "allow" ? "allow" : "deny";
            }),
        );
    }

    if (!hasEditable) {
      contentEl.createEl("p", {
        text: t("vs.panel.noEditable"),
        cls: "ve-modal-hint",
      });
    }

    new Setting(contentEl).addButton((button) =>
      button
        .setButtonText(t("common.cancel"))
        .onClick(() => this.close()),
    ).addButton((button) =>
      button
        .setButtonText(t("vs.panel.save"))
        .setCta()
        .setDisabled(!hasEditable)
        .onClick(() => {
          void this.save();
        }),
    );
  }

  private async save(): Promise<void> {
    if (this.saving) return;
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return;
    this.saving = true;
    try {
      if (this.target.kind === "project") {
        const title = this.draftTitle.trim();
        if (!title) {
          new Notice(t("vs.panel.titleRequired"));
          return;
        }
        const next = { ...snapshot.protocol, title };
        await this.plugin.app.vault.adapter.write(
          PROJECT_VAULT_PROTOCOL_NAME,
          serializeProjectVaultProtocol(next),
        );
      } else if (this.target.kind === "subvault") {
        const sub = findSubvault(this.target.path, snapshot);
        if (!sub) return;
        const title = this.draftTitle.trim();
        if (!title) {
          new Notice(t("vs.panel.titleRequired"));
          return;
        }
        const next = { ...sub.protocol, title };
        if (allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type)) {
          next.publicAccess = this.draftPublicAccess ?? "deny";
        } else {
          delete next.publicAccess;
        }
        const filePath = `${sub.path}/${SUBVAULT_PROTOCOL_NAME}`;
        await this.plugin.app.vault.adapter.write(
          filePath,
          serializeSubVaultProtocol(next),
        );
      }

      this.plugin.projectVault = await discoverProjectVaultFromAppAsync(this.plugin.app);
      refreshProjectVaultExplorer();
      if (this.plugin.projectVault) {
        applyProjectVaultHygiene(this.plugin.app, { syncFilters: false });
        syncProjectVaultIcons(this.plugin.app, this.plugin.settings);
      }
      new Notice(t("vs.panel.saved"));
      this.close();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    } finally {
      this.saving = false;
    }
  }
}
