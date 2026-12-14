import { describe, expect, test } from "bun:test";
import type { ProjectVaultSnapshot } from "../../model/types";
import { controlTargetForFolder } from "./control-target";

function snapshot(): ProjectVaultSnapshot {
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
    ],
    visible: [],
    issues: [],
  };
}

describe("controlTargetForFolder (P170)", () => {
  test("reconoce las carpetas de zona", () => {
    expect(controlTargetForFolder("Privado", snapshot())).toEqual({
      kind: "zone",
      zone: "private",
      path: "Privado",
    });
    expect(controlTargetForFolder("Público", snapshot())).toEqual({
      kind: "zone",
      zone: "public",
      path: "Público",
    });
  });

  test("reconoce una subbóveda y normaliza la ruta", () => {
    expect(controlTargetForFolder("/Privado/Documental/", snapshot())).toEqual({
      kind: "subvault",
      path: "Privado/Documental",
    });
  });

  test("una carpeta cualquiera no tiene panel", () => {
    expect(controlTargetForFolder("Privado/Documental/Notas", snapshot())).toBeUndefined();
    expect(controlTargetForFolder("Otra", snapshot())).toBeUndefined();
  });

  test("sin zonas configuradas no inventa destinos", () => {
    const empty = snapshot();
    empty.protocol.zones = { private: "", public: "" };
    expect(controlTargetForFolder("", empty)).toBeUndefined();
  });
});
