import { describe, expect, test } from "bun:test";
import { PROJECT_VAULT_PROTOCOL_NAME, SUBVAULT_PROTOCOL_NAME } from "../model/paths";
import { planEmptyProjectVault } from "./scaffold-plan";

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
