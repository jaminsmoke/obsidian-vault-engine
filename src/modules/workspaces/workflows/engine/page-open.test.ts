import { describe, expect, test } from "bun:test";
import { PageOpenGuard } from "./page-open";

describe("PageOpenGuard", () => {
  test("reclama una vez por clave y libera por origen", () => {
    const guard = new PageOpenGuard();
    const key = "Workspaces/X/Page.workpage#Workspaces/X/Flujo.workflow#abrir";
    expect(guard.claim(key)).toBe(true);
    expect(guard.claim(key)).toBe(false);
    guard.release("Workspaces/X/Page.workpage");
    expect(guard.claim(key)).toBe(true);
    guard.clear();
    expect(guard.claim(key)).toBe(true);
  });
});
