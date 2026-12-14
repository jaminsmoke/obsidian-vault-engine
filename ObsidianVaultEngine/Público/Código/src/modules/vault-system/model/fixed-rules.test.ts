import { describe, expect, test } from "bun:test";
import { t } from "../../../core/i18n";
import { fixedRuleRows } from "./fixed-rules";
import type { ProjectVaultSnapshot } from "./types";

function snapshot(): ProjectVaultSnapshot {
  const sub = (path: string, type: "documental" | "codigo" | "logica", zone: "private" | "public") => ({
    path,
    protocol: {
      vaultSystemVersion: 1,
      kind: "subvault" as const,
      type,
      zone,
      title: path,
    },
  });
  const subs = [
    sub("Privado/Lógica", "logica", "private"),
    sub("Público/Código", "codigo", "public"),
  ];
  return {
    root: "",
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
    subvaults: subs,
    visible: subs,
    issues: [],
  };
}

describe("fixedRuleRows", () => {
  test("proyecto: remoto mixto, zonas, contención, publicación e id", () => {
    const rows = fixedRuleRows(snapshot(), { kind: "project" });
    expect(rows.map((row) => row.id)).toEqual([
      "remote",
      "zone-names",
      "containment",
      "private-publication",
      "project-id",
    ]);
    const remote = rows[0];
    expect(remote?.valueKind).toBe("fixed");
    expect(remote?.valueLabel).toContain(t("vs.fixed.blocked"));
    expect(remote?.valueLabel).toContain(t("vs.fixed.allowed"));
    expect(rows.find((row) => row.id === "project-id")?.valueLabel).toBe("demo");
  });

  test("zona privada: remoto bloqueado; zona pública: permitido", () => {
    const snap = snapshot();
    const priv = fixedRuleRows(snap, { kind: "zone", zone: "private", path: "Privado" });
    expect(priv.find((row) => row.id === "remote")?.valueKind).toBe("blocked");
    expect(priv.some((row) => row.id === "private-publication")).toBe(true);

    const pub = fixedRuleRows(snap, { kind: "zone", zone: "public", path: "Público" });
    expect(pub.find((row) => row.id === "remote")?.valueKind).toBe("allowed");
    expect(pub.some((row) => row.id === "private-publication")).toBe(false);
  });

  test("subbóveda: tipo/zona propios y remoto según su zona", () => {
    const snap = snapshot();
    const rows = fixedRuleRows(snap, { kind: "subvault", path: "Privado/Lógica" });
    expect(rows.find((row) => row.id === "remote")?.valueKind).toBe("blocked");
    const typeZone = rows.find((row) => row.id === "subvault-type-zone");
    expect(typeZone).toBeDefined();
    expect(typeZone?.valueLabel).toContain(t("vs.panel.zonePrivate"));
  });
});
