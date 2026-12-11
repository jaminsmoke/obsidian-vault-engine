import type { WorkflowEdge } from "../kismet/document/graph";
import type { WorkflowNodeState, WorkflowResult } from "./run/run";
import { runKey } from "./run/run-key";

export type WorkflowRunStep = { node: string; state: WorkflowNodeState["status"] } | { edge: WorkflowEdge };

export type WorkflowSnapshot = {
  scope: string;
  status: "running" | "done" | "error";
  nodes: Map<string, WorkflowNodeState>;
  timeline: WorkflowRunStep[];
  outputs: Map<string, WorkflowResult>;
  publishedAt?: string;
  message?: string;
};

/**
 * Estado observable de las ejecuciones: snapshot por ejecución, último por
 * workflow y por evento, ejecuciones activas y suscriptores de los paneles.
 * Solo expone snapshots de la cuenta actual (`scope`).
 */
export class SnapshotStore {
  private readonly byRun = new Map<string, WorkflowSnapshot>();
  private readonly latest = new Map<string, WorkflowSnapshot>();
  private readonly latestByEvent = new Map<string, WorkflowSnapshot>();
  private readonly active = new Map<string, Set<WorkflowSnapshot>>();
  private readonly listeners = new Set<(path?: string) => void>();

  constructor(private readonly scope: () => string) {}

  get(
    path: string | undefined,
    event?: string,
    params?: Record<string, unknown>,
    origin?: string,
  ): WorkflowSnapshot | undefined {
    const snapshot = path
      ? event
        ? this.byRun.get(runKey(path, event, params, origin))
        : this.latest.get(path)
      : undefined;
    return this.visible(snapshot);
  }

  latestEvent(path: string | undefined, event: string): WorkflowSnapshot | undefined {
    return this.visible(path ? this.latestByEvent.get(runKey(path, event)) : undefined);
  }

  isRunning(path: string): boolean {
    const running = this.active.get(path);
    if (!running) return false;
    for (const snapshot of running) {
      if (snapshot.scope === this.scope()) return true;
    }
    return false;
  }

  subscribe(listener: (path?: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(path?: string): void {
    for (const listener of this.listeners) listener(path);
  }

  /** Registra una ejecución en curso; devuelve la función que la cierra. */
  begin(path: string, eventId: string, key: string, snapshot: WorkflowSnapshot): () => void {
    this.byRun.set(key, snapshot);
    this.latest.set(path, snapshot);
    this.latestByEvent.set(runKey(path, eventId), snapshot);
    const active = this.active.get(path) ?? new Set<WorkflowSnapshot>();
    active.add(snapshot);
    this.active.set(path, active);
    return () => {
      active.delete(snapshot);
      if (!active.size) this.active.delete(path);
    };
  }

  /** Descarta los snapshots de otra cuenta y avisa a los paneles. */
  refreshScope(): void {
    const scope = this.scope();
    for (const map of [this.byRun, this.latest, this.latestByEvent]) {
      for (const [key, snapshot] of map) {
        if (snapshot.scope !== scope) map.delete(key);
      }
    }
    this.notify();
  }

  private visible(snapshot: WorkflowSnapshot | undefined): WorkflowSnapshot | undefined {
    return snapshot?.scope === this.scope() ? snapshot : undefined;
  }
}
