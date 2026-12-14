import { getAllTags, type TFile } from "obsidian";
import { isTrustedNotePath } from "../../../../core/security/policy/safe-mode";
import type { WorkpageOpening } from "../../../workpages/open-context";
import { canUseLogicalWorkflows } from "../../../vault-system";
import type { WorkflowHost } from "../../host";
import type { SubscriptionEvent } from "../../kismet/document/subscriptions";
import { DEBOUNCE_DEFAULT_MS } from "../../kismet/nodes/families/event/schedule";
import type { SubscriptionEntry } from "../../registry/entries";
import type { WorkflowLookup } from "../../registry/lookup";
import { runKey } from "../run/run-key";
import { FileOpenGuard } from "./file-open";
import { noteMatchesFilter } from "./note-match";
import { PageOpenGuard } from "./page-open";
import { consumeSelfWrite, forgetSelfWrites } from "./self-writes";
import { referenceMatches } from "./subscription-match";
import { allowsFileOpen, type AutomaticTrigger } from "./trigger-policy";
import { Debouncer, TimedTriggers } from "./triggers";

type TriggerDeps = {
  plugin: WorkflowHost;
  lookup: () => Promise<WorkflowLookup>;
  run: (
    path: string, event: string,
    options: { origin?: string; trigger: AutomaticTrigger; subscription?: boolean },
  ) => Promise<unknown>;
  /** Lanza un `Custom Event` por nombre con su carga. */
  custom: (name: string, params: Record<string, unknown>) => Promise<unknown>;
};

/**
 * Disparos automáticos (P155, P244): `page-open`, `file-open`, `file-modify`,
 * `interval` y `schedule`. Desde P266 también las suscripciones del workflow:
 * `file-create`, `file-delete` y `file-rename`, más las de abrir o modificar.
 * Decide qué evento lanzar y delega la ejecución.
 */
export class TriggerDispatcher {
  private readonly pageOpen = new PageOpenGuard();
  private readonly fileOpen = new FileOpenGuard();
  private readonly fileModify = new Debouncer({
    set: (callback, ms) => window.setTimeout(callback, ms),
    clear: (handle) => window.clearTimeout(handle),
  });
  private readonly timed = new TimedTriggers();
  /** Suscripciones en curso, para no reentrar en la misma (P266). */
  private readonly active = new Set<string>();

  constructor(private readonly deps: TriggerDeps) {}

  /** Reclama una ejecución page-open; false si ya se lanzó en esta vista. */
  claimPageOpen(opening: WorkpageOpening, path: string, event: string, params?: Record<string, unknown>): boolean {
    return this.pageOpen.claim(opening, runKey(path, event, params, opening.path));
  }

  /**
   * Dispara eventos `file-open` cuyo `match` encaja con la nota abierta y las
   * suscripciones de apertura de archivo o página (P266).
   * Dedup por leaf + workflow/evento/nota; sin escritura automática.
   */
  async onFileOpen(file: TFile): Promise<void> {
    const { plugin } = this.deps;
    if (!canUseLogicalWorkflows(plugin.settings)) return;
    if (!allowsFileOpen(file.path, file.path, plugin.settings)) return;
    const leaf = plugin.app.workspace.getMostRecentLeaf();
    if (leaf) {
      for (const entry of await this.matching(file, "file-open")) {
        const key = runKey(entry.path, entry.event, undefined, file.path);
        if (!this.fileOpen.claim(leaf, key)) continue;
        void this.deps.run(entry.path, entry.event, { origin: file.path, trigger: "file-open" });
      }
    }
    await this.subscribe("file-open", file.path, file);
    if (leaf) await this.subscribe("page-open", file.path, file);
  }

  /**
   * Dispara eventos `file-modify` (P244) cuando una nota Markdown que encaja
   * con `match` deja de editarse durante `debounce`, y las suscripciones de
   * modificación (P266). Sin escritura automática.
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
    await this.subscribe("file-modify", file.path, file, { debounce: true });
  }

  /** Suscripciones `file-create` (P266). */
  onFileCreate(file: TFile): Promise<void> {
    return this.subscribe("file-create", file.path, file);
  }

  /** Suscripciones `file-delete` (P266): el archivo ya no existe, solo queda su ruta. */
  onFileDelete(path: string): Promise<void> {
    return this.subscribe("file-delete", path);
  }

  /** Suscripciones `file-rename` (P266): ruta nueva y anterior. */
  onFileRename(file: TFile, previousPath: string): Promise<void> {
    return this.subscribe("file-rename", file.path, file, { previousPath });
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
    forgetSelfWrites();
  }

  /**
   * Suscripciones de un tipo de evento del Vault (P266). Se descarta el disparo
   * cuando lo provoca una escritura del propio workflow (bucle) y cuando la
   * política de notas confiables no lo permite.
   */
  private async subscribe(
    kind: SubscriptionEvent, path: string, file?: TFile, extra: { debounce?: boolean; previousPath?: string } = {},
  ): Promise<void> {
    const { plugin } = this.deps;
    if (!canUseLogicalWorkflows(plugin.settings)) return;
    if (consumeSelfWrite(path)) return;
    if (!isTrustedNotePath(path, plugin.settings)) return;
    let entries: SubscriptionEntry[];
    try {
      entries = (await this.deps.lookup()).listSubscriptions(kind);
    } catch {
      return;
    }
    if (!entries.length) return;
    const tags = file ? this.tagsOf(file) : [];
    const params = extra.previousPath ? { file: path, previousPath: extra.previousPath } : { file: path };
    for (const entry of entries) {
      if (!referenceMatches(entry.reference, path, { tags })) continue;
      if (!allowsFileOpen(path, entry.path, plugin.settings)) continue;
      if (entry.action.kind === "custom") {
        void this.deps.custom(entry.action.name, params);
        continue;
      }
      if (!entry.eventId) continue;
      const key = `${entry.path}#${entry.eventId}#${path}`;
      const fire = () => this.fire(entry, key, path, kind);
      if (extra.debounce) this.fileModify.touch(`sub:${key}`, DEBOUNCE_DEFAULT_MS, fire);
      else fire();
    }
  }

  private fire(entry: SubscriptionEntry, key: string, origin: string, kind: SubscriptionEvent): void {
    if (!entry.eventId || this.active.has(key)) return;
    this.active.add(key);
    void this.deps.run(entry.path, entry.eventId, { origin, trigger: kind, subscription: true })
      .finally(() => { this.active.delete(key); });
  }

  private tagsOf(file: TFile): string[] {
    const cache = this.deps.plugin.app.metadataCache.getFileCache(file);
    return (cache ? getAllTags(cache) : null) ?? [];
  }

  /** Eventos del tipo pedido cuyo `match` encaja con la nota y que la política permite. */
  private async matching(file: TFile, kind: "file-open" | "file-modify") {
    const { plugin } = this.deps;
    const tags = this.tagsOf(file);
    const events = (await this.deps.lookup()).listTriggerEvents(kind);
    return events.filter((entry) => entry.match
      && noteMatchesFilter(file.path, entry.match, tags)
      && allowsFileOpen(file.path, entry.path, plugin.settings));
  }
}
