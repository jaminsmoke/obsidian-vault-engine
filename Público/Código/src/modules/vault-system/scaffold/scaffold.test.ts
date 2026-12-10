import { describe, expect, test } from "bun:test";
import { PROJECT_VAULT_PROTOCOL_NAME, SUBVAULT_PROTOCOL_NAME } from "../model/paths";
import { applyScaffoldPlan, planEmptyProjectVault, type ScaffoldHost } from "./scaffold-plan";

function hostWith(initial: Record<string, string> = {}) {
  const files = new Map(Object.entries(initial));
  const folders = new Set<string>();
  let blocked = "";
  const host: ScaffoldHost = {
    ensureFolder: async (path) => { folders.add(path); },
    exists: async (path) => files.has(path) || folders.has(path),
    isFile: async (path) => files.has(path),
    create: async ({ path, content }) => {
      if (path === blocked) throw new Error("denegado");
      if (files.has(path)) throw new Error("ya existe");
      files.set(path, content);
    },
  };
  return { files, folders, host, block: (path: string) => { blocked = path; } };
}

describe("applyScaffoldPlan", () => {
  test("conserva el .gitignore no indexado y crea todos los protocolos", async () => {
    const context = hostWith({ ".gitignore": "node_modules/\n.env\n" });
    const report = await applyScaffoldPlan(planEmptyProjectVault({ id: "demo", title: "Demo" }), context.host);
    expect(context.files.get(".gitignore")).toBe("node_modules/\n.env\n");
    expect(report.existing).toEqual([".gitignore"]);
    expect(report.created).toHaveLength(7);
    expect(report.failed).toEqual([]);
    expect(report.missing).toEqual([]);
  });

  test("continúa tras un error y el reintento solo crea el archivo pendiente", async () => {
    const context = hostWith();
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const missing = plan.files[3].path;
    context.block(missing);
    const first = await applyScaffoldPlan(plan, context.host);
    expect(first.failed).toEqual([{ path: missing, message: "denegado" }]);
    expect(first.missing).toEqual([missing]);
    expect(first.created).toHaveLength(7);
    const preserved = context.files.get(PROJECT_VAULT_PROTOCOL_NAME);
    context.block("");
    const retry = await applyScaffoldPlan(plan, context.host);
    expect(retry.created).toEqual([missing]);
    expect(retry.existing).toHaveLength(7);
    expect(retry.failed).toEqual([]);
    expect(retry.missing).toEqual([]);
    expect(context.files.get(PROJECT_VAULT_PROTOCOL_NAME)).toBe(preserved);
  });

  test("una carpeta en lugar de archivo se notifica sin sobrescribirla", async () => {
    const context = hostWith();
    context.folders.add(".gitignore");
    const report = await applyScaffoldPlan(planEmptyProjectVault({ id: "demo", title: "Demo" }), context.host);
    expect(report.failed.map((entry) => entry.path)).toContain(".gitignore");
    expect(report.missing).toContain(".gitignore");
    expect(report.created).toHaveLength(7);
  });
});

describe("planEmptyProjectVault", () => {
  test("creates six typed folders, protocols and gitignore", () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    expect(plan.folders).toHaveLength(6);
    expect(plan.files).toHaveLength(8);
    expect(plan.files.some((file) => file.path === PROJECT_VAULT_PROTOCOL_NAME)).toBe(true);
    expect(
      plan.files.filter((file) => file.path.endsWith(`/${SUBVAULT_PROTOCOL_NAME}`)),
    ).toHaveLength(6);
    const ignore = plan.files.find((file) => file.path === ".gitignore");
    expect(ignore?.content).toContain("Privado/**");
    expect(ignore?.content).not.toContain("!Privado/*/vault.json");
  });
});
