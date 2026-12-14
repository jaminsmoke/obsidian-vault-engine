import { t } from "../../../../core/i18n";
import type { WorkflowHost } from "../../host";
import type { WorkflowEntry } from "../../registry/entries";
import type { WorkflowLookup } from "../../registry/lookup";

type CommandDeps = {
  plugin: WorkflowHost;
  lookup: () => Promise<WorkflowLookup>;
  run: (path: string, event: string) => Promise<unknown>;
};

/** Espera antes de reindexar comandos tras un cambio en la bóveda. */
const COMMAND_SYNC_MS = 1_000;

/** Id corto y estable del comando de un evento `command`. */
function commandId(entry: WorkflowEntry): string {
  const slug = `${entry.workflow ?? "workflow"}-${entry.name ?? entry.event}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `run-${slug}`;
}

/** Id del plugin, para retirar sus comandos. */
function pluginId(plugin: WorkflowHost): string {
  return (plugin as unknown as { manifest?: { id?: string } }).manifest?.id ?? "vault-engine";
}

/**
 * Un comando de Obsidian por evento `command` (P267). Se sincroniza solo tras
 * los cambios de la bóveda: los comandos de workflows renombrados o borrados
 * se retiran y los nuevos aparecen sin recargar el plugin.
 */
export class CommandTriggers {
  /** Id corto → id completo del comando (`<plugin>:<id>`). */
  private readonly registered = new Map<string, string>();
  private timer: number | undefined;

  constructor(private readonly deps: CommandDeps) {}

  /** Reindexa tras un cambio, con una espera para agrupar ráfagas. */
  schedule(): void {
    if (this.timer !== undefined) window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      this.timer = undefined;
      void this.sync();
    }, COMMAND_SYNC_MS);
  }

  async sync(): Promise<void> {
    const lookup = await this.deps.lookup().catch(() => undefined);
    if (!lookup) return;
    const wanted = new Map<string, WorkflowEntry>();
    for (const entry of lookup.listCommandEvents()) wanted.set(commandId(entry), entry);
    for (const id of [...this.registered.keys()]) if (!wanted.has(id)) this.remove(id);
    for (const [id, entry] of wanted) if (!this.registered.has(id)) this.register(id, entry);
  }

  dispose(): void {
    if (this.timer !== undefined) window.clearTimeout(this.timer);
    this.timer = undefined;
  }

  private register(id: string, entry: WorkflowEntry): void {
    const { plugin } = this.deps;
    plugin.addCommand({
      id,
      name: t("wf.cmdRunWorkflow", { name: entry.name?.trim() || entry.event }),
      callback: () => {
        void this.deps.run(entry.path, entry.event);
      },
    });
    this.registered.set(id, `${pluginId(plugin)}:${id}`);
  }

  private remove(id: string): void {
    const full = this.registered.get(id);
    this.registered.delete(id);
    if (!full) return;
    // Obsidian no expone un `removeCommand` tipado; si falta, el comando se
    // queda hasta recargar el plugin (no rompe nada).
    const commands = (this.deps.plugin.app as unknown as { commands?: { removeCommand?: (id: string) => void } }).commands;
    commands?.removeCommand?.(full);
  }
}
