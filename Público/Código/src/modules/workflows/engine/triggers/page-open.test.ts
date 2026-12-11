import { describe, expect, test } from "bun:test";
import { PageOpenGuard } from "./page-open";

describe("PageOpenGuard", () => {
  test("reclama una vez por apertura aunque dos pestañas compartan ruta", () => {
    const guard = new PageOpenGuard();
    const path = "Público/Lógica/X/Page.workpage";
    const key = "abrir";
    let active = true;
    const left = { path, isCurrent: () => active };
    const right = { path, isCurrent: () => true };
    const reopened = { ...right };
    expect(guard.claim(left, key)).toBe(true);
    expect(guard.claim(left, key)).toBe(false);
    expect(guard.claim(right, key)).toBe(true);
    active = false;
    expect(guard.claim(left, "otro")).toBe(false);
    expect(guard.claim(reopened, key)).toBe(true);
    expect(guard.claim(right, key)).toBe(false);
  });
});
