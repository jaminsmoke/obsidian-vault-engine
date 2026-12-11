import { describe, expect, test } from "bun:test";
import { canLogicalActOn } from "./permissions";

describe("canLogicalActOn", () => {
  test("public logical only touches public", () => {
    const actor = { zone: "public" as const, type: "logica" as const };
    expect(canLogicalActOn(actor, { zone: "public" })).toBe(true);
    expect(canLogicalActOn(actor, { zone: "private" })).toBe(false);
  });

  test("private logical denies public by default", () => {
    const actor = { zone: "private" as const, type: "logica" as const, publicAccess: "deny" as const };
    expect(canLogicalActOn(actor, { zone: "private" })).toBe(true);
    expect(canLogicalActOn(actor, { zone: "public" })).toBe(false);
  });

  test("private logical allows public with explicit allow", () => {
    const actor = { zone: "private" as const, type: "logica" as const, publicAccess: "allow" as const };
    expect(canLogicalActOn(actor, { zone: "public" })).toBe(true);
  });
});
