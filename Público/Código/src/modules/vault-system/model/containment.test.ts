import { describe, expect, test } from "bun:test";
import { validateContainment } from "./containment";
import { defaultProjectVaultProtocol, defaultSubVaultProtocol } from "../protocol/format";

describe("validateContainment", () => {
  const project = defaultProjectVaultProtocol("demo", "Demo");

  test("ok when zones match folders", () => {
    const issues = validateContainment(project, [
      {
        path: "Privado/Documental",
        protocol: defaultSubVaultProtocol("private", "documental", "Documental"),
      },
      {
        path: "Público/Código",
        protocol: defaultSubVaultProtocol("public", "codigo", "Código"),
      },
    ]);
    expect(issues).toEqual([]);
  });

  test("rejects public protocol under Privado", () => {
    const issues = validateContainment(project, [
      {
        path: "Privado/Documental",
        protocol: defaultSubVaultProtocol("public", "documental", "Documental"),
      },
    ]);
    expect(issues.map((issue) => issue.code)).toContain("public_under_private");
  });
});
