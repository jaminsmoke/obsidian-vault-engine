import { describe, expect, test } from "bun:test";
import { cascadeRows, effectiveAfterDraft } from "./cascade";
import type { ProjectVaultSnapshot } from "./types";

function snapshot(): ProjectVaultSnapshot {
  const sub = {
    path: "Privado/Lógica",
    protocol: {
      vaultSystemVersion: 1,
      kind: "subvault" as const,
      type: "logica" as const,
      zone: "private" as const,
      title: "Lógica",
      publicAccess: "allow" as const,
    },
  };
  return {
    root: "/",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
      rules: { publicAccess: "deny" },
      zoneRules: { private: { publicAccess: "deny" } },
    },
    git: "local",
    publication: "local",
    subvaults: [sub],
    visible: [sub],
    issues: [],
  };
}

describe("cascada del panel (P197)", () => {
  test("muestra cada nivel, el efectivo y su fuente", () => {
    const rows = cascadeRows(snapshot(), { kind: "subvault", path: "Privado/Lógica" });
    const access = rows.find((row) => row.field === "publicAccess");
    expect(access?.levels).toEqual({
      project: "deny",
      zone: "deny",
      subvault: "allow",
    });
    expect(access?.effective).toBe("allow");
    expect(access?.source).toBe("subvault");

    const title = rows.find((row) => row.field === "title");
    expect(title?.levels).toEqual({
      project: "Demo",
      zone: undefined,
      subvault: "Lógica",
    });
    expect(title?.effective).toBe("Lógica");
    expect(title?.source).toBe("subvault");
  });

  test("el borrador de la zona decide el efectivo antes de guardar", () => {
    const zone = { kind: "zone" as const, zone: "private" as const, path: "Privado" };
    expect(effectiveAfterDraft(snapshot(), zone, undefined)).toBe("deny");
    expect(effectiveAfterDraft(snapshot(), zone, "allow")).toBe("allow");
    expect(effectiveAfterDraft(snapshot(), { kind: "project" }, "allow")).toBe("allow");
  });
});
