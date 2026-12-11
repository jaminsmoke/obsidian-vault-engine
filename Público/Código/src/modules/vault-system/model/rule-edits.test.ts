import { describe, expect, test } from "bun:test";
import {
  mergeProjectPublicAccess,
  mergeSubVaultPublicAccess,
  mergeZonePublicAccess,
} from "./rule-edits";
import type { ProjectVaultProtocol, SubVaultProtocol } from "./types";

function protocol(): ProjectVaultProtocol {
  return {
    vaultSystemVersion: 1,
    kind: "project-vault",
    id: "demo",
    title: "Demo",
    zones: { private: "Privado", public: "Público" },
    rules: { title: "Global" },
    zoneRules: {
      private: { title: "Priv", publicAccess: "deny" },
      public: { publicAccess: "allow" },
    },
  };
}

describe("edición de reglas (P197)", () => {
  test("la zona escribe su publicAccess sin tocar título, otra zona ni proyecto", () => {
    const next = mergeZonePublicAccess(protocol(), "private", "allow");
    expect(next.zoneRules?.private).toEqual({
      title: "Priv",
      publicAccess: "allow",
    });
    expect(next.zoneRules?.public).toEqual({ publicAccess: "allow" });
    expect(next.rules).toEqual({ title: "Global" });
    expect(next.title).toBe("Demo");
  });

  test("heredar borra la clave y conserva las demás reglas de la zona", () => {
    const next = mergeZonePublicAccess(protocol(), "private", undefined);
    expect(next.zoneRules?.private).toEqual({ title: "Priv" });
    const empty = mergeZonePublicAccess(
      { ...protocol(), zoneRules: { private: { publicAccess: "deny" } } },
      "private",
      undefined,
    );
    expect(empty.zoneRules).toBeUndefined();
  });

  test("proyecto y subbóveda borran la clave al heredar", () => {
    const project = mergeProjectPublicAccess(
      { ...protocol(), rules: { title: "Global", publicAccess: "allow" } },
      undefined,
    );
    expect(project.rules).toEqual({ title: "Global" });
    const sub: SubVaultProtocol = {
      vaultSystemVersion: 1,
      kind: "subvault",
      type: "logica",
      zone: "private",
      title: "Lógica",
      publicAccess: "deny",
    };
    expect(mergeSubVaultPublicAccess(sub, undefined).publicAccess).toBeUndefined();
    expect(mergeSubVaultPublicAccess(sub, "allow").publicAccess).toBe("allow");
  });
});
