import { TextFileView, type TFile, type WorkspaceLeaf } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { ensureLeafHeader, refreshLeafHeader } from "../../../../core/runtime/leaf-header";
import type { WorkflowHost } from "../../host";
import { isWorkflowExtension, workflowFileExtensions } from "../document/format";
import type { WorkflowSnapshot } from "../../engine/controller";
import type { WorkflowInputs } from "../../engine/inputs";
import { mountWorkflowSurface, type WorkflowSurface } from "./surface";

/** Id estable de vista Obsidian (legado `composio-*`; no renombrar). */
export const WORKFLOW_EDITOR_VIEW = "composio-workflow-editor";
const canvasFallbacks = new WeakSet<WorkspaceLeaf>();

export class WorkflowFileView extends TextFileView {
  private lifecycle?: AbortController;
  private surface?: WorkflowSurface;
  private source?: string;
  private opened = false;

  constructor(leaf: WorkspaceLeaf, private readonly plugin: WorkflowHost) { super(leaf); }

  getViewType() { return WORKFLOW_EDITOR_VIEW; }
  getDisplayText() { return this.file?.basename ?? t("wf.editor.canvas"); }
  getIcon() { return "workflow"; }

  /** P194: el título depende del archivo; refresca la pestaña al cargarlo. */
  async onLoadFile(file: TFile): Promise<void> {
    await super.onLoadFile(file);
    refreshLeafHeader(this.leaf);
  }

  async onOpen() {
    this.opened = true;
    this.contentEl.addClass("ve-workflow-file-view");
    await this.mount();
  }

  async onClose() {
    this.opened = false;
    this.lifecycle?.abort();
    this.surface = undefined;
    if (this.file) void this.plugin.refreshWorkflowInspector(this.file.path);
  }

  setViewData(source: string, clear: boolean) {
    if (!clear && source === this.source && this.lifecycle) return;
    this.source = source;
    void this.mount();
  }

  getViewData() { return this.source ?? this.data; }

  clear() {
    this.source = undefined;
    this.lifecycle?.abort();
    this.surface = undefined;
    this.contentEl.empty();
  }

  chooseNode() {
    this.surface?.chooseNode();
    return Boolean(this.surface);
  }

  selectNode(node: string) { return this.surface?.selectNode(node) ?? false; }
  inspectorSession() { return this.surface; }

  private async mount() {
    const file = this.file;
    if (!this.opened || !file || this.source === undefined) return;
    this.lifecycle?.abort();
    const scope = new AbortController();
    this.lifecycle = scope;
    this.surface = undefined;
    this.contentEl.empty();
    try {
      const surface = await mountWorkflowSurface(this.contentEl, {
        plugin: this.plugin,
        path: file.path,
        source: this.source,
        changed: (source) => {
          if (scope.signal.aborted || this.file !== file) return;
          this.source = source;
          this.requestSave();
        },
        selected: (nodeId) => {
          if (!scope.signal.aborted) void this.plugin.followWorkflowSelection({ path: file.path, nodeId });
        },
        edit: (nodeId) => {
          if (!scope.signal.aborted) void this.plugin.inspectWorkflow(file.path, nodeId);
        },
        run: async (
          event: string,
          params?: WorkflowInputs,
          progress?: (snapshot: WorkflowSnapshot) => void,
          confirmWrite?: boolean,
        ) => {
          scope.signal.throwIfAborted();
          const unsubscribe = progress
            ? this.plugin.workflows.subscribe((path) => {
              if (path !== file.path || scope.signal.aborted) return;
              const snapshot = this.plugin.workflows.snapshot(file.path, event, params);
              if (snapshot) progress(snapshot);
            })
            : undefined;
          try {
            return await this.plugin.workflows.run(file.path, event, {
              view: this, params, confirmWrite,
            });
          } finally {
            unsubscribe?.();
          }
        },
      }, scope.signal);
      if (!scope.signal.aborted) {
        this.surface = surface;
        const selected = this.plugin.inspectorSelection(file.path);
        if (selected) surface.selectNode(selected);
        else void this.plugin.refreshWorkflowInspector(file.path);
      }
    } catch (error) {
      if (scope.signal.aborted) return;
      this.contentEl.empty();
      this.contentEl.createDiv({ cls: "ve-block-error", text: errorMessage(error) });
      const fallback = this.contentEl.createEl("button", { text: t("wf.editor.openCanvas") });
      fallback.onclick = () => {
        canvasFallbacks.add(this.leaf);
        void this.leaf.setViewState({ type: "canvas", state: { file: file.path }, active: true });
      };
    }
  }
}

export function registerWorkflowEditor(plugin: WorkflowHost): void {
  const { workspace } = plugin.app;
  plugin.registerView(WORKFLOW_EDITOR_VIEW, (leaf) => new WorkflowFileView(leaf, plugin));
  plugin.registerExtensions(workflowFileExtensions(), WORKFLOW_EDITOR_VIEW);
  const restored = async (leaf: WorkspaceLeaf | null) => {
    if (!leaf || canvasFallbacks.has(leaf) || leaf.getViewState().type !== "canvas") return;
    const state = leaf.getViewState();
    const path = state.state?.file;
    if (typeof path !== "string" || !path.toLowerCase().endsWith(".workflow")) return;
    const file = plugin.app.vault.getFileByPath(path);
    if (!file || !isWorkflowExtension(file.extension)) return;
    await leaf.setViewState({ type: WORKFLOW_EDITOR_VIEW, state: { file: path }, active: state.active });
  };
  workspace.onLayoutReady(() => {
    for (const leaf of workspace.getLeavesOfType("canvas")) void restored(leaf);
    // P194: Obsidian puede diferir las vistas justo después de restaurar el
    // layout o recargar el plugin; se reintenta tras el primer render.
    const refreshHeaders = () => {
      for (const leaf of workspace.getLeavesOfType(WORKFLOW_EDITOR_VIEW)) void ensureLeafHeader(leaf);
    };
    refreshHeaders();
    window.setTimeout(refreshHeaders, 500);
    window.setTimeout(refreshHeaders, 1500);
  });
  plugin.registerEvent(workspace.on("active-leaf-change", (leaf) => { void restored(leaf); }));
}
