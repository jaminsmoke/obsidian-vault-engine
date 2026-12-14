import { describe, expect, test } from "bun:test";
import {
  isExplorerPaintLocked,
  onExplorerPaintUnlock,
  withExplorerPaintLock,
} from "./explorer-paint-lock";

if (typeof window === "undefined") {
  (globalThis as { window: typeof globalThis }).window = globalThis;
}

describe("explorer paint lock (P137/P150)", () => {
  test("bloquea durante fn y libera tras holdMs", async () => {
    expect(isExplorerPaintLocked()).toBe(false);
    let ran = false;
    withExplorerPaintLock(() => {
      ran = true;
      expect(isExplorerPaintLocked()).toBe(true);
    }, 30);
    expect(ran).toBe(true);
    expect(isExplorerPaintLocked()).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(isExplorerPaintLocked()).toBe(false);
  });

  test("onExplorerPaintUnlock avisa al soltar el candado", async () => {
    let hits = 0;
    const off = onExplorerPaintUnlock(() => {
      hits += 1;
    });
    withExplorerPaintLock(() => undefined, 20);
    expect(hits).toBe(0);
    await new Promise((resolve) => setTimeout(resolve, 40));
    expect(hits).toBe(1);
    off();
    withExplorerPaintLock(() => undefined, 20);
    await new Promise((resolve) => setTimeout(resolve, 40));
    expect(hits).toBe(1);
  });
});
