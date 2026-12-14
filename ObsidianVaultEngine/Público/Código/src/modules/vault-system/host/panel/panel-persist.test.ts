import { describe, expect, test } from "bun:test";
import { persistControlDraft } from "./panel-persist";
import type { ProjectVaultSnapshot } from "../../model/types";

function snapshot(): ProjectVaultSnapshot {
  return {
    root: "",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
    },
    git: "none",
    publication: "hidden",
     tracking: { private: "untracked", public: "untracked" },
    subvaults: [
      {
        path: "Privado/Código",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "codigo",
          zone: "private",
          title: "Código",
        },
      },
    ],
    visible: [],
    issues: [],
  };
}

describe("persistControlDraft (P225)", () => {
  test("un proyecto sin título no escribe", async () => {
    const writes: string[] = [];
    const wrote = await persistControlDraft({
      write: async (path) => {
        writes.push(path);
      },
      snapshot: snapshot(),
      target: { kind: "project" },
      title: "  ",
      publicAccess: undefined,
      customRules: [],
    });
    expect(wrote).toBe(false);
    expect(writes).toEqual([]);
  });

  test("guarda el título del proyecto en el protocolo de la raíz", async () => {
    const writes: Array<[string, string]> = [];
    const wrote = await persistControlDraft({
      write: async (path, data) => {
        writes.push([path, data]);
      },
      snapshot: snapshot(),
      target: { kind: "project" },
      title: "Nuevo",
      publicAccess: "deny",
      customRules: [],
    });
    expect(wrote).toBe(true);
    expect(writes[0]?.[0]).toBe("project-vault.json");
    expect(writes[0]?.[1]).toContain("Nuevo");
  });
});
