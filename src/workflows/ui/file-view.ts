import { TextFileView, type WorkspaceLeaf } from "obsidian";
import { WORKFLOW_FILE_EXTENSION } from "../canvas/format";

export const WORKFLOW_VIEW_TYPE = "composio-workflow-file";

/**
 * Vista mínima para archivos `.workflow`: edita el JSON del grafo.
 * El editor visual (puente Canvas o vista propia) llega en un paso posterior.
 */
export class WorkflowFileView extends TextFileView {
  private editorEl: HTMLTextAreaElement | null = null;

  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
  }

  getViewType(): string {
    return WORKFLOW_VIEW_TYPE;
  }

  getDisplayText(): string {
    return this.file?.basename ?? "Workflow";
  }

  getIcon(): string {
    return "workflow";
  }

  async onOpen(): Promise<void> {
    this.contentEl.empty();
    this.contentEl.addClass("composio-workflow-file-view");
    const editor = this.contentEl.createEl("textarea", {
      cls: "composio-workflow-file-editor",
      attr: { spellcheck: "false" },
    });
    editor.value = this.data;
    editor.addEventListener("input", () => {
      this.data = editor.value;
      this.requestSave();
    });
    this.editorEl = editor;
  }

  async onClose(): Promise<void> {
    this.editorEl = null;
  }

  setViewData(data: string, _clear: boolean): void {
    this.data = data;
    if (this.editorEl && this.editorEl.value !== data) this.editorEl.value = data;
  }

  getViewData(): string {
    return this.editorEl?.value ?? this.data;
  }

  clear(): void {
    this.data = "";
    if (this.editorEl) this.editorEl.value = "";
  }
}

export function workflowFileExtensions(): string[] {
  return [WORKFLOW_FILE_EXTENSION];
}
