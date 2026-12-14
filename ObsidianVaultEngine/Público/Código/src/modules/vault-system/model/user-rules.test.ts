import { describe, expect, test } from "bun:test";
import {
  ancestorParamLimit,
  effectiveUserRules,
  ownScopeUserRules,
} from "./user-rules";
import type { ProjectVaultSnapshot } from "./types";

function snapshot(): ProjectVaultSnapshot {
  const subs = [
    {
      path: "Privado/Lógica",
      protocol: {
        vaultSystemVersion: 1,
        kind: "subvault" as const,
        type: "logica" as const,
        zone: "private" as const,
        title: "Lógica",
        publicAccess: "deny" as const,
        rules: {
          customRules: [
            { id: "lines", kind: "maxLinesPerFile" as const, enabled: false },
          ],
        },
      },
    },
  ];
  return {
    root: "",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
      rules: {
        customRules: [
          {
            id: "lines",
            kind: "maxLinesPerFile",
            name: "Límite global",
            enabled: true,
            params: { maxLines: 1000 },
          },
        ],
      },
      zoneRules: {
        private: {
          customRules: [{ id: "lines", kind: "maxLinesPerFile", params: { maxLines: 500 } }],
        },
      },
    },
    git: "local",
    publication: "local",
     tracking: { private: "local", public: "local" },
    subvaults: subs,
    visible: subs,
    issues: [],
  };
}

describe("effectiveUserRules", () => {
  test("proyecto define y zona estrecha; subbóveda apaga sin reactivar", () => {
    const snap = snapshot();

    const project = effectiveUserRules(snap, { kind: "project" });
    expect(project).toHaveLength(1);
    expect(project[0]?.enabled).toBe(true);
    expect(project[0]?.params.maxLines).toBe(1000);
    expect(project[0]?.origin).toBe("project");
    expect(project[0]?.ownDefined).toBe(true);

    const zone = effectiveUserRules(snap, { kind: "zone", zone: "private", path: "Privado" });
    expect(zone[0]?.params.maxLines).toBe(500);
    expect(zone[0]?.paramsSource).toBe("zone");
    expect(zone[0]?.origin).toBe("project");

    const sub = effectiveUserRules(snap, { kind: "subvault", path: "Privado/Lógica" });
    expect(sub[0]?.enabled).toBe(false);
    expect(sub[0]?.params.maxLines).toBe(500);
    expect(sub[0]?.ownDefined).toBe(true);
  });

  test("aflojar en un nivel inferior no sube el máximo heredado", () => {
    const snap = snapshot();
    const loosened = effectiveUserRules(snap, { kind: "subvault", path: "Privado/Lógica" }, [
      { id: "lines", kind: "maxLinesPerFile", enabled: true, params: { maxLines: 2000 } },
    ]);
    expect(loosened[0]?.params.maxLines).toBe(500);
    // El override propio sustituye a la instancia guardada (enabled propio manda).
    expect(loosened[0]?.enabled).toBe(true);
  });

  test("ancestorParamLimit y ownScopeUserRules leen las capas correctas", () => {
    const snap = snapshot();
    expect(
      ancestorParamLimit(snap, { kind: "subvault", path: "Privado/Lógica" }, "lines", "maxLines"),
    ).toBe(500);
    expect(ancestorParamLimit(snap, { kind: "zone", zone: "private", path: "Privado" }, "lines", "maxLines")).toBe(1000);
    expect(ownScopeUserRules(snap, { kind: "project" })[0]?.id).toBe("lines");
    expect(ownScopeUserRules(snap, { kind: "zone", zone: "public", path: "Público" })).toEqual([]);
  });

  test("locked en un ancestro bloquea hacia abajo, no en su propio nivel", () => {
    const snap = snapshot();
    snap.protocol.zoneRules!.private!.customRules = [
      { id: "lines", kind: "maxLinesPerFile", locked: true, params: { maxLines: 500 } },
    ];

    const zone = effectiveUserRules(snap, { kind: "zone", zone: "private", path: "Privado" });
    expect(zone[0]?.locked).toBe(true);
    expect(zone[0]?.lockedBy).toBe("zone");

    const sub = effectiveUserRules(snap, { kind: "subvault", path: "Privado/Lógica" });
    expect(sub[0]?.locked).toBe(true);
    expect(sub[0]?.lockedBy).toBe("zone");

    const project = effectiveUserRules(snap, { kind: "project" });
    expect(project[0]?.locked).toBe(false);
    expect(project[0]?.lockedBy).toBeUndefined();
  });

  test("borrar el override de zona restaura el valor de proyecto en borrador", () => {
    const snap = snapshot();
    const preview = effectiveUserRules(
      snap,
      { kind: "zone", zone: "private", path: "Privado" },
      [],
    );
    expect(preview[0]?.params.maxLines).toBe(1000);
    expect(preview[0]?.ownDefined).toBe(false);
  });
});
