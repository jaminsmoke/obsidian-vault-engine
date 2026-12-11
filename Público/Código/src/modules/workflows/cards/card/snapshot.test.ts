import { expect, test } from "bun:test";
import { snapshotForCard } from "./snapshot";

test("selects the Canvas run, the event run or the exact panel run", () => {
  const calls: unknown[][] = [];
  const store = {
    snapshot: (...args: unknown[]) => { calls.push(["snapshot", ...args]); return undefined; },
    latestEventSnapshot: (...args: unknown[]) => { calls.push(["event", ...args]); return undefined; },
  };
  const path = "Flujo.workflow";
  snapshotForCard(store, { type: "print", id: "mostrar", format: "auto", columns: [] }, path);
  snapshotForCard(store, { type: "event", event: "manual", id: "inicio-a" }, path);
  snapshotForCard(store, { type: "view", workflow: "flujo-b" }, path);
  snapshotForCard(store, { type: "view", workflow: "flujo-b", with: { dias: 30 } }, path,
    { path, event: "inicio-b", kind: "manual" }, "Panel.md");
  snapshotForCard(store, { type: "view", workflow: "flujo-b", with: { dias: 30 } }, path,
    { path, event: "inicio-b", kind: "manual" }, "Panel.md", { dias: 10 });
  snapshotForCard(store, { type: "view", canvas: path, start: "inicio-legado" }, path);
  expect(calls).toEqual([
    ["snapshot", path], ["event", path, "inicio-a"],
    ["snapshot", path, "inicio-b", { dias: 30 }, "Panel.md"],
    ["snapshot", path, "inicio-b", { dias: 10 }, "Panel.md"],
    ["snapshot", path, "inicio-legado", undefined, undefined],
  ]);
});
