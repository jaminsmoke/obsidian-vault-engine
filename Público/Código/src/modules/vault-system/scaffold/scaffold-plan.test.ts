import { describe, expect, test } from "bun:test";
import { missingScaffoldFiles, planEmptyProjectVault } from "./scaffold-plan";

describe("estructura del Project Vault (P199)", () => {
  test("detecta los archivos del plan que faltan", async () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    const second = plan.files[1].path;
    const existing = new Set(plan.files.map((file) => file.path));
    existing.delete(second);
    const missing = await missingScaffoldFiles(plan, async (path) => existing.has(path));
    expect(missing).toEqual([second]);
  });

  test("con todo creado no falta nada", async () => {
    const plan = planEmptyProjectVault({ id: "demo", title: "Demo" });
    expect(await missingScaffoldFiles(plan, async () => true)).toEqual([]);
  });
});
