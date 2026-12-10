import { describe, expect, test } from "bun:test";
import { FileOpenGuard } from "./file-open";

describe("FileOpenGuard (P155)", () => {
  test("reclama una vez por vista y clave", () => {
    const guard = new FileOpenGuard();
    const left = {};
    const right = {};
    expect(guard.claim(left, "a")).toBe(true);
    expect(guard.claim(left, "a")).toBe(false);
    expect(guard.claim(left, "b")).toBe(true);
    expect(guard.claim(right, "a")).toBe(true);
  });
});
