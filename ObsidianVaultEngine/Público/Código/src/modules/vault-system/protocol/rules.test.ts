import { describe, expect, test } from "bun:test";
import {
  allowsPublicAccessRule,
  clampOptionalRules,
  optionalLayersForTarget,
  resolveOptionalRules,
} from "./rules";
import { vaultTrackLabelForNode } from "../model/tree";
import type { ProjectVaultSnapshot } from "../model/types";

function snapshot(): ProjectVaultSnapshot {
  return {
    root: "",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
      rules: { publicAccess: "deny" },
      zoneRules: {
        private: { title: "Zona privada" },
        public: { publicAccess: "allow" },
      },
    },
    git: "remote",
    publication: "cloud",
     tracking: { private: "local", public: "remote" },
    subvaults: [
      {
        path: "Privado/Lógica",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "logica",
          zone: "private",
          title: "Lógica",
          publicAccess: "allow",
        },
      },
    ],
    visible: [],
    issues: [],
  };
}

describe("resolveOptionalRules", () => {
  test("hereda cuando solo un nivel define", () => {
    const resolved = resolveOptionalRules([
      { scope: "project", rules: { title: "P" } },
      { scope: "zone", rules: {} },
    ]);
    expect(resolved.title).toEqual({ value: "P", source: "project" });
  });

  test("más específico gana si difieren", () => {
    const resolved = resolveOptionalRules([
      { scope: "project", rules: { title: "P", publicAccess: "deny" } },
      { scope: "zone", rules: { title: "Z" } },
      { scope: "subvault", rules: { title: "S", publicAccess: "allow" } },
    ]);
    expect(resolved.title).toEqual({ value: "S", source: "subvault" });
    expect(resolved.publicAccess).toEqual({ value: "allow", source: "subvault" });
  });
});

describe("clampOptionalRules", () => {
  test("publicAccess solo en lógica privada", () => {
    expect(
      clampOptionalRules(
        { title: "X", publicAccess: "allow" },
        { zone: "private", type: "logica" },
      ),
    ).toEqual({ title: "X", publicAccess: "allow" });
    expect(
      clampOptionalRules(
        { title: "X", publicAccess: "allow" },
        { zone: "public", type: "logica" },
      ),
    ).toEqual({ title: "X" });
  });
});

describe("allowsPublicAccessRule", () => {
  test("solo private+logica", () => {
    expect(allowsPublicAccessRule("private", "logica")).toBe(true);
    expect(allowsPublicAccessRule("private", "documental")).toBe(false);
    expect(allowsPublicAccessRule("public", "logica")).toBe(false);
  });
});

describe("vaultTrackLabelForNode", () => {
  test("Privado nunca remote", () => {
    expect(vaultTrackLabelForNode("remote", "project")).toBe("remote");
    expect(vaultTrackLabelForNode("remote", "zone", "public")).toBe("remote");
    expect(vaultTrackLabelForNode("remote", "zone", "private")).toBe("git");
    expect(vaultTrackLabelForNode("remote", "subvault", "private")).toBe("git");
    expect(vaultTrackLabelForNode("local", "zone", "private")).toBe("git");
    expect(vaultTrackLabelForNode("none", "zone", "private")).toBe("local");
  });
});

describe("optionalLayersForTarget", () => {
  test("capas project→zone→subvault", () => {
    const layers = optionalLayersForTarget(snapshot(), {
      kind: "subvault",
      path: "Privado/Lógica",
    });
    expect(layers.map((layer) => layer.scope)).toEqual([
      "project",
      "zone",
      "subvault",
    ]);
    const resolved = resolveOptionalRules(layers);
    expect(resolved.title.value).toBe("Lógica");
    expect(resolved.publicAccess.value).toBe("allow");
  });
});
