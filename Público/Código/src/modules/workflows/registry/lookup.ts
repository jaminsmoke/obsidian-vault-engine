import { t } from "../../../core/i18n";
import type { SubscriptionEvent } from "../kismet/document/subscriptions";
import type { SubscriptionEntry, WorkflowEntry } from "./entries";

function add(index: Map<string, WorkflowEntry[]>, key: string, entry: WorkflowEntry): void {
  const matches = index.get(key);
  if (matches) matches.push(entry);
  else index.set(key, [entry]);
}

function describeConflict(name: string, entries: readonly WorkflowEntry[]): string {
  return `${t("wfe.customDuplicated", { name })} ${entries.map(({ path, event }) => `${path} · ${event}`).join(", ")}`;
}

export class WorkflowLookup {
  private readonly workflows = new Map<string, WorkflowEntry[]>();
  private readonly custom = new Map<string, WorkflowEntry[]>();
  private readonly subscriptions: readonly SubscriptionEntry[];

  constructor(entries: readonly WorkflowEntry[], subscriptions: readonly SubscriptionEntry[] = []) {
    this.subscriptions = [...subscriptions];
    for (const entry of entries) {
      add(this.workflows, entry.workflow, entry);
      if (entry.kind === "custom" && entry.name) add(this.custom, entry.name, entry);
    }
  }

  listWorkflows(): WorkflowEntry[] {
    return [...this.workflows.values()].filter((matches) => matches.length === 1).map(([entry]) => entry)
      .sort((a, b) => a.workflow.localeCompare(b.workflow));
  }

  listCustomEvents(): { events: WorkflowEntry[]; conflicts: string[] } {
    const events: WorkflowEntry[] = [];
    const conflicts: string[] = [];
    for (const [name, matches] of [...this.custom].sort(([a], [b]) => a.localeCompare(b))) {
      if (matches.length === 1) events.push(matches[0]);
      else conflicts.push(describeConflict(name, matches));
    }
    return { events, conflicts };
  }

  /**
   * Eventos automáticos de un tipo con `workflow` y los campos que necesita su
   * disparo (`match` en notas, `every` en interval, `time` en schedule).
   */
  listTriggerEvents(kind: "file-open" | "file-modify" | "interval" | "schedule"): WorkflowEntry[] {
    const ready = (entry: WorkflowEntry) => kind === "interval" ? Boolean(entry.every)
      : kind === "schedule" ? Boolean(entry.time) : Boolean(entry.match);
    return [...this.workflows.values()]
      .flat()
      .filter((entry) => entry.kind === kind && ready(entry))
      .sort((a, b) => a.workflow.localeCompare(b.workflow) || a.event.localeCompare(b.event));
  }

  /** Suscripciones de un tipo de evento del Vault (P266), por archivo y posición. */
  listSubscriptions(kind: SubscriptionEvent): SubscriptionEntry[] {
    return this.subscriptions
      .filter((entry) => entry.event === kind)
      .sort((a, b) => a.path.localeCompare(b.path) || a.index - b.index);
  }

  listAllSubscriptions(): SubscriptionEntry[] {
    return [...this.subscriptions].sort((a, b) => a.path.localeCompare(b.path) || a.index - b.index);
  }

  /** Eventos `command` con nombre, para un comando de Obsidian por evento (P267). */
  listCommandEvents(): WorkflowEntry[] {
    return [...this.workflows.values()]
      .flat()
      .filter((entry) => entry.kind === "command" && Boolean(entry.name))
      .sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "") || a.path.localeCompare(b.path));
  }

  locateCustomEvent(name: string): WorkflowEntry {
    const matches = this.custom.get(name) ?? [];
    if (!matches.length) throw new Error(t("wfe.customNotFound", { name }));
    if (matches.length > 1) throw new Error(describeConflict(name, matches));
    return matches[0];
  }

  locateWorkflow(id: string, event?: string): WorkflowEntry {
    const matches = this.workflows.get(id) ?? [];
    const paths = new Set(matches.map((item) => item.path));
    if (paths.size > 1) throw new Error(t("wfe.manyFiles", { id }));
    const candidates = event ? matches.filter((item) => item.event === event) : matches;
    if (candidates.length > 1) throw new Error(t("wfe.chooseEvent", { id }));
    if (!candidates.length) {
      throw new Error(event ? t("wfe.workflowNotFoundEvent", { id, event }) : t("wfe.workflowNotFound", { id }));
    }
    return candidates[0];
  }
}
