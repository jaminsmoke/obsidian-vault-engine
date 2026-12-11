import { getAllTags, type TFile } from "obsidian";
import { isTrustedNotePath } from "../../../../core/security/policy/safe-mode";
import type { WorkpageOpening } from "../../../workpages/open-context";
import { canUseLogicalWorkflows } from "../../../vault-system";
import type { WorkflowHost } from "../../host";
import { DEBOUNCE_DEFAULT_MS } from "../../kismet/nodes/families/event/schedule";
import type { WorkflowLookup } from "../../registry/lookup";
import { runKey } from "../run/run-key";
import { FileOpenGuard } from "./file-open";
import { noteMatchesFilter } from "./note-match";
import { PageOpenGuard } from "./page-open";
import { allowsFileOpen, type AutomaticTrigger } from "./trigger-policy";
import { Debouncer, TimedTriggers } from "./triggers";

type TriggerDeps = {
  plugin: WorkflowHost;
  lookup: () => Promise<WorkflowLookup>;
  run: (path: string, event: string, options: { origin?: string; trigger: AutomaticTrigger }) => Promise<unknown>;
};

/**
 * Disparos automáticos (P155, P244): `page-open`, `file-open`, `file-modify`,
 * `interval` y `schedule`. Decide qué evento lanzar y delega la ejecución.
 */
export class TriggerDispatcher {
  private readonly pageOpen = new PageOpenGuard();
  private readonly fileOpen = new FileOpenGuard();
  private readonly fileModify = new Debouncer({
    set: (callback, ms) => window.setTimeout(callback, ms),
    clear: (handle) => window.clearTimeout(handle),
  });
  private readonly timed = new TimedTriggers();

  constructor(private readonly deps: TriggerDeps) {}

  /** Reclama una ejecución page-open; false si ya se lanzó en esta vista. */
  claimPageOpen(opening: WorkpageOpening, path: string, event: string, params?: Record<string, unknown>): boolean {
    return this.pageOpen.claim(opening, runKey(path, event, params, opening.path));
  }

  /**
   * Dispara eventos `file-open` cuyo `match` encaja con la nota abierta.
   * Dedup por leaf + workflow/evento/nota; sin escritura automática.
   */
  async onFileOpen(file: TFile): Promise<void> {
    const { plugin } = this.deps;
    if (!canUseLogicalWorkflows(plugin.settings)) return;
    if (!allowsFileOpen(file.path, file.path, plugin.settings)) return;
    const leaf = plugin.app.workspace.getMostRecentLeaf();
    if (!leaf) return;
    for (const entry of await this.matching(file, "file-open")) {
      const key = runKey(entry.path, entry.event, undefined, file.path);
      if (!this.fileOpen.claim(leaf, key)) continue;
      void this.deps.run(entry.path, entry.event, { origin: file.path, trigger: "file-open" });
    }
  }

  /**
   * Dispara eventos `file-modify` (P244) cuando una nota Markdown que encaja
   * con `match` deja de editarse durante `debounce`. Sin escritura automática.
   */
  async onFileModify(file: TFile): Promise<void> {
    const { plugin } = this.deps;
    if (file.extension !== "md" || !canUseLogicalWorkflows(plugin.settings)) return;
    if (!allowsFileOpen(file.path, file.path, plugin.settings)) return;
    for (const entry of await this.matching(file, "file-modify")) {
      const key = runKey(entry.path, entry.event, undefined, file.path);
      this.fileModify.touch(key, entry.debounce ?? DEBOUNCE_DEFAULT_MS, () => {
        void this.deps.run(entry.path, entry.event, { origin: file.path, trigger: "file-modify" });
      });
    }
  }

  /** Revisa los eventos `interval` y `schedule` (P244); lo llama un intervalo del plugin. */
  async tick(now = new Date()): Promise<void> {
    const { plugin } = this.deps;
    if (!canUseLogicalWorkflows(plugin.settings)) return;
    const lookup = await this.deps.lookup();
    const due = this.timed.due(lookup.listTriggerEvents("interval"), lookup.listTriggerEvents("schedule"), now);
    for (const entry of due) {
      if (!isTrustedNotePath(entry.path, plugin.settings)) continue;
      if (entry.kind !== "interval" && entry.kind !== "schedule") continue;
      void this.deps.run(entry.path, entry.event, { trigger: entry.kind });
    }
  }

  /** Cancela disparos pendientes (`file-modify`) al descargar el plugin. */
  dispose(): void {
    this.fileModify.clear();
  }

  /** Eventos del tipo pedido cuyo `match` encaja con la nota y que la política permite. */
  private async matching(file: TFile, kind: "file-open" | "file-modify") {
    const { plugin } = this.deps;
    const cache = plugin.app.metadataCache.getFileCache(file);
    const tags = (cache ? getAllTags(cache) : null) ?? [];
    const events = (await this.deps.lookup()).listTriggerEvents(kind);
    return events.filter((entry) => entry.match
      && noteMatchesFilter(file.path, entry.match, tags)
      && allowsFileOpen(file.path, entry.path, plugin.settings));
  }
}
