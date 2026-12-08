import { describe, expect, test } from "bun:test";
import { canUseWorkspaces, slugifyWorkspaceName } from "../src/workflows/workspace/gates";

describe("canUseWorkspaces", () => {
  test("exige interruptor y Project API key", () => {
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "ak_x" })).toBe(true);
    expect(canUseWorkspaces({ workspacesEnabled: false, projectApiKey: "ak_x" })).toBe(false);
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "" })).toBe(false);
    expect(canUseWorkspaces({ workspacesEnabled: true, projectApiKey: "   " })).toBe(false);
  });
});

describe("slugifyWorkspaceName", () => {
  test("normaliza títulos a ids de carpeta", () => {
    expect(slugifyWorkspaceName("Ejemplo Mínimo")).toBe("ejemplo-minimo");
    expect(slugifyWorkspaceName("  GitHub  ")).toBe("github");
    expect(slugifyWorkspaceName("!!!")).toBe("");
  });
});
