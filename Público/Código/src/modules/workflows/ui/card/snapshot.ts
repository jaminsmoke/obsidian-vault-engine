import type { WorkflowTarget } from "../../registry/entries";
import type { WorkflowController } from "../../engine/controller";
import type { WorkflowNode } from "../../nodes/types";
import type { Panel } from "../inspector/config";

type Snapshots = Pick<WorkflowController, "snapshot" | "latestEventSnapshot">;

export function snapshotForCard(
  store: Snapshots, config: Panel | WorkflowNode, path: string | undefined, target?: WorkflowTarget,
  sourcePath?: string,
  manualParams?: Record<string, unknown>,
) {
  if (config.type === "view") {
    const event = target?.event ?? (config.canvas ? config.event ?? config.start : undefined);
    return event ? store.snapshot(path, event, manualParams ?? config.with, sourcePath || undefined) : undefined;
  }
  if (config.type === "event") return store.latestEventSnapshot(path, config.id);
  return store.snapshot(path);
}
