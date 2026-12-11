import { describe, expect, test } from "bun:test";
import { effectivePublicAccessForPath } from "../../vault-system/model/effective-access";
import type {
  ProjectVaultSnapshot,
  PublicAccess,
} from "../../vault-system/model/types";
import { assertLogicalCallAllowed } from "./logical-access";

function snapshot(options: {
  project?: PublicAccess;
  zone?: PublicAccess;
  sub?: PublicAccess;
}): ProjectVaultSnapshot {
  return {
    root: "/",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
      ...(options.project ? { rules: { publicAccess: options.project } } : {}),
      ...(options.zone
        ? { zoneRules: { private: { publicAccess: options.zone } } }
        : {}),
    },
    git: "local",
    publication: "local",
    subvaults: [
      {
        path: "Privado/Lógica",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "logica",
          zone: "private",
          title: "Lógica",
          ...(options.sub ? { publicAccess: options.sub } : {}),
        },
      },
    ],
    visible: [],
    issues: [],
  };
}

const from = "Privado/Lógica/Flujos/a.workflow";
const to = "Público/Lógica/b.workflow";

function allowed(snap: ProjectVaultSnapshot): boolean {
  try {
    assertLogicalCallAllowed(from, to, snap);
    return true;
  } catch {
    return false;
  }
}

describe("cascada efectiva en permisos de Lógica (P198)", () => {
  test("sin definición en ningún nivel deniega", () => {
    expect(allowed(snapshot({}))).toBe(false);
    expect(allowed(snapshot({ project: "deny", zone: "deny", sub: "deny" }))).toBe(false);
  });

  test("un allow heredado de Project o Zona autoriza", () => {
    expect(allowed(snapshot({ project: "allow" }))).toBe(true);
    expect(allowed(snapshot({ zone: "allow" }))).toBe(true);
    expect(allowed(snapshot({ project: "deny", zone: "allow" }))).toBe(true);
  });

  test("por campo manda el más específico en ambos sentidos", () => {
    expect(allowed(snapshot({ project: "allow", sub: "deny" }))).toBe(false);
    expect(allowed(snapshot({ zone: "allow", sub: "deny" }))).toBe(false);
    expect(allowed(snapshot({ project: "deny", zone: "deny", sub: "allow" }))).toBe(true);
  });

  test("la ruta de origen se resuelve por su subbóveda contenedora", () => {
    expect(effectivePublicAccessForPath(snapshot({ zone: "allow" }), from)).toBe("allow");
    expect(effectivePublicAccessForPath(snapshot({}), from)).toBe("deny");
    expect(effectivePublicAccessForPath(snapshot({ project: "allow" }), "Privado/Otra/x.md")).toBe(
      "deny",
    );
  });

  test("Lógica pública no actúa sobre privada", () => {
    expect(allowed(snapshot({ project: "allow" }))).toBe(true);
    expect(() =>
      assertLogicalCallAllowed("Público/Lógica/a.workflow", from, snapshot({ project: "allow" })),
    ).toThrow();
  });
});
