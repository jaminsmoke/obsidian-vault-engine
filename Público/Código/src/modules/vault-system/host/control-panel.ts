import { Modal, Notice, TFile, setIcon } from "obsidian";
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
  resolveOptionalRules,
} from "../protocol/rules";
import {
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "../protocol/format";
import { findSubvault, type VaultTreeRole } from "../model/tree";
import {
  dashboardChildren,
  dashboardLabel,
  dashboardTrail,
  type DashboardTarget,
} from "../model/dashboard";
import { cascadeRowsAfterDraft, effectiveAfterDraft } from "../model/cascade";
import {
  mergeProjectCustomRules,
  mergeProjectPublicAccess,
  mergeSubVaultCustomRules,
  mergeSubVaultPublicAccess,
  mergeZoneCustomRules,
  mergeZonePublicAccess,
} from "../model/rule-edits";
import { effectiveUserRules, ownScopeUserRules } from "../model/user-rules";
import {
  clearUserRuleEvaluationCache,
  evaluateUserRuleCached,
} from "./user-rule-evaluation";
import type {
  ProjectVaultSnapshot,
  PublicAccess,
  ScopeUserRule,
  VaultZone,
} from "../model/types";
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
import { renderRuleRows, type RuleRowsRefresh } from "./panel-rules";
import {
  defaultPanelSectionState,
  panelSection,
  renderPanelTitle,
  type PanelSectionHandle,
  type PanelSectionId,
} from "./panel-sections";
import { renderPanelHeader } from "./panel-header";
import { renderPanelChildren } from "./panel-content";
import { renderPanelFixedRules } from "./panel-fixed-rules";
import { renderPanelUserRules } from "./panel-user-rules";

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

class VaultControlPanelModal extends Modal {
  private target: ControlPanelTarget;
  private trail: ControlPanelTarget[] = [];
  private draftTitle = "";
  private draftPublicAccess: PublicAccess | undefined;
  private draftCustomRules: ScopeUserRule[] = [];
  private initialTitle = "";
  private initialPublicAccess: PublicAccess | undefined;
  private initialCustomRules: ScopeUserRule[] = [];
  private saving = false;
  private rediscovering = false;
  private saveButton: HTMLButtonElement | null = null;
  private changesEl: HTMLElement | null = null;
  private rulesRefresh: RuleRowsRefresh | null = null;
  private confirmedClose = false;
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

  /** Cerrar con cambios sin guardar pide confirmación (P202). */
  override close(): void {
    if (!this.confirmedClose && this.isDirty()) {
      new ConfirmMessageModal(
        this.app,
        t("vs.panel.discardTitle"),
        t("vs.panel.discardBody"),
        t("vs.panel.discard"),
        () => {
          this.confirmedClose = true;
          super.close();
        },
        true,
      ).open();
      return;
    }
    super.close();
  }

  /** Cierre programático (abrir otro panel) sin preguntar. */
  dismiss(): void {
    this.confirmedClose = true;
    this.close();
  }

  private resetDrafts(snapshot: ProjectVaultSnapshot): void {
    const layers = optionalLayersForTarget(snapshot, this.target);
    const resolved = resolveOptionalRules(layers);
    this.draftTitle = resolved.title.value ?? "";
    this.draftPublicAccess = this.ownPublicAccess(snapshot);
    this.draftCustomRules = ownScopeUserRules(snapshot, this.target);
    this.initialTitle = this.draftTitle;
    this.initialPublicAccess = this.draftPublicAccess;
    this.initialCustomRules = JSON.parse(
      JSON.stringify(this.draftCustomRules),
    ) as ScopeUserRule[];
  }

  /** Valor propio del nivel abierto (no el heredado). */
  private ownPublicAccess(snapshot: ProjectVaultSnapshot): PublicAccess | undefined {
    if (this.target.kind === "project") return snapshot.protocol.rules?.publicAccess;
    if (this.target.kind === "zone") {
      return snapshot.protocol.zoneRules?.[this.target.zone]?.publicAccess;
    }
    return findSubvault(this.target.path, snapshot)?.protocol.publicAccess;
  }

  /** Navega dentro de la misma ventana (P196), protegiendo el borrador (P202). */
  private navigate(target: ControlPanelTarget): void {
    if (this.isDirty()) {
      new ConfirmMessageModal(
        this.app,
        t("vs.panel.discardTitle"),
        t("vs.panel.discardBody"),
        t("vs.panel.discard"),
        () => this.applyNavigation(target),
        true,
      ).open();
      return;
    }
    this.applyNavigation(target);
  }

  private applyNavigation(target: ControlPanelTarget): void {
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

  private renderActions(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    const path = this.protocolPath(snapshot);
    const json = this.protocolJson(snapshot);

    const bar = contentEl.createDiv({ cls: "ve-vault-actionbar" });
    const action = (icon: string, label: string, run: () => void): void => {
      const button = bar.createEl("button", { cls: "ve-vault-action" });
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      setIcon(button, icon);
      button.addEventListener("click", run);
    };
    action("folder-open", t("vs.panel.openProtocol"), () =>
      void this.openProtocol(path),
    );
    action("copy", t("vs.panel.copyPath"), () => void this.copy(path));
    action("braces", t("vs.panel.copyJson"), () => void this.copy(json));
    action("refresh-cw", t("vs.panel.rediscover"), () =>
      void this.rediscover(),
    );

    const preview = contentEl.createEl("details", { cls: "ve-vault-json-preview" });
    preview.createEl("summary", { text: t("vs.panel.preview") });
    preview.createEl("pre", { text: json });
  }

  private renderUserRules(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    renderPanelUserRules(contentEl, {
      snapshot,
      target: this.target,
      ownRules: this.draftCustomRules,
      scopeLabel: (role) => this.scopeLabelFor(role),
      onChange: (rules) => {
        this.draftCustomRules = rules;
        this.syncDirty();
        this.render();
      },
    });
  }

  private ruleScopePath(snapshot: ProjectVaultSnapshot): string {
    return this.target.kind === "project" ? snapshot.root : this.target.path;
  }

  /** Estado de evaluación de cada regla en su fila (P207), sin bloquear el panel. */
  private async refreshRuleStatuses(): Promise<void> {
    const snapshot = this.plugin.projectVault;
    if (!snapshot) return;
    const scopePath = this.ruleScopePath(snapshot);
    const rules = effectiveUserRules(snapshot, this.target, this.draftCustomRules);
    for (const rule of rules) {
      const el = this.contentEl.querySelector<HTMLElement>(
        `[data-rule-status="${CSS.escape(rule.id)}"]`,
      );
      if (!el) continue;
      if (!rule.enabled) {
        el.textContent = t("vs.panel.ruleEvalOff");
        el.dataset.status = "off";
        continue;
      }
      el.textContent = t("vs.panel.ruleEvalChecking");
      delete el.dataset.status;
      try {
        const result = await evaluateUserRuleCached(
          this.plugin.app.vault.adapter,
          rule,
          scopePath,
        );
        if (!el.isConnected) return;
        el.dataset.status = result.status;
        const worst = result.offenders[0];
        el.textContent =
          result.status === "ok"
            ? t("vs.panel.ruleEvalOk", { count: result.scanned })
            : result.status === "fail"
              ? `${t("vs.panel.ruleEvalFail", { count: result.violationCount })}${worst ? ` — ${t("vs.panel.ruleEvalWorst", { path: worst.path, lines: worst.lines })}` : ""}`
              : result.status === "unknown"
                ? t("vs.panel.ruleEvalUnknown", { count: result.scanned })
                : t("vs.panel.ruleEvalError");
        if (result.offenders.length > 0) {
          el.setAttribute(
            "title",
            result.offenders.map((o) => `${o.path}: ${o.lines}`).join("\n"),
          );
        }
      } catch {
        if (el.isConnected) {
          el.dataset.status = "error";
          el.textContent = t("vs.panel.ruleEvalError");
        }
      }
    }
  }

  private renderRules(contentEl: HTMLElement, snapshot: ProjectVaultSnapshot): void {
    contentEl.createEl("p", {
      text: t("vs.panel.intro"),
      cls: "ve-modal-hint",
    });

    this.rulesRefresh = renderRuleRows(contentEl, {
      targetKind: this.target.kind,
      nodeRole: this.nodeRole(),
      titleApplicable: this.canEditTitle(),
      accessApplicable: this.canEditPublicAccess(),
      draftTitle: this.draftTitle,
      draftAccess: this.draftPublicAccess,
      rows: this.cascadeRowsWithDraft(snapshot),
      allowRisk: this.allowRisk(),
      displayAccess: (value) => this.displayAccess(value),
      scopeLabel: (role) => this.scopeLabelFor(role),
      onTitleChange: (value) => {
        this.draftTitle = value;
        this.refreshRuleRows();
        this.syncDirty();
      },
      onAccessChange: (value) => {
        this.draftPublicAccess = value;
        this.refreshRuleRows();
        this.syncDirty();
      },
    });
    this.refreshRuleRows();
  }

  private cascadeRowsWithDraft(
    snapshot: ProjectVaultSnapshot,
  ): ReturnType<typeof cascadeRowsAfterDraft> {
    const draft: { title?: string; publicAccess?: PublicAccess } = {};
    if (this.canEditTitle()) draft.title = this.draftTitle;
    if (this.canEditPublicAccess()) draft.publicAccess = this.draftPublicAccess;
    return cascadeRowsAfterDraft(snapshot, this.target, draft);
  }

  /** Refresca línea y efectivo sin reconstruir los controles (foco intacto). */
  private refreshRuleRows(): void {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.rulesRefresh) return;
    this.rulesRefresh(this.cascadeRowsWithDraft(snapshot), this.allowRisk());
  }

  private allowRisk(): boolean {
    const snapshot = this.plugin.projectVault;
    if (!snapshot || !this.canEditPublicAccess()) return false;
    const before = resolveOptionalRules(
      optionalLayersForTarget(snapshot, this.target),
    ).publicAccess.value;
    const after = effectiveAfterDraft(
      snapshot,
      this.target,
      this.draftPublicAccess,
    );
    return after === "allow" && before !== "allow";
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
    const scrollTop = contentEl.scrollTop;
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
    const issues = issuesForTarget(snapshot, this.target);
    renderPanelHeader(contentEl, this.target, snapshot, {
      zoneDisplay: (zone) => this.zoneDisplay(zone),
      publicationDisplay: (current) => this.publicationDisplay(current),
      issuesCount: issues.length,
      onJumpToIssues: () => this.jumpToIssues(),
    });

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
          userRules: effectiveUserRules(snapshot, this.target, this.draftCustomRules),
          ruleScopePath: this.ruleScopePath(snapshot),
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

    const userRules = this.section("userRules", contentEl, t("vs.panel.rules"));
    this.renderUserRules(userRules.body, snapshot);
    void this.refreshRuleStatuses();

    const inheritance = this.section(
      "inheritance",
      contentEl,
      t("vs.panel.inheritance"),
    );
    this.renderRules(inheritance.body, snapshot);

    const fixedRules = this.section(
      "fixedRules",
      contentEl,
      t("vs.panel.fixedRules"),
      "lock",
    );
    renderPanelFixedRules(fixedRules.body, snapshot, this.target);

    const children = dashboardChildren(snapshot, this.target);
    if (children.length > 0) {
      const content = this.section("content", contentEl, t("vs.panel.children"));
      content.setSummary(String(children.length));
      renderPanelChildren(
        content.body,
        snapshot,
        children,
        (zone) => this.zoneDisplay(zone),
        (child) => this.navigate(child),
      );
    }

    const advanced = this.section(
      "advanced",
      contentEl,
      t("vs.panel.advanced"),
      "settings",
    );
    this.renderActions(advanced.body, snapshot);

    this.renderFooter(contentEl);
    contentEl.scrollTop = scrollTop;
  }

  private jumpToIssues(): void {
    const section = this.sectionEls.issues;
    if (!section) return;
    section.open = true;
    section.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  private section(
    id: PanelSectionId,
    parent: HTMLElement,
    title: string,
    icon?: string,
    summary?: string,
  ): PanelSectionHandle {
    const handle = panelSection(
      parent,
      title,
      this.sectionState[id],
      icon,
      summary,
    );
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

  private customRulesDirty(): boolean {
    return JSON.stringify(this.draftCustomRules) !== JSON.stringify(this.initialCustomRules);
  }

  private isDirty(): boolean {
    return this.titleDirty() || this.accessDirty() || this.customRulesDirty();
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
    if (this.customRulesDirty()) {
      changes.push(t("vs.panel.changeCustomRules"));
    }
    return changes;
  }

  private syncDirty(): void {
    const dirty = this.isDirty();
    if (this.saveButton) this.saveButton.disabled = !dirty;
    if (!this.changesEl) return;
    const changes = this.changeList();
    this.changesEl.setText(
      dirty
        ? t("vs.panel.footerChanges", { count: changes.length })
        : t("vs.panel.noChanges"),
    );
    this.changesEl.toggleClass("is-dirty", dirty);
    if (dirty) {
      this.changesEl.setAttribute("title", changes.join("; "));
    } else {
      this.changesEl.removeAttribute("title");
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
      clearUserRuleEvaluationCache();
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
        const next = mergeProjectCustomRules(
          mergeProjectPublicAccess(
            { ...snapshot.protocol, title },
            this.draftPublicAccess,
          ),
          this.draftCustomRules,
        );
        await this.plugin.app.vault.adapter.write(
          PROJECT_VAULT_PROTOCOL_NAME,
          serializeProjectVaultProtocol(next),
        );
      } else if (this.target.kind === "zone") {
        const next = mergeZoneCustomRules(
          mergeZonePublicAccess(
            snapshot.protocol,
            this.target.zone,
            this.draftPublicAccess,
          ),
          this.target.zone,
          this.draftCustomRules,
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
        const withAccess = allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type)
          ? mergeSubVaultPublicAccess(base, this.draftPublicAccess)
          : (() => {
              const cleaned = { ...base };
              delete cleaned.publicAccess;
              return cleaned;
            })();
        const next = mergeSubVaultCustomRules(withAccess, this.draftCustomRules);
        const filePath = `${sub.path}/${SUBVAULT_PROTOCOL_NAME}`;
        await this.plugin.app.vault.adapter.write(
          filePath,
          serializeSubVaultProtocol(next),
        );
      }

      const refreshed = await discoverProjectVaultFromAppAsync(this.plugin.app);
      if (refreshed) {
        this.plugin.projectVault = refreshed;
        clearUserRuleEvaluationCache();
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
