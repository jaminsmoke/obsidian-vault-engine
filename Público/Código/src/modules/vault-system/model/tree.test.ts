import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../core/i18n";
import {
  classifyVaultFolder,
  findSubvault,
  isVaultZoneFolder,
  resolveFolderZone,
  subvaultTypeDisplay,
  subvaultTypeLabel,
  vaultTrackDisplay,
  vaultTrackLabel,
  vaultTrackLabelForNode,
  vaultTreeRoleDisplay,
  vaultTreeRoleLabel,
  visibleZoneFolders,
  zoneOfFolder,
} from "./tree";
import type { ProjectVaultSnapshot } from "./types";

function snapshot(partial?: Partial<ProjectVaultSnapshot>): ProjectVaultSnapshot {
  const base: ProjectVaultSnapshot = {
    root: "",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "DemoVault",
      zones: { private: "Privado", public: "Público" },
    },
    git: "remote",
    publication: "cloud",
    subvaults: [
      {
        path: "Privado/Documental",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "documental",
          zone: "private",
          title: "Documental",
        },
      },
      {
        path: "Público/Código",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "codigo",
          zone: "public",
          title: "Código",
        },
      },
    ],
    visible: [],
    issues: [],
  };
  const merged = { ...base, ...partial };
  if (!partial?.visible) {
    merged.visible = merged.subvaults.filter((sub) =>
      merged.git === "none" ? sub.protocol.zone === "private" : true,
    );
  }
  return merged;
}

describe("vaultTrackLabel", () => {
  test("mapea presencia git a etiqueta corta", () => {
    expect(vaultTrackLabel("none")).toBe("local");
    expect(vaultTrackLabel("local")).toBe("git");
    expect(vaultTrackLabel("remote")).toBe("remote");
  });

  test("Privado nunca pinta remote (opción B)", () => {
    expect(vaultTrackLabelForNode("none", "zone", "private")).toBe("local");
    expect(vaultTrackLabelForNode("local", "zone", "private")).toBe("git");
    expect(vaultTrackLabelForNode("remote", "zone", "private")).toBe("git");
    expect(vaultTrackLabelForNode("remote", "subvault", "private")).toBe("git");
    expect(vaultTrackLabelForNode("remote", "project")).toBe("remote");
    expect(vaultTrackLabelForNode("remote", "zone", "public")).toBe("remote");
  });
});

describe("vault tree i18n labels", () => {
  test("español en roles y track", () => {
    withLocale("es", () => {
      expect(vaultTreeRoleDisplay("project")).toBe("proyecto");
      expect(vaultTreeRoleDisplay("zone")).toBe("zona");
      expect(subvaultTypeDisplay("codigo")).toBe("código");
      expect(vaultTrackDisplay("remote")).toBe("remoto");
      expect(vaultTrackDisplay("git")).toBe("git local");
    });
  });
});

describe("zoneOfFolder / resolveFolderZone", () => {
  test("resuelve zona privada/pública", () => {
    const snap = snapshot();
    expect(zoneOfFolder("Privado", snap)).toBe("private");
    expect(zoneOfFolder("Público", snap)).toBe("public");
    expect(zoneOfFolder("Privado/Documental", snap)).toBeUndefined();
    expect(resolveFolderZone("Privado/Documental", snap)).toBe("private");
    expect(resolveFolderZone("Público/Código", snap)).toBe("public");
  });
});

describe("vaultTreeRoleLabel", () => {
  test("etiquetas de rol estables", () => {
    expect(vaultTreeRoleLabel("project")).toBe("project");
    expect(vaultTreeRoleLabel("zone")).toBe("zone");
    expect(vaultTreeRoleLabel("subvault")).toBe("subvault");
  });
});

describe("classifyVaultFolder", () => {
  test("zonas y subbóvedas; ignora ruido de repo", () => {
    const snap = snapshot();
    expect(classifyVaultFolder("Privado", snap)).toBe("zone");
    expect(classifyVaultFolder("Público", snap)).toBe("zone");
    expect(classifyVaultFolder("Privado/Documental", snap)).toBe("subvault");
    expect(classifyVaultFolder("Público/Código", snap)).toBe("subvault");
    expect(classifyVaultFolder("Agents.md", snap)).toBeUndefined();
    expect(classifyVaultFolder("scripts", snap)).toBeUndefined();
  });
});

describe("isVaultZoneFolder / findSubvault", () => {
  test("resuelve zona y subbóveda", () => {
    const snap = snapshot();
    expect(isVaultZoneFolder("Privado", snap)).toBe(true);
    expect(findSubvault("Privado/Documental", snap)?.protocol.type).toBe("documental");
    expect(findSubvault("Privado/Otro", snap)).toBeUndefined();
  });
});

describe("visibleZoneFolders", () => {
  test("sin git solo Privado", () => {
    expect(visibleZoneFolders(snapshot({ git: "none", publication: "hidden" }))).toEqual([
      "Privado",
    ]);
  });

  test("con git incluye Público", () => {
    expect(visibleZoneFolders(snapshot({ git: "local", publication: "local" }))).toEqual([
      "Privado",
      "Público",
    ]);
  });
});

describe("subvaultTypeLabel", () => {
  test("nombres cortos de tipo", () => {
    expect(subvaultTypeLabel("documental")).toBe("documental");
    expect(subvaultTypeLabel("codigo")).toBe("codigo");
    expect(subvaultTypeLabel("logica")).toBe("logica");
  });
});
