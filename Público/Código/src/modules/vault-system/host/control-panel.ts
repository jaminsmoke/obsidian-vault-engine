import { Modal, Notice } from "obsidian";
import { t } from "../../../core/i18n";
import { ConfirmMessageModal } from "../../../ui/modals";
import type VaultEnginePlugin from "../../../main";
import { findSubvault } from "../model/tree";
import { dashboardLabel, zoneSubvaultCounts, type DashboardTarget } from "../model/dashboard";
import { effectiveUserRules } from "../model/user-rules";
import type { ProjectVaultSnapshot } from "../model/types";
import { issuesForTarget } from "../model/issues";
import { PANEL_CLASS } from "./panel-classes";
import { ruleIcon } from "./panel-inputs";
import {
  publicationDisplayForSnapshot,
  renderPanelAdvanced,
  zoneDisplayLabel,
} from "./panel-advanced";
import { ruleEvalAdapterForApp } from "./obsidian";
import { renderPanelHealth } from "./panel-health";
import { renderPanelIssues } from "./panel-issues";
import { renderRuleRows, type RuleRowsRefresh } from "./panel-rules";
import { panelScopeLabel, renderPanelTitle, type PanelSectionId } from "./panel-sections";
import {
  panelSectionsForNode,
  renderPanelSectionMenu,
  renderPanelSidebar,
  type PanelSectionMenuItem,
} from "./panel-sidebar";
import { renderPanelHeader } from "./panel-header";
import { renderPanelFixedRules } from "./panel-fixed-rules";
import { renderPanelDetailsForNode } from "./panel-details";
import { renderPanelUserRules } from "./panel-user-rules";
import { refreshPanelRuleStatuses } from "./panel-user-rule-status";
import { runPanelLintRule, userRuleScopePath } from "./panel-lint-rule";
import { noticeError } from "./notices";
import {
  canEditPublicAccess,
  cascadeRowsForDraft,
  createDraftState,
  draftBecomesPublic,
  draftChangeList,
  isDraftDirty,
  protocolJsonFor,
  protocolPathFor,
  publicAccessLabel,
  showsHealthFor,
  type ControlDraftState,
} from "./panel-draft";
import {
  copyToClipboard,
  openProtocolFile,
  rediscoverProjectVault,
  saveControlPanelDraft,
} from "./panel-actions";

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
    previous.dismiss();
  }
  const modal: VaultControlPanelModal = new VaultControlPanelModal(plugin, target, () => {
    if (activePanel === modal) activePanel = null;
  });
  activePanel = modal;
  modal.open();
}

/**
 * Modal del panel (P232): orquesta navegación, render por sección y pie.
 * El estado de borradores vive en `panel-draft` y las acciones en `panel-actions`.
 */
class VaultControlPanelModal extends Modal {
  private target: ControlPanelTarget;
  private activeSection: PanelSectionId = "details";
  private resetViewportScroll = false;
  private state: ControlDraftState | null = null;
  private saving = false;
  private rediscovering = false;
  private saveButton: HTMLButtonElement | null = null;
  private changesEl: HTMLElement | null = null;
  private rulesRefresh: RuleRowsRefresh | null = null;
  private confirmedClose = false;

  constructor(
    private readonly plugin: VaultEnginePlugin,
    target: ControlPanelTarget,
    private readonly onClosed?: () => void,
  ) {
    super(plugin.app);
    this.target = target;
    this.modalEl.addClass("ve-vault-modal-wide");
  }

  onOpen(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) {
      this.close();
      return;
    }
    this.activeSection = "details";
    this.resetViewportScroll = true;
    this.state = createDraftState(snapshot, this.target);
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
    this.onClosed?.();
  }

  /** Cerrar con cambios sin guardar pide confirmación (P202). */
  override close(): void {
    if (!this.confirmedClose && this.isDirty()) {
      this.confirmDiscard(() => {
        this.confirmedClose = true;
        super.close();
      });
      return;
    }
    super.close();
  }

  /** Cierre programático (abrir otro panel) sin preguntar. */
  dismiss(): void {
    this.confirmedClose = true;
    this.close();
  }

  private get draft(): ControlDraftState["draft"] {
    if (!this.state) throw new Error("control panel draft not initialised");
    return this.state.draft;
  }

  private isDirty(): boolean {
    const snapshot = this.plugin.projectVault;
    return Boolean(snapshot && this.state && isDraftDirty(snapshot, this.target, this.state));
  }

  private confirmDiscard(onConfirm: () => void): void {
    new ConfirmMessageModal(
      this.app,
      t("vs.panel.discardTitle"),
      t("vs.panel.discardBody"),
      t("vs.panel.discard"),
      onConfirm,
      true,
    ).open();
  }

  /** Navega dentro de la misma ventana (P196), protegiendo el borrador (P202). */
  private navigate(target: ControlPanelTarget): void {
    if (this.isDirty()) {
      this.confirmDiscard(() => this.applyNavigation(target));
      return;
    }
    this.applyNavigation(target);
  }

  private applyNavigation(target: ControlPanelTarget): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return;
    this.target = target;
    if (!this.sectionsForNode(snapshot, target).some((s) => s.id === this.activeSection)) {
      this.activeSection = "details";
    }
    this.resetViewportScroll = true;
    this.state = createDraftState(snapshot, target);
    this.render();
  }

  private sectionsForNode(
    snapshot: ProjectVaultSnapshot,
    node: ControlPanelTarget,
  ): PanelSectionMenuItem[] {
    return panelSectionsForNode(snapshot, node, showsHealthFor(node));
  }

  private showSection(id: PanelSectionId): void {
    this.activeSection = id;
    this.resetViewportScroll = true;
    this.render();
  }

  private render(): void {
    const { contentEl } = this;
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.state) {
      this.close();
      return;
    }
    const previousScroll =
      contentEl.querySelector<HTMLElement>(".ve-vault-viewport-body")?.scrollTop ?? 0;
    contentEl.empty();
    contentEl.addClass("ve-vault-dashboard");

    const sub =
      this.target.kind === "subvault" ? findSubvault(this.target.path, snapshot) : undefined;
    renderPanelTitle(
      this.titleEl,
      dashboardLabel(snapshot, this.target),
      panelScopeLabel(this.target.kind),
      this.target.kind,
      sub?.protocol.type,
    );

    const sections = this.sectionsForNode(snapshot, this.target);
    if (!sections.some((section) => section.id === this.activeSection)) {
      this.activeSection = "details";
    }

    const layout = contentEl.createDiv({ cls: "ve-vault-layout" });
    const sidebar = layout.createDiv({ cls: "ve-vault-sidebar" });
    renderPanelSidebar(sidebar, {
      snapshot,
      selected: this.target,
      onSelect: (node) => this.navigate(node),
    });
    renderPanelSectionMenu(sidebar, {
      sections,
      active: this.activeSection,
      onSelect: (id) => this.showSection(id),
    });

    const viewport = layout.createDiv({ cls: "ve-vault-viewport" });
    const body = viewport.createDiv({ cls: "ve-vault-viewport-body" });
    const issues = issuesForTarget(snapshot, this.target);
    renderPanelHeader(body, this.target, snapshot, {
      zoneDisplay: (zone) => zoneDisplayLabel(zone),
      publicationDisplay: (current) => publicationDisplayForSnapshot(current),
      issuesCount: issues.length,
      onJumpToIssues: () => this.showSection("issues"),
    });
    this.renderActiveSection(body, snapshot, issues);
    this.renderFooter(viewport);
    body.scrollTop = this.resetViewportScroll ? 0 : previousScroll;
    this.resetViewportScroll = false;
  }

  private renderActiveSection(
    viewport: HTMLElement,
    snapshot: ProjectVaultSnapshot,
    issues: ReturnType<typeof issuesForTarget>,
  ): void {
    switch (this.activeSection) {
      case "issues":
        this.renderIssues(viewport, snapshot, issues);
        break;
      case "health":
        renderPanelHealth(viewport, this.plugin, snapshot, () => this.rediscover(), {
          items: this.target.kind === "project" ? undefined : ["gitignore"],
          organize: this.target.kind === "project",
          userRules: effectiveUserRules(snapshot, this.target, this.draft.customRules),
          ruleScopePath: userRuleScopePath(snapshot, this.target),
        });
        break;
      case "details":
        this.renderDetails(viewport, snapshot);
        break;
      case "userRules":
        this.renderUserRules(viewport, snapshot);
        void refreshPanelRuleStatuses(
          viewport,
          ruleEvalAdapterForApp(this.plugin.app),
          snapshot,
          this.target,
          this.draft.customRules,
        );
        break;
      case "inheritance":
        this.renderInheritance(viewport, snapshot);
        break;
      case "advanced":
        this.renderAdvanced(viewport, snapshot);
        break;
    }
  }

  private renderIssues(
    viewport: HTMLElement,
    snapshot: ProjectVaultSnapshot,
    issues: ReturnType<typeof issuesForTarget>,
  ): void {
    if (issues.length === 0) {
      viewport.createEl("p", { text: t("vs.panel.noIssues"), cls: PANEL_CLASS.hint });
      return;
    }
    renderPanelIssues(viewport, this.plugin, this.target, snapshot, {
      openProtocol: (path) => void openProtocolFile(this.app, path),
      copy: (text) => void copyToClipboard(text),
      refresh: () => this.rediscover(),
      zoneDisplay: (zone) => zoneDisplayLabel(zone),
    });
  }

  /** Detalles del ámbito (P209/P211/P213): delega por ámbito en panel-details. */
  private renderDetails(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    const counts =
      this.target.kind === "zone" ? zoneSubvaultCounts(snapshot, this.target.zone) : undefined;
    renderPanelDetailsForNode(contentEl, {
      title: this.draft.title,
      targetKind: this.target.kind,
      ...(this.target.kind === "project" ? { projectId: snapshot.protocol.id } : {}),
      ...(this.target.kind === "zone" && counts
        ? { zoneLabel: zoneDisplayLabel(this.target.zone), visible: counts.visible, total: counts.total }
        : {}),
      path: this.target.kind === "project" ? snapshot.root || "/" : this.target.path,
      onTitleChange: (value) => {
        this.draft.title = value;
        this.syncDirty();
      },
    });
  }

  private ruleGroupTitle(parent: HTMLElement, icon: string, label: string): void {
    const group = parent.createDiv({ cls: "ve-vault-rules-group" });
    ruleIcon(group, icon);
    group.createSpan({ text: label });
  }

  private renderUserRules(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    this.ruleGroupTitle(contentEl, "list-checks", t("vs.panel.userRulesGroup"));
    renderPanelUserRules(contentEl, {
      snapshot,
      target: this.target,
      ownRules: this.draft.customRules,
      scopeLabel: panelScopeLabel,
      onChange: (rules) => {
        this.draft.customRules = rules;
        this.syncDirty();
        this.render();
      },
      onRunLint: (ruleId) => void this.runLint(contentEl, snapshot, ruleId),
    });
    this.ruleGroupTitle(contentEl, "lock", t("vs.panel.systemRules"));
    renderPanelFixedRules(contentEl, snapshot, this.target);
  }

  private async runLint(
    contentEl: HTMLElement,
    snapshot: ProjectVaultSnapshot,
    ruleId: string,
  ): Promise<void> {
    const settings = this.plugin.settings;
    await runPanelLintRule(
      contentEl,
      ruleEvalAdapterForApp(this.plugin.app),
      snapshot,
      this.target,
      this.draft.customRules,
      ruleId,
      this.app,
      { modoSeguro: settings.modoSeguro, carpetasConfiables: settings.carpetasConfiables },
      async (folder) => {
        if (settings.carpetasConfiables.includes(folder)) return;
        settings.carpetasConfiables = [...settings.carpetasConfiables, folder];
        await this.plugin.saveSettings();
      },
    );
  }

  /** Sección «Herencia»: cascada de `publicAccess` con el borrador aplicado. */
  private renderInheritance(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    contentEl.createEl("p", { text: t("vs.panel.intro"), cls: PANEL_CLASS.hint });
    this.rulesRefresh = renderRuleRows(contentEl, {
      targetKind: this.target.kind,
      nodeRole: this.target.kind,
      accessApplicable: canEditPublicAccess(snapshot, this.target),
      draftAccess: this.draft.publicAccess,
      rows: cascadeRowsForDraft(snapshot, this.target, this.draft.publicAccess),
      allowRisk: this.allowRisk(),
      displayAccess: (value) => publicAccessLabel(this.target, value),
      scopeLabel: panelScopeLabel,
      onAccessChange: (value) => {
        this.draft.publicAccess = value;
        this.refreshRuleRows();
        this.syncDirty();
      },
    });
    this.refreshRuleRows();
  }

  /** Refresca línea y efectivo sin reconstruir los controles (foco intacto). */
  private refreshRuleRows(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.rulesRefresh) return;
    this.rulesRefresh(
      cascadeRowsForDraft(snapshot, this.target, this.draft.publicAccess),
      this.allowRisk(),
    );
  }

  private allowRisk(): boolean {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !canEditPublicAccess(snapshot, this.target)) return false;
    return draftBecomesPublic(snapshot, this.target, this.draft.publicAccess);
  }

  private renderAdvanced(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    renderPanelAdvanced(contentEl, {
      app: this.plugin.app,
      adapter: this.plugin.app.vault.adapter,
      path: protocolPathFor(snapshot, this.target),
      json: protocolJsonFor(snapshot, this.target),
      onOpenProtocol: (path) => void openProtocolFile(this.app, path),
      onCopy: (text) => void copyToClipboard(text),
      onRediscover: () => void this.rediscover(),
      onGateInstalled: () => this.render(),
    });
  }

  private renderFooter(contentEl: HTMLElement): void {
    const footer = contentEl.createDiv({ cls: "ve-vault-footer" });
    this.changesEl = footer.createSpan({ cls: "ve-vault-footer-status" });
    const actions = footer.createDiv({ cls: "ve-vault-footer-actions" });
    const cancel = actions.createEl("button", { text: t("common.cancel") });
    cancel.addEventListener("click", () => this.close());
    const save = actions.createEl("button", {
      text: t("vs.panel.saveChanges"),
      cls: "mod-cta",
    });
    save.addEventListener("click", () => this.requestSave());
    this.saveButton = save;
    this.syncDirty();
  }

  private syncDirty(): void {
    const snapshot = this.plugin.projectVault;
    const dirty = this.isDirty();
    if (this.saveButton) this.saveButton.disabled = !dirty;
    if (!this.changesEl) return;
    const changes =
      dirty && snapshot && this.state ? draftChangeList(snapshot, this.target, this.state) : [];
    this.changesEl.setText(
      dirty ? t("vs.panel.footerChanges", { count: changes.length }) : t("vs.panel.noChanges"),
    );
    this.changesEl.toggleClass("is-dirty", dirty);
    if (dirty) {
      this.changesEl.setAttribute("title", changes.join("; "));
    } else {
      this.changesEl.removeAttribute("title");
    }
  }

  private requestSave(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.isDirty()) return;
    if (draftBecomesPublic(snapshot, this.target, this.draft.publicAccess)) {
      new ConfirmMessageModal(
        this.app,
        t("vs.panel.confirmAllowTitle"),
        t("vs.panel.confirmAllowBody"),
        t("vs.panel.save"),
        () => void this.save(),
        true,
      ).open();
      return;
    }
    void this.save();
  }

  private async rediscover(): Promise<void> {
    if (this.rediscovering) return;
    this.rediscovering = true;
    try {
      const next = await rediscoverProjectVault(this.plugin);
      if (!next) return;
      if (this.target.kind === "subvault" && !findSubvault(this.target.path, next)) {
        this.target = { kind: "project" };
      }
      this.state = createDraftState(next, this.target);
      this.render();
      new Notice(t("vs.panel.rediscovered"));
    } catch (error) {
      noticeError(error);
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
      const refreshed = await saveControlPanelDraft(
        this.plugin,
        snapshot,
        this.target,
        this.draft,
      );
      if (refreshed === false) return;
      if (refreshed) this.state = createDraftState(refreshed, this.target);
      this.render();
    } catch (error) {
      noticeError(error);
    } finally {
      this.saving = false;
    }
  }
}
