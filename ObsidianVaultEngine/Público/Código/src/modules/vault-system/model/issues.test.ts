import { describe, expect, test } from "bun:test";
import { issuesForTarget } from "./issues";
import type { ContainmentIssue, ProjectVaultSnapshot } from "./types";

function snapshot(issues: ContainmentIssue[]): ProjectVaultSnapshot {
  return {
    root: "",
    git: "none",
    publication: "hidden",
     tracking: { private: "untracked", public: "untracked" },
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
    },
    subvaults: [],
    visible: [],
    issues,
  };
}

const issues: ContainmentIssue[] = [
  { code: "public_under_private", path: "Privado/Documental" },
  { code: "zone_mismatch", path: "Público/Código", zone: "public" },
];

describe("issuesForTarget (P171)", () => {
  test("el proyecto ve todos los problemas", () => {
    expect(issuesForTarget(snapshot(issues), { kind: "project" })).toHaveLength(2);
  });

  test("una zona filtra por su carpeta", () => {
    expect(
      issuesForTarget(snapshot(issues), { kind: "zone", zone: "private", path: "Privado" }),
    ).toEqual([issues[0]]);
    expect(
      issuesForTarget(snapshot(issues), { kind: "zone", zone: "public", path: "Público" }),
    ).toEqual([issues[1]]);
  });

  test("una subbóveda solo ve su problema", () => {
    expect(
      issuesForTarget(snapshot(issues), { kind: "subvault", path: "Público/Código" }),
    ).toEqual([issues[1]]);
    expect(
      issuesForTarget(snapshot(issues), { kind: "subvault", path: "Privado/Lógica" }),
    ).toEqual([]);
  });

  test("sin problemas no devuelve nada", () => {
    expect(issuesForTarget(snapshot([]), { kind: "project" })).toEqual([]);
  });
});
