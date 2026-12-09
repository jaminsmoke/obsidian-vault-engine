import type { WorkflowDocument } from "../../../src/modules/workspaces/workflows/canvas/format";
import { inspect, type Draft, type Parse } from "./document";

export function history(initial: Draft, parse: Parse) {
  const past: Draft[] = [];
  const future: Draft[] = [];
  let current = initial;
  return {
    get value() { return current; },
    get canUndo() { return past.length > 0; },
    get canRedo() { return future.length > 0; },
    commit(document: WorkflowDocument) {
      if (document === current.document) return;
      const next = inspect(document, parse);
      past.push(current);
      if (past.length > 100) past.shift();
      future.length = 0;
      current = next;
    },
    undo() {
      const previous = past.pop();
      if (!previous) return;
      future.push(current);
      current = previous;
    },
    redo() {
      const next = future.pop();
      if (!next) return;
      past.push(current);
      current = next;
    },
  };
}
