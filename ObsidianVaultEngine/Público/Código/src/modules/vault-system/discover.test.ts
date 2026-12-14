import { describe, expect, test } from "bun:test";
import { discoverProjectVault } from "./discover";
import { PROJECT_VAULT_PROTOCOL_NAME, subvaultProtocolPath } from "./model/paths";
import {
  defaultProjectVaultProtocol,
  parseProjectVaultProtocol,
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

describe("carpeta real del proyecto (P273)", () => {
  test("con `root`, zonas y subbóvedas viven bajo esa carpeta", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const root = "Proyecto";
    const files = new Map<string, string>();
    for (const file of plan.files) {
      if (file.path === PROJECT_VAULT_PROTOCOL_NAME) continue;
      files.set(`${root}/${file.path}`, file.content);
    }
    const protocol = defaultProjectVaultProtocol("demo", "Demo");
    files.set(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol({ ...protocol, root }));
    const folders = new Set([root, ...[...plan.folders].map((folder) => `${root}/${folder}`)]);

    const snapshot = discoverProjectVault({
      exists: (path) => folders.has(path) || files.has(path),
      readText: (path) => files.get(path),
    });

    expect(snapshot).not.toBeNull();
    expect(snapshot!.root).toBe(root);
    expect(snapshot!.protocol.zones).toEqual({ private: "Proyecto/Privado", public: "Proyecto/Público" });
    expect(snapshot!.subvaults).toHaveLength(6);
    expect(snapshot!.subvaults[0]?.path.startsWith("Proyecto/")).toBe(true);
    expect(snapshot!.issues).toEqual([]);
  });

  test("el protocolo guarda las zonas sin el prefijo", () => {
    const protocol = defaultProjectVaultProtocol("demo", "Demo");
    const text = serializeProjectVaultProtocol({
      ...protocol, root: "Proyecto", zones: { private: "Proyecto/Privado", public: "Proyecto/Público" },
    });
    expect((JSON.parse(text) as { zones: Record<string, string> }).zones).toEqual({
      private: "Privado", public: "Público",
    });
    expect(parseProjectVaultProtocol(text).root).toBe("Proyecto");
  });

  test("un root inválido se rechaza", () => {
    expect(() => parseProjectVaultProtocol(JSON.stringify({ ...defaultProjectVaultProtocol("d", "D"), root: "../fuera" })))
      .toThrow(/no es válida|not valid/);
    expect(() => parseProjectVaultProtocol(JSON.stringify({ ...defaultProjectVaultProtocol("d", "D"), root: "/abs" }))).not.toThrow();
  });
});

describe("tracking por zona (P276)", () => {
  function demoFiles(): Map<string, string> {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    return new Map(plan.files.map((file) => [file.path, file.content]));
  }

  test("el .git en la raíz del vault cuenta con carpeta de proyecto", () => {
    const files = demoFiles();
    const snapshot = discoverProjectVault({
      root: "Proyecto",
      exists: (path) => path === ".git" || files.has(path.replace(/^Proyecto\//, "")),
      readText: (path) => files.get(path.replace(/^Proyecto\//, "")),
    });
    expect(snapshot!.git).toBe("local");
    expect(snapshot!.tracking).toEqual({ private: "local", public: "local" });
  });

  test("con remoto Privado sigue local y sale el aviso", () => {
    const files = demoFiles();
    files.set(".git/config", "[remote \"origin\"]\n\turl = https://example.com/x.git\n");
    const snapshot = discoverProjectVault({
      root: "Proyecto",
      exists: (path) => path === ".git" || files.has(path.replace(/^Proyecto\//, "")),
      readText: (path) => files.get(path.replace(/^Proyecto\//, "")),
    });
    expect(snapshot!.tracking).toEqual({ private: "local", public: "remote" });
    expect(snapshot!.issues.map((issue) => issue.code)).toContain("private_remote");
  });
});
