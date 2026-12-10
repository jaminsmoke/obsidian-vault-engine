import { describe, expect, test } from "bun:test";
import { discoverProjectVault } from "./discover";
import { PROJECT_VAULT_PROTOCOL_NAME, subvaultProtocolPath } from "./model/paths";
import {
  defaultProjectVaultProtocol,
  serializeProjectVaultProtocol,
} from "./protocol/format";
import { planEmptyProjectVault } from "./scaffold/scaffold-plan";

describe("discoverProjectVault", () => {
  test("returns null without project-vault.json", () => {
    expect(
      discoverProjectVault({
        exists: () => false,
        readText: () => undefined,
      }),
    ).toBeNull();
  });

  test("loads scaffold plan and hides public without git", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    const folders = new Set(plan.folders);

    const snapshot = discoverProjectVault({
      exists: (path) => folders.has(path) || files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot).not.toBeNull();
    expect(snapshot!.git).toBe("none");
    expect(snapshot!.publication).toBe("hidden");
    expect(snapshot!.subvaults).toHaveLength(6);
    expect(snapshot!.visible.every((sub) => sub.protocol.zone === "private")).toBe(true);
    expect(snapshot!.visible).toHaveLength(3);
  });

  test("recoge los problemas de contención en el snapshot (P171)", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    const publicDoc = files.get(subvaultProtocolPath("public", "documental"));
    expect(publicDoc).toBeDefined();
    // Un `vault.json` de zona pública colocado bajo la carpeta privada.
    files.set(subvaultProtocolPath("private", "documental"), publicDoc!);

    const snapshot = discoverProjectVault({
      exists: (path) => files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot!.issues.length).toBeGreaterThan(0);
    expect(snapshot!.issues[0]).toMatchObject({
      code: "public_under_private",
      path: "Privado/Documental",
    });
    expect(snapshot!.issues[0].message).toContain("Privado/Documental");
  });

  test("normaliza nombres de zona no canónicos y avisa (P172)", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    const protocol = defaultProjectVaultProtocol("demo", "Demo");
    protocol.zones = { private: "Personal", public: "Compartido" };
    files.set(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol(protocol));

    const snapshot = discoverProjectVault({
      exists: (path) => files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot!.protocol.zones).toEqual({ private: "Privado", public: "Público" });
    const issue = snapshot!.issues.find((entry) => entry.code === "zones_fixed");
    expect(issue?.path).toBe(PROJECT_VAULT_PROTOCOL_NAME);
    expect(issue?.message).toContain("Privado");
  });

  test("sin problemas el snapshot trae la lista vacía", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    const snapshot = discoverProjectVault({
      exists: (path) => files.has(path),
      readText: (path) => files.get(path),
    });
    expect(snapshot!.issues).toEqual([]);
  });

  test("shows public when git is local", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const files = new Map(plan.files.map((file) => [file.path, file.content]));
    files.set(".git/config", "[core]\n\trepositoryformatversion = 0\n");

    const snapshot = discoverProjectVault({
      exists: (path) => path === ".git" || files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot!.git).toBe("local");
    expect(snapshot!.publication).toBe("local");
    expect(snapshot!.visible).toHaveLength(6);
  });
});
