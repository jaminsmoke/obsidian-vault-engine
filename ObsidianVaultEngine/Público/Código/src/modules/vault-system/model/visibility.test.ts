import { describe, expect, test } from "bun:test";
import { isZoneVisible, privateRemoteLeak, publicPublication, zoneTracking } from "./visibility";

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

describe("tracking por zona (P276)", () => {
  test("sin git las dos zonas quedan sin trackear", () => {
    expect(zoneTracking("private", "none")).toBe("untracked");
    expect(zoneTracking("public", "none")).toBe("untracked");
  });

  test("git local sin remoto", () => {
    expect(zoneTracking("private", "local")).toBe("local");
    expect(zoneTracking("public", "local")).toBe("local");
  });

  test("con remoto solo Público llega a remoto", () => {
    expect(zoneTracking("public", "remote")).toBe("remote");
    expect(zoneTracking("private", "remote")).toBe("local");
  });

  test("el remoto alcanza Privado y se avisa", () => {
    expect(privateRemoteLeak("remote")).toBe(true);
    expect(privateRemoteLeak("local")).toBe(false);
  });
});
