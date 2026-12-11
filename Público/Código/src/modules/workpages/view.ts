import {
  MarkdownRenderChild,
  MarkdownRenderer,
  TextFileView,
  type MarkdownPostProcessorContext,
  type TFile,
  type WorkspaceLeaf,
} from "obsidian";
import { t } from "../../core/i18n";
import { errorMessage } from "../../core/runtime/errors";
import { refreshLeafHeader } from "../../core/runtime/leaf-header";
import type VaultEnginePlugin from "../../main";
import { WorkflowCard } from "../workflows/ui/card/card";
import { registerWorkpageOpening, type WorkpageOpening } from "./open-context";
import {
  detectWorkpageKind,
  parseWorkpageDocument,
  stripMarkdownFrontmatter,
  workpageFileExtensions,
  workpageRefToPanelSource,
  type WorkpageDocument,
} from "./format";

export { workpageFileExtensions };

/** Id estable de vista Obsidian (legado `composio-*`; no renombrar). */
export const WORKPAGE_VIEW_TYPE = "composio-workpage";

/**
 * Vista de work page: `.workpage` puede ser JSON (protocolo) o Markdown
 * (texto + bloques `composio` / `ve-workflow` vía el render de Obsidian).
 */
export class WorkpageView extends TextFileView {
  private rootEl: HTMLElement | null = null;
  private cards: MarkdownRenderChild[] = [];
  private renderToken = 0;
  private opening?: WorkpageOpening;

  constructor(
    leaf: WorkspaceLeaf,
    private readonly plugin: VaultEnginePlugin,
  ) {
    super(leaf);
  }

  getViewType(): string {
    return WORKPAGE_VIEW_TYPE;
  }

  getDisplayText(): string {
    return this.file?.basename ?? t("wp.viewTitle");
  }

  getIcon(): string {
    return "layout-dashboard";
  }

  /** P194: el título depende del archivo; refresca la pestaña al cargarlo. */
  async onLoadFile(file: TFile): Promise<void> {
    await super.onLoadFile(file);
    refreshLeafHeader(this.leaf);
  }

  async onOpen(): Promise<void> {
    this.contentEl.empty();
    this.contentEl.addClass("ve-workpage-view");
    this.rootEl = this.contentEl.createDiv({ cls: "ve-workpage-root" });
    void this.render();
  }

  async onClose(): Promise<void> {
    this.opening = undefined;
    this.clearCards();
    this.rootEl = null;
  }

  setViewData(data: string, _clear: boolean): void {
    this.data = data;
    void this.render();
  }

  getViewData(): string {
    return this.data;
  }

  clear(): void {
    this.data = "";
    this.opening = undefined;
    this.clearCards();
    this.rootEl?.empty();
  }

  private clearCards(): void {
    for (const card of this.cards) this.removeChild(card);
    this.cards = [];
  }

  private panelContext(): MarkdownPostProcessorContext {
    const path = this.file?.path ?? "";
    const ctx: Pick<MarkdownPostProcessorContext, "docId" | "sourcePath" | "frontmatter" | "addChild" | "getSectionInfo"> = {
      docId: path,
      sourcePath: path,
      frontmatter: {},
      addChild: (child) => {
        this.addChild(child);
      },
      getSectionInfo: () => null,
    };
    return ctx;
  }

  private bannerUrl(path: string): string | undefined {
    const file = this.app.vault.getFileByPath(path);
    return file ? this.app.vault.getResourcePath(file) : undefined;
  }

  private async render(): Promise<void> {
    if (!this.rootEl) return;
    const token = ++this.renderToken;
    const path = this.file?.path;
    if (path && this.opening?.path !== path) {
      const opening = { path, isCurrent: () => this.opening === opening && this.file?.path === path };
      this.opening = opening;
      registerWorkpageOpening(this.rootEl, opening);
    }
    this.clearCards();
    this.rootEl.empty();

    const kind = detectWorkpageKind(this.data || "");
    this.rootEl.setAttr("data-workpage-kind", kind);

    if (kind === "markdown") {
      await this.renderMarkdown(token);
      return;
    }
    this.renderJson();
  }

  private async renderMarkdown(token: number): Promise<void> {
    if (!this.rootEl) return;
    const host = this.rootEl.createDiv({ cls: "ve-workpage-markdown markdown-preview-view" });
    const path = this.file?.path ?? "";
    try {
      await MarkdownRenderer.render(
        this.app,
        stripMarkdownFrontmatter(this.data || ""),
        host,
        path,
        this,
      );
    } catch (error) {
      if (token !== this.renderToken) return;
      host.empty();
      host.createDiv({
        cls: "ve-block-error",
        text: errorMessage(error),
      });
    }
    if (token === this.renderToken) {
      const workflows = Array.from(host.querySelectorAll(".ve-workflow-card[data-workflow]"))
        .flatMap((card) => {
          const id = card.getAttribute("data-workflow");
          return id ? [id] : [];
        });
      this.renderDetails("markdown", workflows);
    }
  }

  private renderJson(): void {
    if (!this.rootEl) return;

    let document: WorkpageDocument;
    try {
      document = parseWorkpageDocument(this.data || "{}");
    } catch (error) {
      this.rootEl.createDiv({
        cls: "ve-block-error",
        text: errorMessage(error),
      });
      return;
    }

    const header = this.rootEl.createDiv({ cls: "ve-workpage-header" });
    if (document.header?.banner) {
      const url = this.bannerUrl(document.header.banner);
      if (url) {
        header.createEl("img", {
          cls: "ve-workpage-banner",
          attr: { src: url, alt: "" },
        });
      } else {
        header.createDiv({
          cls: "ve-workpage-banner-missing",
          text: t("wp.bannerMissing", { path: document.header.banner }),
        });
      }
    }
    header.createEl("h1", { text: document.title });
    const lead = document.header?.subtitle ?? document.description;
    if (lead) {
      header.createEl("p", {
        cls: "ve-workpage-description",
        text: lead,
      });
    }
    if (document.description && document.header?.subtitle) {
      header.createEl("p", {
        cls: "ve-workpage-description",
        text: document.description,
      });
    }

    if (document.sections?.length) {
      const sections = this.rootEl.createDiv({ cls: "ve-workpage-sections" });
      for (const section of document.sections) {
        const block = sections.createDiv({ cls: "ve-workpage-section" });
        block.createEl("h2", { text: section.title });
        if (section.body) {
          block.createEl("p", { text: section.body });
        }
      }
    }

    if (!document.workflows.length) {
      this.rootEl.createDiv({
        cls: "ve-workpage-empty",
        text: t("wp.noWorkflows"),
      });
      this.renderDetails("json");
      return;
    }

    const list = this.rootEl.createDiv({ cls: "ve-workpage-workflows" });
    const ctx = this.panelContext();
    for (const ref of document.workflows) {
      const section = list.createDiv({ cls: "ve-workpage-workflow" });
      const host = section.createDiv();
      const card = new WorkflowCard(
        host,
        this.plugin,
        ctx,
        workpageRefToPanelSource(ref),
        "h2",
      );
      this.addChild(card);
      this.cards.push(card);
    }
    this.renderDetails("json", document.workflows.map((ref) => ref.workflow));
  }

  private renderDetails(kind: "json" | "markdown", workflows: string[] = []): void {
    if (!this.rootEl) return;
    const details = this.rootEl.createEl("details", { cls: "ve-workpage-details" });
    details.createEl("summary", { text: t("wp.details") });
    details.createEl("p", { text: t(kind === "json" ? "wp.formatJson" : "wp.formatMarkdown") });
    if (workflows.length) {
      const list = details.createEl("ul");
      for (const id of new Set(workflows)) list.createEl("li").createEl("code", { text: id });
    }
  }
}
