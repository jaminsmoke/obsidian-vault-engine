import { describe, expect, test } from "bun:test";
import { isZoneVisible, publicPublication } from "./visibility";

describe("visibility", () => {
  test("publication maps git presence", () => {
    expect(publicPublication("none")).toBe("hidden");
    expect(publicPublication("local")).toBe("local");
    expect(publicPublication("remote")).toBe("cloud");
  });

  test("private always visible; public needs git", () => {
    expect(isZoneVisible("private", "none")).toBe(true);
    expect(isZoneVisible("public", "none")).toBe(false);
    expect(isZoneVisible("public", "local")).toBe(true);
    expect(isZoneVisible("public", "remote")).toBe(true);
  });
});
