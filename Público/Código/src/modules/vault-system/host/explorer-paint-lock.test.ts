import { describe, expect, test } from "bun:test";
import {
  isExplorerPaintLocked,
  withExplorerPaintLock,
} from "./explorer-paint-lock";

describe("explorer paint lock (P137)", () => {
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
});
