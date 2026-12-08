import {
  MarkdownRenderChild,
  TextFileView,
  type MarkdownPostProcessorContext,
  type WorkspaceLeaf,
} from "obsidian";
import { errorMessage } from "../../lib/errors";
import type ComposioToolsPlugin from "../../main";
import { WorkflowCard } from "../ui/card";
import {
  parseWorkpageDocument,
  workpageFileExtensions,
  workpageRefToPanelSource,
  type WorkpageDocument,
} from "./format";

export { workpageFileExtensions };

export const WORKPAGE_VIEW_TYPE = "composio-workpage";

/**
 * Vista mínima de work page: chrome de la herramienta + una tarjeta por workflow.
 * El grafo sigue en los `.workflow`; aquí solo se presenta y ejecuta.
 */
export class WorkpageView extends TextFileView {
  private rootEl: HTMLElement | null = null;
  private cards: MarkdownRenderChild[] = [];

  constructor(
    leaf: WorkspaceLeaf,
    private readonly plugin: ComposioToolsPlugin,
  ) {
    super(leaf);
  }

  getViewType(): string {
    return WORKPAGE_VIEW_TYPE;
  }

  getDisplayText(): string {
    return this.file?.basename ?? "Work page";
  }

  getIcon(): string {
    return "layout-dashboard";
  }

  async onOpen(): Promise<void> {
    this.contentEl.empty();
    this.contentEl.addClass("composio-workpage-view");
    this.rootEl = this.contentEl.createDiv({ cls: "composio-workpage-root" });
    this.render();
  }

  async onClose(): Promise<void> {
    this.clearCards();
    this.rootEl = null;
  }

  setViewData(data: string, _clear: boolean): void {
    this.data = data;
    this.render();
  }

  getViewData(): string {
    return this.data;
  }

  clear(): void {
    this.data = "";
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

  private render(): void {
    if (!this.rootEl) return;
    this.clearCards();
    this.rootEl.empty();

    let document: WorkpageDocument;
    try {
      document = parseWorkpageDocument(this.data || "{}");
    } catch (error) {
      this.rootEl.createDiv({
        cls: "composio-block-error",
        text: errorMessage(error),
      });
      return;
    }

    const header = this.rootEl.createDiv({ cls: "composio-workpage-header" });
    header.createEl("p", {
      cls: "composio-workpage-kicker",
      text: "Work page",
    });
    header.createEl("h1", { text: document.title });
    if (document.description) {
      header.createEl("p", {
        cls: "composio-workpage-description",
        text: document.description,
      });
    }

    if (!document.workflows.length) {
      this.rootEl.createDiv({
        cls: "composio-workpage-empty",
        text: "Esta página aún no referencia ningún workflow.",
      });
      return;
    }

    const list = this.rootEl.createDiv({ cls: "composio-workpage-workflows" });
    const ctx = this.panelContext();
    for (const ref of document.workflows) {
      const section = list.createDiv({ cls: "composio-workpage-workflow" });
      section.createEl("p", {
        cls: "composio-workpage-workflow-meta",
        text: `Workflow · ${ref.workflow}`,
      });
      const host = section.createDiv();
      const card = new WorkflowCard(
        host,
        this.plugin,
        ctx,
        workpageRefToPanelSource(ref),
      );
      this.addChild(card);
      this.cards.push(card);
    }
  }
}
