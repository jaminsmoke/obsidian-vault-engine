import { describe, expect, test } from "bun:test";
import {
  defaultProjectVaultProtocol,
  defaultSubVaultProtocol,
  parseProjectVaultProtocol,
  parseSubVaultProtocol,
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "./format";

describe("project-vault protocol", () => {
  test("round-trip default", () => {
    const protocol = defaultProjectVaultProtocol("demo", "Demo");
    const again = parseProjectVaultProtocol(serializeProjectVaultProtocol(protocol));
    expect(again).toEqual(protocol);
  });

  test("rejects bad kind", () => {
    expect(() =>
      parseProjectVaultProtocol(
        JSON.stringify({
          vaultSystemVersion: 1,
          kind: "subvault",
          id: "x",
          title: "X",
          zones: { private: "Privado", public: "Público" },
        }),
      ),
    ).toThrow();
  });
});

describe("subvault protocol", () => {
  test("private logical defaults to deny", () => {
    const protocol = defaultSubVaultProtocol("private", "logica", "Lógica");
    expect(protocol.publicAccess).toBe("deny");
    const again = parseSubVaultProtocol(serializeSubVaultProtocol(protocol));
    expect(again).toEqual(protocol);
  });

  test("public documental has no publicAccess", () => {
    const protocol = defaultSubVaultProtocol("public", "documental", "Documental");
    expect(protocol.publicAccess).toBeUndefined();
  });

  test("rejects unknown type", () => {
    expect(() =>
      parseSubVaultProtocol(
        JSON.stringify({
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "work",
          zone: "private",
          title: "Work",
        }),
      ),
    ).toThrow();
  });
});
