import { Modal, Notice, Setting, TFile, type ButtonComponent } from "obsidian";
import { t } from "../../../core/i18n";
import { ConfirmMessageModal } from "../../../ui/modals";
import { syncProjectVaultIcons } from "../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../main";
import {
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
} from "../model/paths";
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
import {
  findSubvault,
  subvaultTypeDisplay,
  vaultTrackDisplay,
  vaultTrackLabelForNode,
  type VaultTreeRole,
} from "../model/tree";
import {
  dashboardChildren,
  dashboardLabel,
  dashboardTrail,
  zoneSubvaultCounts,
  type DashboardTarget,
} from "../model/dashboard";
import { effectiveAfterDraft } from "../model/cascade";
import {
  mergeProjectPublicAccess,
  mergeSubVaultPublicAccess,
  mergeZonePublicAccess,
  withSubVaultZone,
} from "../model/rule-edits";
import type { ProjectVaultSnapshot, PublicAccess, VaultZone } from "../model/types";
import { discoverProjectVaultFromAppAsync } from "./obsidian";
import { refreshProjectVaultExplorer } from "./explorer-refresh";
import { applyProjectVaultHygiene } from "./hygiene";
import { issuesForTarget } from "../model/issues";
import {
  healthSummaryText,
  renderPanelHealth,
  type HealthItemId,
} from "./panel-health";
import { renderPanelIssues } from "./panel-issues";
import { renderCascadeTable } from "./panel-cascade";
import {
  defaultPanelSectionState,
  panelSection,
  renderPanelTitle,
  type PanelSectionHandle,
  type PanelSectionId,
} from "./panel-sections";

export type ControlPanelTarget = DashboardTarget;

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
  private target: ControlPanelTarget;
  private trail: ControlPanelTarget[] = [];
  private draftTitle = "";
  private draftPublicAccess: PublicAccess | undefined;
  private initialTitle = "";
  private initialPublicAccess: PublicAccess | undefined;
  private saving = false;
  private rediscovering = false;
  private saveButton: ButtonComponent | null = null;
  private changesEl: HTMLElement | null = null;
  /** Secciones colapsables: estado por sesión del modal (P200). */
  private sectionState = defaultPanelSectionState();
  private sectionEls: Partial<Record<PanelSectionId, HTMLDetailsElement>> = {};
  private healthTouched = false;
  private lastHealthOpen = true;

  constructor(
    private readonly plugin: VaultEnginePlugin,
    target: ControlPanelTarget,
    private readonly onClosed?: () => void,
  ) {
    super(plugin.app);
    this.target = target;
  }

  onOpen(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) {
      this.close();
      return;
    }
    this.trail = dashboardTrail(snapshot, this.target);
    this.resetDrafts(snapshot);
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
    this.onClosed?.();
  }

  private resetDrafts(snapshot: ProjectVaultSnapshot): void {
    const layers = optionalLayersForTarget(snapshot, this.target);
    const resolved = resolveOptionalRules(layers);
    this.draftTitle = resolved.title.value ?? "";
    this.draftPublicAccess = this.ownPublicAccess(snapshot);
    this.initialTitle = this.draftTitle;
    this.initialPublicAccess = this.draftPublicAccess;
  }

  /** Valor propio del nivel abierto (no el heredado). */
  private ownPublicAccess(snapshot: ProjectVaultSnapshot): PublicAccess | undefined {
    if (this.target.kind === "project") return snapshot.protocol.rules?.publicAccess;
    if (this.target.kind === "zone") {
      return snapshot.protocol.zoneRules?.[this.target.zone]?.publicAccess;
    }
    return findSubvault(this.target.path, snapshot)?.protocol.publicAccess;
  }

  /** Navega dentro de la misma ventana (P196). */
  private navigate(target: ControlPanelTarget): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return;
    this.target = target;
    this.trail = dashboardTrail(snapshot, target);
    this.resetDrafts(snapshot);
    this.render();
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

  private nodeRole(): VaultTreeRole {
    return this.target.kind;
  }

  private nodeZone(snapshot: ProjectVaultSnapshot): VaultZone | undefined {
    if (this.target.kind === "project") return undefined;
    if (this.target.kind === "zone") return this.target.zone;
    return findSubvault(this.target.path, snapshot)?.protocol.zone;
  }

  private protocolPath(snapshot: ProjectVaultSnapshot): string {
    if (this.target.kind === "subvault") {
      const folder = this.target.path;
      if (findSubvault(folder, snapshot)) {
        return `${folder}/${SUBVAULT_PROTOCOL_NAME}`;
      }
    }
    return PROJECT_VAULT_PROTOCOL_NAME;
  }

  private protocolJson(snapshot: ProjectVaultSnapshot): string {
    if (this.target.kind === "subvault") {
      const sub = findSubvault(this.target.path, snapshot);
      if (sub) return serializeSubVaultProtocol(sub.protocol);
    }
    return serializeProjectVaultProtocol(snapshot.protocol);
  }

  private zoneDisplay(zone: VaultZone): string {
    return zone === "private" ? t("vs.panel.zonePrivate") : t("vs.panel.zonePublic");
  }

  private gitDisplay(snapshot: ProjectVaultSnapshot): string {
    switch (snapshot.git) {
      case "none":
        return t("settings.vaults.gitNone");
      case "local":
        return t("settings.vaults.gitLocal");
      case "remote":
        return t("settings.vaults.gitRemote");
      default: {
        const _exhaustive: never = snapshot.git;
        return _exhaustive;
      }
    }
  }

  private publicationDisplay(snapshot: ProjectVaultSnapshot): string {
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

  private renderBreadcrumb(contentEl: HTMLElement): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return;
    const nav = contentEl.createEl("div", { cls: "ve-vault-breadcrumb" });
    this.trail.forEach((node, index) => {
      if (index > 0) nav.createSpan({ text: " › ", cls: "ve-vault-breadcrumb-sep" });
      const label = dashboardLabel(snapshot, node);
      if (index === this.trail.length - 1) {
        nav.createSpan({ text: label, cls: "ve-vault-breadcrumb-current" });
        return;
      }
      const button = nav.createEl("button", {
        text: label,
        cls: "ve-vault-breadcrumb-link",
      });
      button.addEventListener("click", () => this.navigate(node));
    });
  }

  /** Datos del nodo bajo el título (antes sección Resumen; P201 los convierte en chips). */
  private renderMeta(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    const meta = contentEl.createDiv({ cls: "ve-vault-meta" });
    const chip = (label: string, value: string): void => {
      const item = meta.createSpan({ cls: "ve-vault-meta-item" });
      item.createSpan({ cls: "ve-vault-meta-label", text: label });
      item.createSpan({ cls: "ve-vault-meta-value", text: value });
    };

    chip(t("vs.panel.project"), snapshot.protocol.id);

    if (this.target.kind === "project") {
      chip(t("vs.panel.path"), snapshot.root || "/");
      chip(t("vs.panel.git"), this.gitDisplay(snapshot));
      chip(t("vs.panel.publication"), this.publicationDisplay(snapshot));
      chip(
        t("vs.panel.subvaults"),
        `${snapshot.visible.length}/${snapshot.subvaults.length}`,
      );
    } else if (this.target.kind === "zone") {
      chip(t("vs.panel.zone"), this.zoneDisplay(this.target.zone));
      chip(t("vs.panel.path"), this.target.path);
      const counts = zoneSubvaultCounts(snapshot, this.target.zone);
      chip(t("vs.panel.subvaults"), `${counts.visible}/${counts.total}`);
    } else {
      const sub = findSubvault(this.target.path, snapshot);
      chip(t("vs.panel.name"), sub?.protocol.title || this.target.path);
      chip(t("vs.panel.type"), sub ? subvaultTypeDisplay(sub.protocol.type) : "—");
      chip(t("vs.panel.zone"), sub ? this.zoneDisplay(sub.protocol.zone) : "—");
      chip(t("vs.panel.path"), this.target.path);
      chip(t("vs.panel.publication"), this.publicationDisplay(snapshot));
    }

    chip(
      t("vs.panel.track"),
      vaultTrackDisplay(
        vaultTrackLabelForNode(
          snapshot.git,
          this.nodeRole(),
          this.nodeZone(snapshot),
        ),
      ),
    );
  }

  private renderChildren(
    contentEl: HTMLElement,
    snapshot: ProjectVaultSnapshot,
    children: ControlPanelTarget[],
  ): void {
    for (const child of children) {
      const setting = new Setting(contentEl)
        .setName(dashboardLabel(snapshot, child))
        .setDesc(this.childDescription(snapshot, child))
        .addButton((button) =>
          button
            .setButtonText(t("vs.panel.openNode"))
            .onClick(() => this.navigate(child)),
        );
      setting.settingEl.addClass("ve-vault-child");
    }
  }

  private childDescription(
    snapshot: ProjectVaultSnapshot,
    child: ControlPanelTarget,
  ): string {
    if (child.kind === "zone") {
      const counts = zoneSubvaultCounts(snapshot, child.zone);
      return `${child.path} · ${counts.visible}/${counts.total}`;
    }
    if (child.kind === "project") {
      return snapshot.root;
    }
    const sub = findSubvault(child.path, snapshot);
    if (!sub) return child.path;
    return [
      child.path,
      subvaultTypeDisplay(sub.protocol.type),
      this.zoneDisplay(sub.protocol.zone),
    ].join(" · ");
  }

  private renderProtocol(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    const facts =
      this.target.kind === "project"
        ? protocolFactsFor({
            kind: "project",
            id: snapshot.protocol.id,
            zones: snapshot.protocol.zones,
          })
        : this.target.kind === "zone"
          ? protocolFactsFor({
              kind: "zone",
              zone: this.target.zone,
              path: this.target.path,
            })
          : protocolFactsFor({
              kind: "subvault",
              type: findSubvault(this.target.path, snapshot)?.protocol.type ?? "documental",
              zone:
                findSubvault(this.target.path, snapshot)?.protocol.zone ?? "private",
              path: this.target.path,
            });
    const sub = this.target.kind === "subvault"
      ? findSubvault(this.target.path, snapshot)
      : undefined;
    const protocolList = contentEl.createEl("ul", {
      cls: "ve-vault-protocol-list",
    });
    for (const fact of facts) {
      const value =
        fact.id === "subvault-type" && sub
          ? subvaultTypeDisplay(sub.protocol.type)
          : fact.id === "subvault-zone" && sub
            ? this.zoneDisplay(sub.protocol.zone)
            : fact.value;
      const suffix = value ? ` — ${value}` : "";
      protocolList.createEl("li", { text: `🔒 ${t(fact.messageKey)}${suffix}` });
    }
  }

  private renderActions(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    const path = this.protocolPath(snapshot);
    const json = this.protocolJson(snapshot);

    new Setting(contentEl)
      .setName(t("vs.panel.openProtocol"))
      .setDesc(path)
      .addButton((button) =>
        button
          .setButtonText(t("vs.panel.openProtocol"))
          .onClick(() => this.openProtocol(path)),
      );

    new Setting(contentEl)
      .setName(t("vs.panel.copyPath"))
      .setDesc(path)
      .addButton((button) =>
        button.setButtonText(t("vs.panel.copyPath")).onClick(() => {
          void this.copy(path);
        }),
      );

    new Setting(contentEl)
      .setName(t("vs.panel.copyJson"))
      .addButton((button) =>
        button.setButtonText(t("vs.panel.copyJson")).onClick(() => {
          void this.copy(json);
        }),
      );

    const preview = contentEl.createEl("details", { cls: "ve-vault-json-preview" });
    preview.createEl("summary", { text: t("vs.panel.preview") });
    preview.createEl("pre", { text: json });

    new Setting(contentEl)
      .setName(t("vs.panel.rediscover"))
      .setDesc(t("vs.panel.rediscoverDesc"))
      .addButton((button) =>
        button.setButtonText(t("vs.panel.rediscover")).onClick(() => {
          void this.rediscover();
        }),
      );
  }

  private renderRules(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    let hasEditable = false;
    if (this.canEditTitle()) {
      hasEditable = true;
      new Setting(contentEl)
        .setName(t("vs.panel.titleField"))
        .setDesc(t("vs.panel.titleFieldDesc"))
        .addText((text) =>
          text.setValue(this.draftTitle).onChange((value) => {
            this.draftTitle = value;
            this.syncDirty();
          }),
        );
    }

    if (this.canEditPublicAccess()) {
      hasEditable = true;
      const inheritValue = this.target.kind === "project" ? "unset" : "inherit";
      new Setting(contentEl)
        .setName(t("vs.panel.publicAccess"))
        .setDesc(t("vs.panel.publicAccessDesc"))
        .addDropdown((dropdown) =>
          dropdown
            .addOption(
              inheritValue,
              this.target.kind === "project"
                ? t("vs.panel.valueUnset")
                : t("vs.panel.valueInherit"),
            )
            .addOption("deny", t("vs.panel.publicAccessDeny"))
            .addOption("allow", t("vs.panel.publicAccessAllow"))
            .setValue(this.draftPublicAccess ?? inheritValue)
            .onChange((value) => {
              this.draftPublicAccess =
                value === "allow" ? "allow" : value === "deny" ? "deny" : undefined;
              this.syncDirty();
            }),
        );
    }

    if (!hasEditable) {
      contentEl.createEl("p", {
        text: t("vs.panel.noEditable"),
        cls: "ve-modal-hint",
      });
    }

    renderCascadeTable(
      contentEl,
      snapshot,
      this.target,
      this.nodeRole(),
      (value) => this.displayAccess(value),
      (role) => this.scopeLabelFor(role),
    );

    this.changesEl = contentEl.createEl("p", {
      text: this.isDirty()
        ? t("vs.panel.changes", { list: this.changeList().join("; ") })
        : t("vs.panel.noChanges"),
      cls: "ve-modal-hint",
    });

    new Setting(contentEl)
      .addButton((button) =>
        button.setButtonText(t("common.cancel")).onClick(() => this.close()),
      )
      .addButton((button) => {
        this.saveButton = button;
        button
          .setButtonText(t("vs.panel.save"))
          .setCta()
          .setDisabled(!hasEditable || !this.isDirty())
          .onClick(() => this.requestSave());
      });
  }

  private requestSave(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.isDirty()) return;
    const before = resolveOptionalRules(
      optionalLayersForTarget(snapshot, this.target),
    ).publicAccess.value;
    const after = effectiveAfterDraft(
      snapshot,
      this.target,
      this.draftPublicAccess,
    );
    if (after === "allow" && before !== "allow") {
      new ConfirmMessageModal(
        this.app,
        t("vs.panel.confirmAllowTitle"),
        t("vs.panel.confirmAllowBody"),
        t("vs.panel.save"),
        () => {
          void this.save();
        },
        true,
      ).open();
      return;
    }
    void this.save();
  }

  private render(): void {
    const { contentEl } = this;
    const snapshot = this.plugin.projectVault;
    if (!snapshot) {
      this.close();
      return;
    }
    this.captureSectionState();
    contentEl.empty();
    contentEl.addClass("ve-vault-dashboard");

    const sub =
      this.target.kind === "subvault"
        ? findSubvault(this.target.path, snapshot)
        : undefined;
    renderPanelTitle(
      this.titleEl,
      dashboardLabel(snapshot, this.target),
      this.scopeLabel(),
      this.target.kind,
      sub?.protocol.type,
    );

    this.renderBreadcrumb(contentEl);
    contentEl.createEl("p", {
      text: t("vs.panel.intro"),
      cls: "ve-modal-hint",
    });
    this.renderMeta(contentEl, snapshot);

    const issues = issuesForTarget(snapshot, this.target);
    if (issues.length > 0) {
      const section = this.section("issues", contentEl, t("vs.panel.issues"));
      section.setSummary(String(issues.length));
      renderPanelIssues(section.body, this.plugin, this.target, snapshot, {
        openProtocol: (path) => void this.openProtocol(path),
        copy: (text) => void this.copy(text),
        refresh: () => this.rediscover(),
        zoneDisplay: (zone) => this.zoneDisplay(zone),
      });
    }

    if (this.showsHealth()) {
      const section = this.section("health", contentEl, t("vs.panel.health"));
      renderPanelHealth(
        section.body,
        this.plugin,
        snapshot,
        () => this.rediscover(),
        {
          items: this.healthItemIds(),
          organize: this.target.kind === "project",
          onSummary: (stats) => {
            section.setSummary(healthSummaryText(stats));
            if (!this.healthTouched) {
              section.details.open = stats.pending > 0;
              this.lastHealthOpen = section.details.open;
            }
          },
        },
      );
    }

    const protocol = this.section("protocol", contentEl, t("vs.panel.protocol"));
    this.renderProtocol(protocol.body, snapshot);
    this.renderActions(protocol.body, snapshot);

    const rules = this.section("rules", contentEl, t("vs.panel.rules"));
    this.renderRules(rules.body, snapshot);

    const children = dashboardChildren(snapshot, this.target);
    if (children.length > 0) {
      const content = this.section("content", contentEl, t("vs.panel.children"));
      content.setSummary(String(children.length));
      this.renderChildren(content.body, snapshot, children);
    }
  }

  private section(
    id: PanelSectionId,
    parent: HTMLElement,
    title: string,
  ): PanelSectionHandle {
    const handle = panelSection(parent, title, this.sectionState[id]);
    this.sectionEls[id] = handle.details;
    return handle;
  }

  /** Guarda el estado abierto/cerrado antes de reconstruir el contenido. */
  private captureSectionState(): void {
    for (const id of Object.keys(this.sectionEls) as PanelSectionId[]) {
      const details = this.sectionEls[id];
      if (!details) continue;
      this.sectionState[id] = details.open;
      if (id === "health") {
        if (details.open !== this.lastHealthOpen) this.healthTouched = true;
        this.lastHealthOpen = details.open;
      }
    }
    this.sectionEls = {};
  }

  /** Salud solo en Project y en la zona privada (su exclusión de Git). */
  private showsHealth(): boolean {
    return (
      this.target.kind === "project" ||
      (this.target.kind === "zone" && this.target.zone === "private")
    );
  }

  private healthItemIds(): HealthItemId[] | undefined {
    if (this.target.kind === "project") return undefined;
    return ["gitignore"];
  }

  private canEditTitle(): boolean {
    return this.target.kind === "project" || this.target.kind === "subvault";
  }

  private canEditPublicAccess(): boolean {
    if (this.target.kind === "project" || this.target.kind === "zone") return true;
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return false;
    const sub = findSubvault(this.target.path, snapshot);
    if (!sub) return false;
    return allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type);
  }

  private displayAccess(value: PublicAccess | undefined): string {
    if (value === "allow") return t("vs.panel.publicAccessAllow");
    if (value === "deny") return t("vs.panel.publicAccessDeny");
    return this.target.kind === "project"
      ? t("vs.panel.valueUnset")
      : t("vs.panel.valueInherit");
  }

  private scopeLabelFor(role: "project" | "zone" | "subvault"): string {
    switch (role) {
      case "project":
        return t("vs.panel.scope.project");
      case "zone":
        return t("vs.panel.scope.zone");
      case "subvault":
        return t("vs.panel.scope.subvault");
      default: {
        const _exhaustive: never = role;
        return _exhaustive;
      }
    }
  }

  private titleDirty(): boolean {
    return this.canEditTitle() && this.draftTitle.trim() !== this.initialTitle;
  }

  private accessDirty(): boolean {
    return this.canEditPublicAccess() && this.draftPublicAccess !== this.initialPublicAccess;
  }

  private isDirty(): boolean {
    return this.titleDirty() || this.accessDirty();
  }

  private changeList(): string[] {
    const changes: string[] = [];
    if (this.titleDirty()) {
      changes.push(
        t("vs.panel.changeTitle", {
          from: this.initialTitle,
          to: this.draftTitle.trim(),
        }),
      );
    }
    if (this.accessDirty()) {
      changes.push(
        t("vs.panel.changeAccess", {
          from: this.displayAccess(this.initialPublicAccess),
          to: this.displayAccess(this.draftPublicAccess),
        }),
      );
    }
    return changes;
  }

  private syncDirty(): void {
    this.saveButton?.setDisabled(!this.canEditTitle() && !this.canEditPublicAccess() ? true : !this.isDirty());
    if (this.changesEl) {
      this.changesEl.setText(
        this.isDirty()
          ? t("vs.panel.changes", { list: this.changeList().join("; ") })
          : t("vs.panel.noChanges"),
      );
    }
  }

  private async openProtocol(path: string): Promise<void> {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) {
      new Notice(t("vs.panel.protocolMissing"));
      return;
    }
    await this.app.workspace.getLeaf(false).openFile(file);
  }

  private async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      new Notice(t("vs.panel.copied"));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    }
  }

  private async rediscover(): Promise<void> {
    if (this.rediscovering) return;
    this.rediscovering = true;
    try {
      const next = await discoverProjectVaultFromAppAsync(this.plugin.app);
      if (!next) {
        new Notice(t("vs.panel.noSnapshot"));
        return;
      }
      this.plugin.projectVault = next;
      refreshProjectVaultExplorer();
      const nodeExists =
        this.target.kind !== "subvault" ||
        Boolean(findSubvault(this.target.path, next));
      if (!nodeExists) this.target = { kind: "project" };
      this.trail = dashboardTrail(next, this.target);
      this.resetDrafts(next);
      this.render();
      new Notice(t("vs.panel.rediscovered"));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    } finally {
      this.rediscovering = false;
    }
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
        const next = mergeProjectPublicAccess(
          { ...snapshot.protocol, title },
          this.draftPublicAccess,
        );
        await this.plugin.app.vault.adapter.write(
          PROJECT_VAULT_PROTOCOL_NAME,
          serializeProjectVaultProtocol(next),
        );
      } else if (this.target.kind === "zone") {
        const next = mergeZonePublicAccess(
          snapshot.protocol,
          this.target.zone,
          this.draftPublicAccess,
        );
        await this.plugin.app.vault.adapter.write(
          PROJECT_VAULT_PROTOCOL_NAME,
          serializeProjectVaultProtocol(next),
        );
      } else {
        const sub = findSubvault(this.target.path, snapshot);
        if (!sub) return;
        const title = this.draftTitle.trim();
        if (!title) {
          new Notice(t("vs.panel.titleRequired"));
          return;
        }
        const base = { ...sub.protocol, title };
        const next = allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type)
          ? mergeSubVaultPublicAccess(base, this.draftPublicAccess)
          : (() => {
              const cleaned = { ...base };
              delete cleaned.publicAccess;
              return cleaned;
            })();
        const filePath = `${sub.path}/${SUBVAULT_PROTOCOL_NAME}`;
        await this.plugin.app.vault.adapter.write(
          filePath,
          serializeSubVaultProtocol(next),
        );
      }

      const refreshed = await discoverProjectVaultFromAppAsync(this.plugin.app);
      if (refreshed) {
        this.plugin.projectVault = refreshed;
        this.trail = dashboardTrail(refreshed, this.target);
        this.resetDrafts(refreshed);
      }
      refreshProjectVaultExplorer();
      if (this.plugin.projectVault) {
        applyProjectVaultHygiene(this.plugin.app, { syncFilters: false });
        syncProjectVaultIcons(this.plugin.app, this.plugin.settings);
      }
      new Notice(t("vs.panel.saved"));
      this.render();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    } finally {
      this.saving = false;
    }
  }
}
