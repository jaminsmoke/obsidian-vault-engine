import { describe, expect, test } from "bun:test";
import {
  dashboardChildren,
  dashboardLabel,
  dashboardTrail,
  zoneSubvaultCounts,
} from "./dashboard";
import type { ProjectVaultSnapshot } from "./types";

function snapshot(): ProjectVaultSnapshot {
  const sub = (path: string, zone: "private" | "public", title: string) => ({
    path,
    protocol: {
      vaultSystemVersion: 1,
      kind: "subvault" as const,
      type: "logica" as const,
      zone,
      title,
    },
  });
  return {
    root: "/",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
    },
    git: "remote",
    publication: "cloud",
     tracking: { private: "local", public: "remote" },
    subvaults: [
      sub("Privado/Lógica", "private", "Lógica"),
      sub("Público/Lógica", "public", "Lógica pública"),
    ],
    visible: [sub("Público/Lógica", "public", "Lógica pública")],
    issues: [],
  };
}

describe("dashboard del Vault System (P196)", () => {
  test("el proyecto baja a las dos zonas y cada zona a sus subbóvedas", () => {
    expect(dashboardChildren(snapshot(), { kind: "project" })).toEqual([
      { kind: "zone", zone: "private", path: "Privado" },
      { kind: "zone", zone: "public", path: "Público" },
    ]);
    expect(
      dashboardChildren(snapshot(), { kind: "zone", zone: "private", path: "Privado" }),
    ).toEqual([{ kind: "subvault", path: "Privado/Lógica" }]);
    expect(
      dashboardChildren(snapshot(), { kind: "subvault", path: "Privado/Lógica" }),
    ).toEqual([]);
  });

  test("la ruta incluye las capas reales y etiquetas", () => {
    const trail = dashboardTrail(snapshot(), { kind: "subvault", path: "Privado/Lógica" });
    expect(trail.map((node) => node.kind)).toEqual(["project", "zone", "subvault"]);
    expect(trail.map((node) => dashboardLabel(snapshot(), node))).toEqual([
      "Demo",
      "Privado",
      "Lógica",
    ]);
  });

  test("las zonas cuentan totales y visibles", () => {
    expect(zoneSubvaultCounts(snapshot(), "private")).toEqual({ total: 1, visible: 0 });
    expect(zoneSubvaultCounts(snapshot(), "public")).toEqual({ total: 1, visible: 1 });
  });
});
